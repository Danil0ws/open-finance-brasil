# Reportes CIBA na PCM — Guia de Implementação

panel\_c1wide4000

Esta página descreve **como reportar as jornadas CIBA à PCM** — as rotas, os campos e os valores que cada participante deve enviar. Ela não descreve o protocolo CIBA em si; para o protocolo, consulte a _Jornada de Dados do Cliente com CIBA_.

# Reportes CIBA na PCM — Guia de Implementação

Esta página descreve como os participantes do Open Finance Brasil devem **reportar as jornadas CIBA à Plataforma de Coleta de Métricas (PCM)**, e como a PCM recebe e valida esses reportes para viabilizar os indicadores de monitoramento do piloto.

## 1\. Contexto

O CIBA (_Client Initiated Backchannel Authentication_) é o protocolo de autenticação desacoplada que permite ao cliente autorizar o compartilhamento de dados cadastrais e transacionais sem estar presente no dispositivo da receptora. A autorização acontece de forma assíncrona no canal da transmissora.

Para o monitoramento do ecossistema, a PCM precisa observar essas jornadas. Como no restante do Open Finance, isso é feito por **reporte**: cada ponta (receptora e transmissora) envia à PCM um registro dos eventos observáveis da jornada. Esta página trata exclusivamente dessa camada de reporte.

panel\_c1wide4000

**Duas camadas que não se confundem.** O _protocolo_ CIBA (endpoints `/bc-authorize`, `/token`, PING) é o fluxo real entre receptora e transmissora. O _reporte à PCM_ é o que cada ponta envia para a plataforma monitorar. As rotas de reporte descritas nesta página **não são** os endpoints do protocolo — são rotas de reporte da PCM.

A leitura recomendada desta página segue a ordem natural da implementação: primeiro a **jornada CIBA e seus eventos** (seção 2), para entender o que há para reportar; depois **o que reportar** em cada ponto da jornada (seção 3), que é a parte de instrução; por fim, **como a PCM processa** o que foi reportado (seção 4), como contexto.

## 2\. A jornada CIBA e seus eventos de reporte

A jornada CIBA é desacoplada: a receptora (RP / CLIENT) inicia a autenticação, a aprovação ocorre no canal da transmissora (OP / SERVER) de forma assíncrona, e o resultado só é conhecido quando a receptora troca os tokens. Cada evento observável dessa jornada corresponde a uma **rota de reporte** à PCM.

### 2.1. Eventos e rotas

A URL segrega o reporte por role (`client`/`server`). A rota-base do serviço na PCM segue o padrão `/report-api/vx/ciba/<role>/<evento>`.

Rota de reporte

Quem reporta

Evento da jornada

`/ciba/client/bc-authorize`

CLIENT

Início da autenticação desacoplada — a receptora solicita a autorização CIBA à transmissora.

`/ciba/server/bc-authorize`

SERVER

Recebimento, pela transmissora, da solicitação de autenticação desacoplada enviada pela receptora.

`/ciba/client/cb`

CLIENT

Recebimento, pela receptora, do callback de notificação PING enviado pela transmissora.

`/ciba/server/cb`

SERVER

Envio, pela transmissora, do callback de notificação PING para a receptora (`backchannel_client_notification_endpoint`).

`/ciba/server/notification`

SERVER

Notificação do cliente ou dos aprovadores do consentimento, interna à transmissora.  
Enviar um reporte a cada notificação disparada. Pode haver mais de um reporte para o mesmo `authReqId`.

`/ciba/server/approval`

SERVER

Decisão de aprovação ou rejeição do consentimento pelo aprovador, na transmissora.

panel\_c1wide4000

`cb` e `notification` são eventos distintos: `cb` é o callback PING _entre instituições_ (transmissora → receptora); `notification` é a notificação aos aprovadores, _interna_ à transmissora. O PING (`cb`) não carrega o desfecho — ele é conhecido quando a receptora troca o `auth_req_id` por tokens no `/token`. Referência: seção 4.7 da _Jornada de Dados do Cliente com CIBA_.

### 2.2. A jornada ponta a ponta

![ciba-reportes-jornada-20261106-173101-20261106-201455.png](images/ciba-reportes-jornada-20261106-173101-20261106-201455.png)

## 3\. O que reportar

Esta seção é a instrução de implementação: o que cada participante envia à PCM. Os campos, a obrigatoriedade e as regras estão detalhados nas Especificações por domínio - CIBA. A tabela abaixo resume o conjunto.

