#!/usr/bin/env python3
"""
Conversor de Imagens (PNG/JPG/etc) para Markdown com OCR.

Este script converte todos os arquivos de imagem encontrados recursivamente
em um diretório para arquivos Markdown usando OCR Tesseract.

Dependências:
    pip install pytesseract pillow

Para macOS:
    brew install tesseract

Para Ubuntu/Debian:
    sudo apt-get install tesseract-ocr

Para Windows:
    Baixar installer em: https://github.com/UB-Mannheim/tesseract/wiki

Uso:
    python image_to_markdown.py [diretorio_base] [--output-dir dir]

Exemplos:
    python image_to_markdown.py ./images
    python image_to_markdown.py ./images --output-dir ./markdown_output
    python image_to_markdown.py ./images --flat
"""

import argparse
import os
import sys
from pathlib import Path
from typing import Optional

try:
    import pytesseract
    from PIL import Image
except ImportError:
    print("❌ Erro: bibliotecas necessárias não encontradas.")
    print("   Instale com: pip install pytesseract pillow")
    sys.exit(1)


# Formatos de imagem suportados
SUPPORTED_FORMATS = {'.png', '.jpg', '.jpeg', '.bmp', '.gif', '.webp', '.tiff'}


def find_image_files(base_dir: Path) -> list[Path]:
    """
    Encontra todos os arquivos de imagem recursivamente em um diretório.

    Args:
        base_dir: Diretório base para busca

    Returns:
        Lista de caminhos para arquivos de imagem
    """
    image_files = []
    for root, _, files in os.walk(base_dir):
        for file in files:
            if Path(file).suffix.lower() in SUPPORTED_FORMATS:
                image_files.append(Path(root) / file)
    return image_files


def extract_text_from_image(image_path: Path) -> str:
    """
    Extrai texto de uma imagem usando OCR Tesseract.

    Args:
        image_path: Caminho do arquivo de imagem

    Returns:
        Texto extraído da imagem
    """
    try:
        # Abre a imagem
        image = Image.open(image_path)
        
        # Extrai texto usando Tesseract
        text = pytesseract.image_to_string(image, lang='por+eng')
        
        return text.strip()

    except Exception as e:
        raise RuntimeError(f"Erro ao processar {image_path}: {e}") from e


def create_markdown_from_ocr(
    image_path: Path,
    ocr_text: str,
    include_image: bool = True
) -> str:
    """
    Cria conteúdo Markdown a partir do OCR de uma imagem.

    Args:
        image_path: Caminho do arquivo de imagem
        ocr_text: Texto extraído pelo OCR
        include_image: Se True, inclui referência à imagem no Markdown

    Returns:
        Conteúdo Markdown gerado
    """
    lines = []
    
    # Cabeçalho com nome da imagem
    lines.append(f"# {image_path.stem}")
    lines.append("")
    
    # Inclui imagem se solicitado
    if include_image:
        relative_path = image_path.name
        lines.append(f"![{image_path.stem}]({relative_path})")
        lines.append("")
    
    # Seção de texto extraído
    lines.append("## Texto Extraído")
    lines.append("")
    lines.append(ocr_text)
    lines.append("")
    
    # Metadados
    lines.append("---")
    lines.append(f"**Arquivo original:** `{image_path.name}`")
    lines.append(f"**Tamanho:** {image_path.stat().st_size / 1024:.2f} KB")
    
    return '\n'.join(lines)


def convert_image_to_markdown(
    image_path: Path,
    output_path: Optional[Path] = None,
    include_image: bool = True
) -> str:
    """
    Converte uma imagem para Markdown via OCR.

    Args:
        image_path: Caminho do arquivo de imagem
        output_path: Caminho do arquivo Markdown de saída (opcional)
        include_image: Se True, inclui referência à imagem

    Returns:
        Conteúdo Markdown gerado
    """
    # Extrai texto
    ocr_text = extract_text_from_image(image_path)
    
    # Cria Markdown
    markdown_content = create_markdown_from_ocr(image_path, ocr_text, include_image)
    
    # Salva o arquivo se um caminho de saída foi fornecido
    if output_path:
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(markdown_content, encoding='utf-8')
    
    return markdown_content


