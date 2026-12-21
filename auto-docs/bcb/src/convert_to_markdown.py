#!/usr/bin/env python3
"""Converte HTML, PDF e registros JSON de uma pasta para arquivos Markdown.

Uso:
    python src/convert_to_markdown.py
    python src/convert_to_markdown.py files -o markdown --recursive
    python src/convert_to_markdown.py files -o markdown --recursive --scope open-finance-pix
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Iterable, Optional


SUPPORTED_EXTENSIONS = {".html", ".htm", ".pdf", ".json"}
SCOPES = {
    "open-finance-pix": ("open finance", "open banking", "pix"),
}


def clean_markdown(text: str) -> str:
    """Normaliza espaços sem destruir listas, títulos ou parágrafos."""
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n"


def matches_scope(text: str, scope: Optional[str]) -> bool:
    """Retorna verdadeiro quando o documento pertence ao escopo escolhido."""
    if not scope:
        return True
    terms = SCOPES[scope]
    normalized = re.sub(r"\s+", " ", text.casefold())
    return any(term in normalized for term in terms)


def html_to_markdown(path: Path) -> str:
    try:
        from bs4 import BeautifulSoup
        from markdownify import markdownify
    except ImportError as exc:
        raise RuntimeError(
            "Dependências ausentes. Instale com: python -m pip install -r requirements.txt"
        ) from exc

    html = path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(html, "html.parser")

    # Newsletters arquivadas contêm CSS, rastreadores e controles que não são conteúdo.
    for element in soup(["script", "style", "noscript", "svg", "iframe", "form"]):
        element.decompose()

    # Mantém o conteúdo principal e ignora o cabeçalho/rodapé padrão do Mailchimp.
    content = soup.find(["article", "main"])
    if content is None:
        for selector in ("#templateBody", "#templateHeader"):
            candidate = soup.select_one(selector)
            if candidate and candidate.get_text(" ", strip=True):
                content = candidate
                break
    content = content or soup.body or soup
    for element in content.select("#templatePreheader, #templateFooter, #canspamBarWrapper"):
        element.decompose()
    title = soup.title.get_text(" ", strip=True) if soup.title else path.stem
    text_blocks = content.select(".mcnTextContent")
    if text_blocks:
        markdown = "\n\n".join(
            markdownify(str(block), heading_style="ATX", bullets="-")
            for block in text_blocks
        )
    else:
        markdown = markdownify(str(content), heading_style="ATX", bullets="-")
    markdown = clean_markdown(markdown)

    if not re.search(r"^#\s+", markdown, flags=re.MULTILINE) and title:
        markdown = f"# {title.strip()}\n\n{markdown}"

    return clean_markdown(markdown)


def json_to_markdown(path: Path) -> Optional[str]:
    """Converte um registro documental JSON; ignora índices e listas de links."""
    try:
        data = json.loads(path.read_text(encoding="utf-8", errors="replace"))
    except json.JSONDecodeError as exc:
        raise RuntimeError(f"JSON inválido: {exc}") from exc

    if not isinstance(data, dict):
        return None

    # Os índices do scraper não são documentos. Um normativo individual, por
    # outro lado, possui texto/assunto e deve ser convertido.
    text = data.get("texto") or data.get("Texto")
    subject = data.get("assunto") or data.get("Assunto") or data.get("ementa")
    title = data.get("titulo") or data.get("Titulo") or path.stem
    if not text and not subject:
        return None

    document_type = data.get("tipo") or data.get("Tipo")
    number = data.get("numero") or data.get("Numero")
    date = data.get("data") or data.get("Data")
    heading = str(title)
    if document_type and document_type not in heading:
        heading = f"{document_type} — {heading}"

    sections = [f"# {heading}"]
    if number:
        sections.append(f"**Número:** {number}")
    if date:
        sections.append(f"**Data:** {date}")
    if subject:
        sections.extend(["## Assunto", str(subject)])
    if text:
        sections.extend(["## Texto", str(text)])
    if data.get("url"):
        sections.extend(["## Fonte", str(data["url"])])
    return clean_markdown("\n\n".join(sections))


def pdf_to_markdown(path: Path) -> str:
    try:
        import pymupdf4llm
    except ImportError as exc:
        raise RuntimeError(
            "pymupdf4llm ausente. Instale com: python -m pip install -r requirements.txt"
        ) from exc

    markdown = pymupdf4llm.to_markdown(
        str(path),
        table_strategy="lines_strict",
        page_separators=True,
        show_progress=False,
    )
    if not markdown.strip():
        return f"# {path.stem}\n\n_PDF sem texto extraível._\n"
    return clean_markdown(markdown)


def source_to_markdown(source: Path) -> Optional[str]:
    if source.suffix.lower() == ".pdf":
        return pdf_to_markdown(source)
    if source.suffix.lower() == ".json":
        return json_to_markdown(source)
    return html_to_markdown(source)


def iter_input_files(input_dir: Path, recursive: bool) -> Iterable[Path]:
    paths = input_dir.rglob("*") if recursive else input_dir.glob("*")
    return (path for path in sorted(paths) if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS)


def output_path(source: Path, input_dir: Path, output_dir: Path) -> Path:
    relative = source.relative_to(input_dir).with_suffix(".md")
    destination = output_dir / relative
    # Evita colisão caso existam foo.html e foo.pdf na mesma pasta.
    counterpart_extension = ".pdf" if source.suffix.lower() in {".html", ".htm"} else ".html"
    counterpart = source.with_suffix(counterpart_extension)
    if counterpart.exists():
        destination = destination.with_name(f"{source.stem}_{source.suffix[1:].lower()}.md")
    return destination


def convert_one(source: Path, input_dir: Path, output_dir: Path, scope: Optional[str]) -> Optional[Path]:
    content = source_to_markdown(source)
    if not content or not matches_scope(content, scope):
        return None
    destination = output_path(source, input_dir, output_dir)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(content, encoding="utf-8")
    return destination


def convert(input_dir: Path, output_dir: Path, recursive: bool, workers: int, scope: Optional[str]) -> tuple[int, int, int]:
    input_dir = input_dir.expanduser().resolve()
    output_dir = output_dir.expanduser().resolve()
    output_dir.mkdir(parents=True, exist_ok=True)
    sources = list(iter_input_files(input_dir, recursive))
    converted = failed = skipped = 0

    with ThreadPoolExecutor(max_workers=max(1, workers)) as executor:
        pending = {
            executor.submit(convert_one, source, input_dir, output_dir, scope): source
            for source in sources
        }
        for future in as_completed(pending):
            source = pending[future]
            try:
                destination = future.result()
                if destination is None:
                    skipped += 1
                    print(f"- {source} (fora do escopo)")
                else:
                    converted += 1
                    print(f"✓ {source} -> {destination}")
            except Exception as exc:  # Continua o lote e mostra os arquivos problemáticos.
                failed += 1
                print(f"✗ {source}: {exc}", file=sys.stderr)

    return converted, failed, skipped


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", nargs="?", type=Path, default=Path("files"), help="Pasta com HTML/PDF/JSON")
    parser.add_argument("-o", "--output", type=Path, default=Path("markdown"), help="Pasta de saída (padrão: markdown)")
    parser.add_argument("--recursive", action="store_true", help="Processa subpastas também")
    parser.add_argument(
        "--scope", choices=sorted(SCOPES),
        help="Filtra documentos por escopo; open-finance-pix inclui Open Finance, Open Banking ou Pix",
    )
    parser.add_argument(
        "-w", "--workers", type=int,
        default=min(8, (os.cpu_count() or 2) + 2),
        help="Quantidade de arquivos processados em paralelo (padrão: até 8)",
    )
    args = parser.parse_args()

    if not args.input.is_dir():
        parser.error(f"pasta de entrada não encontrada: {args.input}")

    if args.workers < 1:
        parser.error("--workers deve ser maior ou igual a 1")

    converted, failed, skipped = convert(args.input, args.output, args.recursive, args.workers, args.scope)
    print(f"\nConcluído: {converted} convertido(s), {skipped} fora do escopo, {failed} com erro.")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