### 3.1. Campos do reporte

Campo

Tipo / valor

Role

Obrigatório

Rotas

Observação

`authReqId`

string

CLIENT, SERVER

Condicional

todas

Identificador da jornada CIBA. Obrigatório quando `error` não for informado; em notification e approval é sempre obrigatório.

`clientOrgId`

string <uuid>

CLIENT

Sim

client/bc-authorize, client/cb

Identificador da organização do role CLIENT.

`consentId`

string

CLIENT, SERVER

Sim

todas

Consentimento associado à jornada.

`consentWasApproved`

enum: TRUE, FALSE

SERVER

Sim

server/approval

Resultado da decisão do aprovador.

`error`

string

CLIENT, SERVER

Condicional

client/bc-authorize, server/bc-authorize, client/cb, server/cb

Código de erro do payload. Obrigatório quando `authReqId` não for informado.

`httpMethod`

string: POST, GET, PATCH, DELETE

CLIENT, SERVER

Sim

client/bc-authorize, server/bc-authorize, client/cb, server/cb

—

`loginHint`

string

CLIENT

Sim

client/bc-authorize

No OFB, é o próprio `consentId`.

`notificationTimeStamp`

date-time

SERVER

Sim

server/notification, server/approval

Momento em que a transmissora disparou a notificação ao cliente ou aos aprovadores. Em server/notification, o valor de cada reporte corresponde ao momento da respectiva notificação.

`os`

enum: ANDROID, IOS, LINUX, MACOS, OTHER, UNIX, WINDOWS

CLIENT, SERVER

CLIENT: Sim  
SERVER: Não

client/bc-authorize, server/bc-authorize, client/cb, server/cb

Quando informado, deve seguir o domínio indicado.

`osVersion`

string

CLIENT, SERVER

CLIENT: Sim  
SERVER: Não

client/bc-authorize, server/bc-authorize, client/cb, server/cb

`platform`

enum: APP, BROWSER

CLIENT, SERVER

CLIENT: Sim  
SERVER: Não

client/bc-authorize, server/bc-authorize, client/cb, server/cb

Quando informado, deve seguir o domínio indicado.

`serverOrgId`

string <uuid>

SERVER

Sim

server/bc-authorize, server/cb, server/notification, server/approval

Identificador da organização do role SERVER.

`statusCode`

integer <int32> (200–599)

CLIENT, SERVER

Sim

client/bc-authorize, server/bc-authorize, client/cb, server/cb

—

`timestamp`

date-time

CLIENT, SERVER

Sim

todas

Momento em que a chamada foi disparada.

panel\_c1wide4000

Cada role informa apenas o próprio identificador: `clientOrgId` nas rotas `client/*` e `serverOrgId` nas rotas `server/*`. O detalhamento completo (domínio, tamanho, padrão, exemplo e regras de descarte) está nas Especificações por domínio - CIBA.

### 3.2. Reporte no consentimento (API Private)

Parte da jornada CIBA é observada no reporte de **consentimento**, que já existe hoje na Private API. Para que o CIBA seja identificável nesse reporte, aplicam-se os valores e campos abaixo.

**Valores a reportar em campos existentes:**

Campo

Valor no reporte CIBA

`authorisationFlowIntent`

Reportar `CIBA`

`platform`

Reportar um dos valores do enum `APP`, `BROWSER`.

**Novos campos de** `additionalInfo` **a incluir no reporte de consentimento da Private API:**

Campo

Tipo / valor

Observação

`auth_req_id`

string

Identificador da jornada CIBA.

`login_hint`

string

Corresponde ao `consentId`.

`os`

enum: ANDROID, IOS, LINUX, MACOS, OTHER, UNIX, WINDOWS

—

## 4\. Como a PCM processa (contexto)

Esta seção não é instrução de reporte — descreve o que a PCM faz com os reportes recebidos, para dar contexto a quem implementa. O comportamento abaixo é interno à plataforma.

### 4.1. Ingestão e validação

Cada reporte recebido passa por autenticação (AuthGuard JWT) e por validação de contrato/schema. Os reportes que estão dentro do contrato são aceitos (ACCEPTED) e seguem para as etapas seguintes de processamento; os que violam o contrato são descartados (DISCARDED), com o motivo do descarte registrado. Cada evento é recebido, validado e armazenado de forma independente.

### 4.2. Visão macro do processamento

![ciba-reportes-processamento-20261106-173101-20261106-201502.png](images/ciba-reportes-processamento-20261106-173101-20261106-201502.png)
