#!/usr/bin/env bash

mkdir -p subtitles

cat > urls.txt <<'EOF'
https://www.youtube.com/watch?v=6mB5UrEnHqg
https://www.youtube.com/watch?v=AlktLYgj-ZM
https://www.youtube.com/watch?v=DNZSFgvTCSQ
https://www.youtube.com/watch?v=f_eN3CCkeyU
https://www.youtube.com/watch?v=cswo0qixFRk
https://www.youtube.com/watch?v=RtPgcH5UVAY
https://www.youtube.com/watch?v=VV74Tb_hDko
https://www.youtube.com/watch?v=qrX0Siom86w
https://www.youtube.com/watch?v=kGWNn5HLZY4
https://www.youtube.com/watch?v=0AmPUpW3akA
https://www.youtube.com/watch?v=znsiToeouV4
https://www.youtube.com/watch?v=aWfeEVayh8E
https://www.youtube.com/watch?v=aIYHeez9cRY
https://www.youtube.com/watch?v=6iN6_hAoxv4
https://www.youtube.com/watch?v=cj44nIjf7Z4
https://www.youtube.com/watch?v=0rME8TTvbC0
https://www.youtube.com/watch?v=Hsr9rbIl0Io
https://www.youtube.com/watch?v=9gHblK-1v9o
https://www.youtube.com/watch?v=_KNA-c_FOpU
https://www.youtube.com/watch?v=AKUgoz_dIto
https://www.youtube.com/watch?v=mGSN65qhDy0
https://www.youtube.com/watch?v=xVl0iDFfqwc
https://www.youtube.com/watch?v=t_xlLocHepY
https://www.youtube.com/watch?v=maGvy3pC7DM
https://www.youtube.com/watch?v=QbIe8GpfLB4
https://www.youtube.com/watch?v=qGPOJe0TO4w
https://www.youtube.com/watch?v=KsYRLFMSV2I
https://www.youtube.com/watch?v=jf0V9hjjnJM
https://www.youtube.com/watch?v=t2gHdi7qbe4
https://www.youtube.com/watch?v=o5-qTnZB1n8
https://www.youtube.com/watch?v=8GfZ8sCqyck
https://www.youtube.com/watch?v=swmcTibPDWE
https://www.youtube.com/watch?v=1LA_QzmQ0FA
https://www.youtube.com/watch?v=P8p3S_l95Kk
https://www.youtube.com/watch?v=0GSMsVtjw2c
https://www.youtube.com/watch?v=9e0CVxsAVwA
https://www.youtube.com/watch?v=03R2jtrZPuU
https://www.youtube.com/watch?v=wGv7V89717w
https://www.youtube.com/watch?v=UvYQf2agLHc
https://www.youtube.com/watch?v=If5q4ZeTVb4
https://www.youtube.com/watch?v=QVQB_uj3Jlo
https://www.youtube.com/watch?v=Kou6XqXIgGI
https://www.youtube.com/watch?v=DhV8KorBX3s
https://www.youtube.com/watch?v=7duMTY-uNig
https://www.youtube.com/watch?v=zW14qlYg5Ts
https://www.youtube.com/watch?v=KFqnpNv2_jE
https://www.youtube.com/watch?v=r2KAuMZjckU
https://www.youtube.com/watch?v=B47-Y95EZh8
https://www.youtube.com/watch?v=C8TV7j3nb8I
https://www.youtube.com/watch?v=pn51tKgLIoQ
EOF

yt-dlp \
  --batch-file urls.txt \
  --skip-download \
  --write-subs --write-auto-subs \
  --sub-langs "pt-orig" \
  --sub-format vtt \
  --sleep-requests 1 \
  --sleep-subtitles 5 \
  --ignore-errors \
  --no-playlist \
  -o "subtitles/%(title)s [%(id)s].%(ext)s"
# Para rodar:
# chmod +x fetch_youtube_subtitles.sh
# ./fetch_youtube_subtitles.sh