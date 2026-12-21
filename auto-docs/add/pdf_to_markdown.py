#!/usr/bin/env python3
"""
Conversor de PDF para Markdown.

Este script converte todos os arquivos PDF encontrados recursivamente
em um diretório para arquivos Markdown.

Dependências:
    pip install pymupdf4llm

Uso:
    python pdf_to_markdown.py [diretorio_base] [--output-dir dir]

Exemplos:
    python pdf_to_markdown.py ./openfinance_markdown
    python pdf_to_markdown.py ./openfinance_markdown --output-dir ./markdown_output
"""

import argparse
import os
import sys
from pathlib import Path
from typing import Optional

try:
    import pymupdf4llm
except ImportError:
    print("❌ Erro: biblioteca 'pymupdf4llm' não encontrada.")
    print("   Instale com: pip install pymupdf4llm")
    sys.exit(1)


def find_pdf_files(base_dir: Path) -> list[Path]:
    """
    Encontra todos os arquivos PDF recursivamente em um diretório.

    Args:
        base_dir: Diretório base para busca

    Returns:
        Lista de caminhos para arquivos PDF
    """
    pdf_files = []
    for root, _, files in os.walk(base_dir):
        for file in files:
            if file.lower().endswith('.pdf'):
                pdf_files.append(Path(root) / file)
    return pdf_files


def convert_pdf_to_markdown(
    pdf_path: Path,
    output_path: Optional[Path] = None,
    page_chunks: bool = True
) -> str:
    """
    Converte um arquivo PDF para Markdown.

    Args:
        pdf_path: Caminho do arquivo PDF
        output_path: Caminho do arquivo Markdown de saída (opcional)
        page_chunks: Se True, processa página por página

    Returns:
        Conteúdo Markdown gerado
    """
    try:
        # Converte PDF para Markdown
        md_text = pymupdf4llm.to_markdown(str(pdf_path), page_chunks=page_chunks)
        
        # Se page_chunks=True, md_text é uma lista de dicionários
        if isinstance(md_text, list):
            # Junta o conteúdo de todas as páginas
            markdown_content = '\n\n'.join(
                page.get('text', '') for page in md_text if page.get('text')
            )
        else:
            markdown_content = md_text

        # Salva o arquivo se um caminho de saída foi fornecido
        if output_path:
            output_path.parent.mkdir(parents=True, exist_ok=True)
            output_path.write_text(markdown_content, encoding='utf-8')

        return markdown_content

    except Exception as e:
        raise RuntimeError(f"Erro ao converter {pdf_path}: {e}") from e


def process_directory(
    base_dir: Path,
    output_dir: Optional[Path] = None,
    preserve_structure: bool = True
) -> dict:
    """
    Processa todos os PDFs em um diretório.

    Args:
        base_dir: Diretório base com PDFs
        output_dir: Diretório de saída (opcional, padrão: mesmo do PDF)
        preserve_structure: Se True, mantém estrutura de diretórios

    Returns:
        Dicionário com estatísticas do processamento
    """
    stats = {
        'total': 0,
        'converted': 0,
        'failed': 0,
        'skipped': 0,
        'errors': []
    }

    # Encontra todos os PDFs
    pdf_files = find_pdf_files(base_dir)
    stats['total'] = len(pdf_files)

    if not pdf_files:
        print(f"⚠️  Nenhum arquivo PDF encontrado em '{base_dir}'")
        return stats

    print(f"📄 Encontrados {len(pdf_files)} arquivos PDF")

    for i, pdf_path in enumerate(pdf_files, 1):
        try:
            # Define caminho de saída
            if output_dir:
                if preserve_structure:
                    relative_path = pdf_path.relative_to(base_dir)
                    output_path = output_dir / relative_path.with_suffix('.md')
                else:
                    output_path = output_dir / f"{pdf_path.stem}.md"
            else:
                output_path = pdf_path.with_suffix('.md')

            # Verifica se já existe
            if output_path.exists():
                print(f"   ⏭️  [{i}/{len(pdf_files)}] Já existe: {pdf_path.name}")
                stats['skipped'] += 1
                continue

            # Converte
            print(f"   🔄 [{i}/{len(pdf_files)}] Convertendo: {pdf_path.name}")
            convert_pdf_to_markdown(pdf_path, output_path)
            stats['converted'] += 1
            print(f"   ✅ Salvo: {output_path}")

        except Exception as e:
            stats['failed'] += 1
            stats['errors'].append({
                'file': str(pdf_path),
                'error': str(e)
            })
            print(f"   ❌ Erro: {pdf_path.name} - {e}")

    return stats


def main():
    parser = argparse.ArgumentParser(
        description='Converte arquivos PDF para Markdown',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Exemplos:
  %(prog)s ./openfinance_markdown
  %(prog)s ./openfinance_markdown --output-dir ./markdown_output
  %(prog)s ./openfinance_markdown --flat
        """
    )

    parser.add_argument(
        'directory',
        type=Path,
        default=Path('./openfinance_markdown'),
        nargs='?',
        help='Diretório base com arquivos PDF (padrão: ./openfinance_markdown)'
    )

    parser.add_argument(
        '--output-dir', '-o',
        type=Path,
        help='Diretório de saída para arquivos Markdown (padrão: mesmo do PDF)'
    )

    parser.add_argument(
        '--flat',
        action='store_true',
        help='Não preserva estrutura de diretórios (salva tudo na raiz)'
    )

    parser.add_argument(
        '--force',
        action='store_true',
        help='Sobrescreve arquivos Markdown existentes'
    )

    args = parser.parse_args()

    # Validações
    if not args.directory.exists():
        print(f"❌ Erro: diretório '{args.directory}' não existe")
        sys.exit(1)

    if not args.directory.is_dir():
        print(f"❌ Erro: '{args.directory}' não é um diretório")
        sys.exit(1)

    # Processa
    print(f"🔍 Processando diretório: {args.directory}")
    
    stats = process_directory(
        base_dir=args.directory,
        output_dir=args.output_dir,
        preserve_structure=not args.flat
    )

    # Resumo
    print("\n" + "=" * 50)
    print("📊 Resumo da conversão:")
    print(f"   Total de PDFs: {stats['total']}")
    print(f"   ✅ Convertidos: {stats['converted']}")
    print(f"   ⏭️  Ignorados (já existiam): {stats['skipped']}")
    print(f"   ❌ Falhas: {stats['failed']}")

    if stats['errors']:
        print("\n❌ Erros encontrados:")
        for error in stats['errors']:
            print(f"   - {error['file']}: {error['error']}")

    if stats['converted'] > 0:
        print(f"\n🎉 Conversão concluída! {stats['converted']} arquivos convertidos.")


if __name__ == '__main__':
    main()
