# API Exchange - Open Finance Brasil

> API de Câmbio do Open Finance Brasil – Fase 4. — v1.1.0

- **Versão:** 1.1.0
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_exchange_-_open_finance_brasil/1.1.0.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

API de Câmbio do Open Finance Brasil – Fase 4.
API que retorna informações de Câmbio.

## Endpoints

### `GET /online-rates`
Conjunto de informações de Câmbio para taxa online.

As instituições autorizadas a operar em câmbio que disponibilizam em seus canais digitais a possibilidade de contratação ou a informação de taxa de câmbio devem retornar as condições no momento da consulta, sendo admitida uma defasagem máxima de atualização de 5 minutos em relação a seus canais digitais.  Já as demais instituições participantes do Open Finance autorizadas a operar em câmbio podem adotar as janelas de consulta da PTAX como frequência mínima de atualização das informações retornadas neste serviço.

### `GET /vet-values`
Conjunto de informações de Câmbio para valor do VET.

Método para disponibilizar os VETs praticados pela instituição nas operações de câmbio, agrupados por tipo de operação (compra ou venda), moeda, forma de entrega, faixas de valores e público-alvo (pessoa física, pessoa jurídica ou ambos).
