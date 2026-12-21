#!/usr/bin/env python3
"""
Gera um arquivo MD único para cada imagem, listando todos os relatórios que a utilizam.
"""

import os
import json
from pathlib import Path
from bs4 import BeautifulSoup
import pytesseract
from PIL import Image
from collections import defaultdict

# Configurações
REPORTS_DIR = Path("files/reports")
IMAGES_DIR = Path("files/reports/images")
IMAGES_OCR_DIR = Path("markdown/reports/images")

OUTPUT_DIR.mkdir(exist_ok=True)

def extract_image_urls(html_content):
    """Extrai URLs de imagens de um HTML."""
    soup = BeautifulSoup(html_content, 'html.parser')
    images = []
    
    for img in soup.find_all('img'):
        src = img.get('src') or img.get('data-src') or img.get('data-original')
        if src:
            if 'google-analytics' in src or 'ajax.googleapis' in src or 'facebook' in src:
                continue
            images.append(src)
    
    return images

def find_local_image(url, images_dir):
    """Encontra o arquivo local correspondente à URL."""
    from urllib.parse import urlparse, unquote
    
    parsed = urlparse(url)
    filename = unquote(parsed.path.split('/')[-1])
    
    filepath = images_dir / filename
    if filepath.exists():
        return filepath, filename
    
    return None, filename

def ocr_image(image_path):
    """Faz OCR em uma imagem."""
    try:
        img = Image.open(image_path)
        text = pytesseract.image_to_string(img, lang='por')
        return text.strip() if text else None
    except Exception:
        return None

def generate_markdown(image_filename, image_path, ocr_text, reports_list, output_dir):
    """Gera um arquivo MD para uma imagem."""
    
    md_filename = f"{image_filename}.md"
    md_path = output_dir / md_filename
    
    # Lista de relatórios
    reports_text = "\n".join(f"- `{r}`" for r in sorted(reports_list))
    
    content = f"""# OCR - {image_filename}

## Origem

**Arquivo da Imagem:** `{image_path}`

### Relatórios que utilizam esta imagem:

{reports_text}

---

## Texto Extraído (OCR)

```
{ocr_text}
```

---

*Gerado automaticamente via OCR com Tesseract*
"""
    
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(content)
    
    return md_path

def main():
    print("🚀 Gerando arquivos MD individuais para cada imagem...")
    
    # Carregar OCRs existentes
    with open("files/reports/images/ocr_results.json", 'r', encoding='utf-8') as f:
        ocr_results = json.load(f)
    
    # Mapear imagem -> lista de relatórios
    image_to_reports = defaultdict(set)
    
    print("📊 Mapeando imagens por relatório...")
    html_files = list(REPORTS_DIR.glob("*.html"))
    
    for report_file in html_files:
        with open(report_file, 'r', encoding='utf-8', errors='ignore') as f:
            html_content = f.read()
        
        images = extract_image_urls(html_content)
        for url in images:
            image_path, filename = find_local_image(url, IMAGES_DIR)
            if image_path:
                image_to_reports[filename].add(report_file.name)
    
    print(f"📚 {len(image_to_reports)} imagens únicas encontradas\n")
    
    # Gerar MD para cada imagem
    total_generated = 0
    for filename, reports_list in sorted(image_to_reports.items()):
        if filename in ocr_results:
            ocr_text = ocr_results[filename]
            image_path = IMAGES_DIR / filename
            
            md_path = generate_markdown(filename, image_path, ocr_text, reports_list, OUTPUT_DIR)
            total_generated += 1
            print(f"✅ {md_path.name} ({len(reports_list)} relatórios)")
    
    print(f"\n✅ Concluído! {total_generated} arquivos MD gerados em: {OUTPUT_DIR}")

if __name__ == "__main__":
    main()