#!/bin/bash

###############################################################################
# Script: subtitles_to_markdown.sh
# Descrição: Converte legendas VTT do YouTube em Markdown com referências
#            de timestamps linkadas ao vídeo
# Input: subtitles_raw/*.vtt
# Output: subtitles/*.md
# Processamento: Até 5 arquivos em paralelo
# Feature: Remove duplicatas e textos sobrepostos
###############################################################################

set -euo pipefail

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configurações
INPUT_DIR="./subtitles_raw"
OUTPUT_DIR="./subtitles"
MAX_PARALLEL=5

###############################################################################
# Função para extrair ID do YouTube do nome do arquivo
###############################################################################
extract_youtube_id() {
    local filename="$1"
    if [[ $filename =~ \[([a-zA-Z0-9_-]{11})\] ]]; then
        echo "${BASH_REMATCH[1]}"
    else
        echo ""
    fi
}

###############################################################################
# Função para extrair título do arquivo VTT
###############################################################################
extract_title() {
    local filename="$1"
    # Remove extensão
    filename="${filename%.vtt}"
    filename="${filename%.VTT}"
    # Remove padrão de data (DD/MM/YYYY)
    filename=$(echo "$filename" | sed -E 's/\s*\([0-9]{1,2}\/[0-9]{1,2}\/[0-9]{4}\)\s*//')
    # Remove padrão de data (YYYYMMDD)
    filename=$(echo "$filename" | sed -E 's/\s*\[[0-9]{8}\]\s*//')
    # Remove ID do YouTube [XXXXX]
    filename=$(echo "$filename" | sed -E 's/\s*\[[a-zA-Z0-9_-]+\].*$//')
    # Remove sufixos de idioma
    filename=$(echo "$filename" | sed -E 's/\.(pt|en|es|fr|de|ja|zh)-orig$//')
    echo "$filename"
}