def process_directory(
    base_dir: Path,
    output_dir: Optional[Path] = None,
    preserve_structure: bool = True,
    force_overwrite: bool = False,
    include_images: bool = True
) -> dict:
    """
    Processa todas as imagens em um diretório.

    Args:
        base_dir: Diretório base com imagens
        output_dir: Diretório de saída (opcional, padrão: mesmo da imagem)
        preserve_structure: Se True, mantém estrutura de diretórios
        force_overwrite: Se True, sobrescreve arquivos existentes
        include_images: Se True, inclui referência à imagem no Markdown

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

    # Encontra todas as imagens
    image_files = find_image_files(base_dir)
    stats['total'] = len(image_files)

    if not image_files:
        print(f"⚠️  Nenhum arquivo de imagem encontrado em '{base_dir}'")
        print(f"   Formatos suportados: {', '.join(SUPPORTED_FORMATS)}")
        return stats

    print(f"🖼️  Encontradas {len(image_files)} imagens")
    print(f"   Formatos: {', '.join(SUPPORTED_FORMATS)}")

    for i, image_path in enumerate(image_files, 1):
        try:
            # Define caminho de saída
            if output_dir:
                if preserve_structure:
                    relative_path = image_path.relative_to(base_dir)
                    output_path = output_dir / relative_path.with_suffix('.md')
                else:
                    output_path = output_dir / f"{image_path.stem}.md"
            else:
                output_path = image_path.with_suffix('.md')

            # Verifica se já existe
            if output_path.exists() and not force_overwrite:
                print(f"   ⏭️  [{i}/{len(image_files)}] Já existe: {image_path.name}")
                stats['skipped'] += 1
                continue

            # Converte
            print(f"   🔄 [{i}/{len(image_files)}] Processando OCR: {image_path.name}")
            convert_image_to_markdown(
                image_path,
                output_path,
                include_image=include_images
            )
            stats['converted'] += 1
            print(f"   ✅ Salvo: {output_path}")

        except Exception as e:
            stats['failed'] += 1
            stats['errors'].append({
                'file': str(image_path),
                'error': str(e)
            })
            print(f"   ❌ Erro: {image_path.name} - {e}")

    return stats


def main():
    parser = argparse.ArgumentParser(
        description='Converte imagens para Markdown com OCR Tesseract',
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Exemplos:
  %(prog)s ./images
  %(prog)s ./images --output-dir ./markdown_output
  %(prog)s ./images --flat
  %(prog)s ./images --force
  %(prog)s ./images --no-image-refs
        """
    )

    parser.add_argument(
        'directory',
        type=Path,
        default=Path('./images'),
        nargs='?',
        help='Diretório base com arquivos de imagem (padrão: ./images)'
    )

    parser.add_argument(
        '--output-dir', '-o',
        type=Path,
        help='Diretório de saída para arquivos Markdown (padrão: mesmo da imagem)'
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

    parser.add_argument(
        '--no-image-refs',
        action='store_true',
        help='Não inclui referências às imagens no Markdown'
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
        preserve_structure=not args.flat,
        force_overwrite=args.force,
        include_images=not args.no_image_refs
    )

    # Resumo
    print("\n" + "=" * 50)
    print("📊 Resumo da conversão:")
    print(f"   Total de imagens: {stats['total']}")
    print(f"   ✅ Convertidas: {stats['converted']}")
    print(f"   ⏭️  Ignoradas (já existiam): {stats['skipped']}")
    print(f"   ❌ Falhas: {stats['failed']}")

    if stats['errors']:
        print("\n❌ Erros encontrados:")
        for error in stats['errors']:
            print(f"   - {error['file']}: {error['error']}")

    if stats['converted'] > 0:
        print(f"\n🎉 Conversão concluída! {stats['converted']} imagens convertidas.")


if __name__ == '__main__':
    main()