###############################################################################
# Função para extrair timestamp em segundos
###############################################################################
vtt_to_seconds() {
    local time="$1"
    # Remove milissegundos
    time="${time%.*}"
    local hours=$(echo "$time" | cut -d: -f1)
    local minutes=$(echo "$time" | cut -d: -f2)
    local seconds=$(echo "$time" | cut -d: -f3)
    
    echo $((10#$hours * 3600 + 10#$minutes * 60 + 10#$seconds))
}

###############################################################################
# Função para formatar tempo como HH:MM:SS
###############################################################################
format_time() {
    local secs=$1
    local hours=$((secs / 3600))
    local minutes=$(((secs % 3600) / 60))
    local seconds=$((secs % 60))
    
    printf "%02d:%02d:%02d" "$hours" "$minutes" "$seconds"
}

###############################################################################
# Função para gerar link YouTube com timestamp
###############################################################################
youtube_link() {
    local seconds=$1
    local video_id=$2
    echo "https://www.youtube.com/watch?v=${video_id}&t=${seconds}s"
}

###############################################################################
# Função para limpar texto VTT
# Remove timestamps no formato <00:00:XX.XXX> e tags HTML
###############################################################################
clean_vtt_text() {
    local text="$1"
    # Remove tags de timestamp <00:00:XX.XXX>
    text=$(echo "$text" | sed -E 's/<[0-9]{2}:[0-9]{2}:[0-9]{2}\.[0-9]{3}>//g')
    # Remove tags HTML <c>, </c>, etc
    text=$(echo "$text" | sed -E 's/<[^>]+>//g')
    # Remove espaços múltiplos
    text=$(echo "$text" | tr -s ' ')
    # Remove espaços no início e fim
    text=$(echo "$text" | xargs)
    echo "$text"
}

###############################################################################
# Função para verificar se um texto é continuação do anterior
# Retorna 0 (true) se é continuação, 1 (false) caso contrário
###############################################################################
is_continuation() {
    local prev_text="$1"
    local curr_text="$2"
    
    # Se vazio, não é continuação
    if [[ -z "$prev_text" ]] || [[ -z "$curr_text" ]]; then
        return 1
    fi
    
    # Se são iguais, é duplicata
    if [[ "$prev_text" == "$curr_text" ]]; then
        return 0
    fi
    
    # Se o texto anterior está completamente contido no atual, é continuação
    if [[ "$curr_text" == *"$prev_text"* ]]; then
        return 0
    fi
    
    # Se o texto atual é muito pequeno (menos de 5 caracteres), provavelmente é continuação
    if [[ ${#curr_text} -lt 5 ]]; then
        return 0
    fi
    
    return 1
}

###############################################################################
# Função principal para processar um arquivo VTT
###############################################################################
process_vtt_file() {
    local vtt_file="$1"
    local filename_only=$(basename "$vtt_file")
    
    echo -e "${BLUE}[⏳ Processando]${NC} $filename_only"
    
    # Extrair metadados
    VIDEO_ID=$(extract_youtube_id "$filename_only")
    VIDEO_TITLE=$(extract_title "$filename_only")
    
    if [[ -z "$VIDEO_ID" ]]; then
        echo -e "${RED}[❌ Erro]${NC} $filename_only - ID do YouTube não encontrado"
        return 1
    fi
    
    if [[ -z "$VIDEO_TITLE" ]]; then
        echo -e "${RED}[❌ Erro]${NC} $filename_only - Título não extraído"
        return 1
    fi
    
    # Gerar nome do arquivo markdown
    BASENAME="${filename_only%.vtt}"
    BASENAME="${BASENAME%.VTT}"
    MARKDOWN_FILE="$OUTPUT_DIR/${BASENAME}.md"
    
    # Criar pasta de output se não existir
    mkdir -p "$OUTPUT_DIR"
    
    ###########################################################################
    # Inicializar arquivo markdown
    ###########################################################################
    cat > "$MARKDOWN_FILE" << EOF
# 📺 Legendas: $VIDEO_TITLE

**Video ID:** \`$VIDEO_ID\`  
**Link:** [🔗 Assistir no YouTube](https://www.youtube.com/watch?v=$VIDEO_ID)

---

## 📝 Conteúdo das Legendas

EOF
    
    ###########################################################################
    # Processar arquivo VTT
    ###########################################################################
    
    local current_timestamp=""
    local current_timestamp_seconds=0
    local current_texts=()
    local segment_number=0
    local last_timestamp_seconds=-1
    local last_added_text=""
    local pending_timestamp=""
    local pending_timestamp_seconds=-1
    local pending_texts=()
    
    while IFS= read -r line || [[ -n "$line" ]]; do
        # Remover espaços em branco
        line=$(echo "$line" | xargs)
        
        # Pular linhas vazias e cabeçalho WEBVTT
        if [[ -z "$line" ]] || [[ "$line" == "WEBVTT" ]] || [[ "$line" == *"NOTE"* ]]; then
            continue
        fi
        
        # Detectar linhas de timestamp (padrão: HH:MM:SS.mmm --> HH:MM:SS.mmm)
        if [[ "$line" =~ ^[0-9]{2}:[0-9]{2}:[0-9]{2} ]]; then
            # Extrair timestamp atual
            start_time=$(echo "$line" | cut -d' ' -f1)
            new_timestamp_seconds=$(vtt_to_seconds "$start_time")
            
            # Se mudou o timestamp e temos textos anteriores, processar
            if [[ $new_timestamp_seconds -ne $last_timestamp_seconds ]] && [[ ${#current_texts[@]} -gt 0 ]]; then
                # Combinar e limpar textos do mesmo timestamp
                local all_text=""
                local seen_text_list=""
                
                for text in "${current_texts[@]}"; do
                    local cleaned=$(clean_vtt_text "$text")
                    
                    # Pular se vazio
                    if [[ -z "$cleaned" ]]; then
                        continue
                    fi
                    
                    # Pular se já foi adicionado neste timestamp (usando grep simples)
                    if ! echo "$seen_text_list" | grep -F "$cleaned" > /dev/null 2>&1; then
                        seen_text_list="${seen_text_list}${cleaned}"$'\n'
                        if [[ -z "$all_text" ]]; then
                            all_text="$cleaned"
                        else
                            all_text="${all_text}  
${cleaned}"
                        fi
                    fi
                done
                
                # Verificar se é continuação do anterior
                if [[ -n "$all_text" ]]; then
                    if is_continuation "$last_added_text" "$all_text"; then
                        # É continuação - manter em pending e não adicionar ainda
                        pending_timestamp="$current_timestamp"
                        pending_timestamp_seconds=$last_timestamp_seconds
                        pending_texts+=("$all_text")
                    else
                        # Não é continuação - adicionar pending se houver, depois este
                        if [[ -n "$pending_timestamp" ]] && [[ ${#pending_texts[@]} -gt 0 ]]; then
                            # Combinar pending com atual
                            local combined_pending=""
                            for ptext in "${pending_texts[@]}"; do
                                if [[ -z "$combined_pending" ]]; then
                                    combined_pending="$ptext"
                                else
                                    combined_pending="${combined_pending}  
${ptext}"
                                fi
                            done
                            combined_pending="${combined_pending}  
${all_text}"
                            
                            ((segment_number++))
                            youtube_url=$(youtube_link "$pending_timestamp_seconds" "$VIDEO_ID")
                            formatted_time=$(format_time "$pending_timestamp_seconds")
                            
                            echo "" >> "$MARKDOWN_FILE"
                            echo "### ⏱️ [$formatted_time]($youtube_url)" >> "$MARKDOWN_FILE"
                            echo "" >> "$MARKDOWN_FILE"
                            echo "$combined_pending" >> "$MARKDOWN_FILE"
                            
                            last_added_text="$combined_pending"
                            pending_timestamp=""
                            pending_texts=()
                        else
                            ((segment_number++))
                            youtube_url=$(youtube_link "$last_timestamp_seconds" "$VIDEO_ID")
                            formatted_time=$(format_time "$last_timestamp_seconds")
                            
                            echo "" >> "$MARKDOWN_FILE"
                            echo "### ⏱️ [$formatted_time]($youtube_url)" >> "$MARKDOWN_FILE"
                            echo "" >> "$MARKDOWN_FILE"
                            echo "$all_text" >> "$MARKDOWN_FILE"
                            
                            last_added_text="$all_text"
                        fi
                    fi
                fi
            fi
            
            # Iniciar novo timestamp
            current_timestamp="$line"
            current_timestamp_seconds=$new_timestamp_seconds
            last_timestamp_seconds=$new_timestamp_seconds
            current_texts=()
        else
            # Linhas que não são timestamps são conteúdo de legenda
            if [[ -n "$current_timestamp" ]]; then
                current_texts+=("$line")
            fi
        fi
    done < "$vtt_file"
    
    # Processar última entrada
    if [[ ${#current_texts[@]} -gt 0 ]]; then
        local all_text=""
        local seen_text_list=""
        
        for text in "${current_texts[@]}"; do
            local cleaned=$(clean_vtt_text "$text")
            
            if [[ -z "$cleaned" ]]; then
                continue
            fi
            
            if ! echo "$seen_text_list" | grep -F "$cleaned" > /dev/null 2>&1; then
                seen_text_list="${seen_text_list}${cleaned}"$'\n'
                if [[ -z "$all_text" ]]; then
                    all_text="$cleaned"
                else
                    all_text="${all_text}  
${cleaned}"
                fi
            fi
        done
        
        if [[ -n "$all_text" ]]; then
            if is_continuation "$last_added_text" "$all_text"; then
                pending_texts+=("$all_text")
            fi
            
            if [[ -n "$pending_timestamp" ]] && [[ ${#pending_texts[@]} -gt 0 ]]; then
                # Combinar pending com atual
                local combined_pending=""
                for ptext in "${pending_texts[@]}"; do
                    if [[ -z "$combined_pending" ]]; then
                        combined_pending="$ptext"
                    else
                        combined_pending="${combined_pending}  
${ptext}"
                    fi
                done
                combined_pending="${combined_pending}  
${all_text}"
                
                ((segment_number++))
                youtube_url=$(youtube_link "$pending_timestamp_seconds" "$VIDEO_ID")
                formatted_time=$(format_time "$pending_timestamp_seconds")
                
                echo "" >> "$MARKDOWN_FILE"
                echo "### ⏱️ [$formatted_time]($youtube_url)" >> "$MARKDOWN_FILE"
                echo "" >> "$MARKDOWN_FILE"
                echo "$combined_pending" >> "$MARKDOWN_FILE"
            else
                ((segment_number++))
                youtube_url=$(youtube_link "$last_timestamp_seconds" "$VIDEO_ID")
                formatted_time=$(format_time "$last_timestamp_seconds")
                
                echo "" >> "$MARKDOWN_FILE"
                echo "### ⏱️ [$formatted_time]($youtube_url)" >> "$MARKDOWN_FILE"
                echo "" >> "$MARKDOWN_FILE"
                echo "$all_text" >> "$MARKDOWN_FILE"
            fi
        fi
    fi
    
    ###########################################################################
    # Adicionar rodapé
    ###########################################################################
    cat >> "$MARKDOWN_FILE" << EOF

---

## 📊 Resumo

- **Total de segmentos:** $segment_number
- **Arquivo VTT:** \`$filename_only\`
- **Processado em:** $(date '+%d/%m/%Y %H:%M:%S')

---

**Dica:** Clique nos timestamps para ir diretamente para o momento da legenda no YouTube!

EOF

    echo -e "${GREEN}[✅ OK]${NC} $filename_only → $(basename $MARKDOWN_FILE) ($segment_number segmentos)"
}

###############################################################################
# MAIN
###############################################################################

# Validar pasta de entrada
if [[ ! -d "$INPUT_DIR" ]]; then
    echo -e "${RED}❌ Erro: Pasta não encontrada: $INPUT_DIR${NC}"
    exit 1
fi

# Contar arquivos VTT
VTT_COUNT=$(find "$INPUT_DIR" -maxdepth 1 \( -name "*.vtt" -o -name "*.VTT" \) | wc -l)

if [[ $VTT_COUNT -eq 0 ]]; then
    echo -e "${RED}❌ Erro: Nenhum arquivo .vtt encontrado em $INPUT_DIR${NC}"
    exit 1
fi

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}🚀 Convertendo Legendas VTT → Markdown${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}📂 Input:${NC} $INPUT_DIR"
echo -e "${YELLOW}📂 Output:${NC} $OUTPUT_DIR"
echo -e "${YELLOW}🔄 Paralelo:${NC} até $MAX_PARALLEL arquivos"
echo -e "${YELLOW}📝 Total de arquivos:${NC} $VTT_COUNT"
echo -e "${BLUE}========================================${NC}"
echo ""

# Processar arquivos em paralelo (até MAX_PARALLEL ao mesmo tempo)
export -f extract_youtube_id extract_title vtt_to_seconds format_time youtube_link clean_vtt_text is_continuation process_vtt_file
export INPUT_DIR OUTPUT_DIR RED GREEN BLUE YELLOW NC

find "$INPUT_DIR" -maxdepth 1 \( -name "*.vtt" -o -name "*.VTT" \) -print0 | \
    xargs -0 -P $MAX_PARALLEL -I {} bash -c 'process_vtt_file "$@"' _ {}

echo ""
echo -e "${BLUE}========================================${NC}"
echo -e "${GREEN}✅ Processamento concluído!${NC}"
echo -e "${BLUE}========================================${NC}"
echo -e "${YELLOW}📁 Arquivos Markdown:${NC}"
ls -lh "$OUTPUT_DIR"/*.md 2>/dev/null || echo "  Nenhum arquivo gerado"
echo ""
