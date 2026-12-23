# Campos Obrigatórios e Opcionais - CIBA

v 1.0.2

Dica: para rolar a tabela horizontalmente, segure SHIFT e utilize o botão de rolagem do mouse.

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# **CIBA API**

## Campos que devem ser informados à PCM via POST

**Campo**

**Definição**

**Obrigatório**

**Regra de obrigatoriedade**

**Tipo**

**Roles**

**Domínio**

**Endpoints**

**Versões**

**Tamanho máximo**

**Valor mínimo**

**Valor máximo**

**Padrão**

**Exemplo**

authReqId

Identificador da transação CIBA retornado pela transmissora na resposta do `bc-authorize` (parâmetro `auth_req_id` do protocolo).

Condicional

Obrigatório quando o campo `error` não for informado. Nos endpoints de notification e approval, que não recebem `error`, é sempre obrigatório.

string

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb  
/report-api/v_x_/ciba/server/notification  
/report-api/v_x_/ciba/server/approval

v2

auth\_req\_A1B2C3D4E5F6G7H8

clientOrgId

Identificador da organização de onde a chamada foi disparada

Sim

Obrigatório nos endpoints do role CLIENT. Não é informado pelo role SERVER.

Quando a instituição mãe reportar em nome de uma instituição filha, deve ser preenchido com o organisationId da instituição filha.

string <uuid>

CLIENT

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/client/cb

v2

36

^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$

56411f7e-d58b-44a8-8a2b-ff326d3f2955

consentId

O consentId é o identificador único do consentimento e deverá ser um URN - Uniform Resource Name.

Sim

Obrigatório em todos os endpoints listados.

string

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb  
/report-api/v_x_/ciba/server/notification  
/report-api/v_x_/ciba/server/approval

v2

256

^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$

urn:bancoex:C1DD33123

consentWasApproved

Indica se o consentimento foi aprovado pelo cliente ou pelos aprovadores no canal da transmissora.

Sim

Obrigatório no endpoint de approval.

enum<string>

SERVER

TRUE, FALSE

/report-api/v_x_/ciba/server/approval

v2

TRUE

error

Código de erro retornado no payload do `bc-authorize` ou do `cb`.

Condicional

Obrigatório quando o campo `authReqId` não for informado, por exemplo quando o `bc-authorize` falha e nenhum `auth_req_id` é emitido.

string

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

access\_denied

httpMethod

Método HTTP da solicitação

Sim

Obrigatório em todos os endpoints listados.

string

CLIENT

SERVER

POST, GET, PATCH, DELETE

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

POST

loginHint

Identificador do contexto autorizável previamente estabelecido, enviado no `bc-authorize` (parâmetro `login_hint` do protocolo). No âmbito do Open Finance Brasil, deve ser um identificador de consentimento de dados (consentId).

Sim

Obrigatório no endpoint de bc-authorize.

string

CLIENT

/report-api/v_x_/ciba/client/bc-authorize

v2

256

^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$

urn:bancoex:C1DD33123

notificationTimeStamp

Data/Hora UTC no formato ISO8601 com milissegundos (YYYY-MM-DDTHH:mm:ss.sssZ) do momento em que a transmissora disparou a notificação ao cliente ou aos aprovadores.

Sim

Obrigatório nos endpoints de notification e approval.

Com notificação disparada: informar o momento em que a transmissora disparou a notificação, mesmo que a entrega ao cliente falhe ou que a aprovação seja concluída pela Central Open Finance.

Sem notificação disparada (exceção): no reporte da rota `/server/approval`, informar no `notificationTimeStamp` o mesmo valor do campo `timestamp` desse reporte, idêntico até o milissegundo. Nesse caso, não enviar reporte na rota `/server/notification` para o respectivo `authReqId`.

A obrigação de notificar ativamente o cliente ou os aprovadores ao menos uma vez permanece vigente

Na rota `/server/notification`, enviar um reporte a cada notificação disparada ao cliente ou aos aprovadores. Pode haver mais de um reporte para o mesmo `authReqId`, e o `notificationTimeStamp` de cada reporte deve corresponder ao momento da respectiva notificação.

string <date-time>

SERVER

/report-api/v_x_/ciba/server/notification  
/report-api/v_x_/ciba/server/approval

v2

28

^\\d{4}-\\d{2}-\\d{2}T(?:\[01\]\\d|2\[0-3\]):\[0-5\]\\d:\[0-5\]\\d(?:\\.\\d+)?(?:Z|\[+-\]\[01\]\\d:\[0-5\]\\d)$

2021-11-11T18:08:08.278Z

os

Sistema Operacional utilizado

Não

Quando informado, deve seguir o domínio do campo.

enum<string>

CLIENT

SERVER

ANDROID, IOS, LINUX, MACOS, OTHER, UNIX, WINDOWS

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

LINUX

osVersion

Versão do Sistema Operacional utilizado

Não

string

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

20.04

platform

Identifica a plataforma utilizada

Não

Quando informado, deve seguir o domínio do campo.

enum<string>

CLIENT

SERVER

APP, BROWSER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

BROWSER

serverOrgId

Identificador da organização para onde a chamada foi feita

Sim

Obrigatório nos endpoints do role SERVER. Não é informado pelo role CLIENT.

Quando a instituição mãe reportar em nome de uma instituição filha, deve ser preenchido com o organisationId da instituição filha.

string <uuid>

SERVER

/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/server/cb  
/report-api/v_x_/ciba/server/notification  
/report-api/v_x_/ciba/server/approval

v2

36

^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$

c1ca8e62-9d6f-4ea3-84f2-d66bc0a8f7dc

statusCode

Status de retorno HTTP da solicitação

Sim

Obrigatório em todos os endpoints listados.

integer <int32>

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb

v2

200

599

200

timestamp

Data/Hora UTC no formato ISO8601 com milissegundos (YYYY-MM-DDTHH:mm:ss.sssZ) do momento em que a chamada foi disparada, imediatamente antes do primeiro byte enviado na requisição.

Sim

Obrigatório em todos os endpoints listados.

string <date-time>

CLIENT

SERVER

/report-api/v_x_/ciba/client/bc-authorize  
/report-api/v_x_/ciba/server/bc-authorize  
/report-api/v_x_/ciba/client/cb  
/report-api/v_x_/ciba/server/cb  
/report-api/v_x_/ciba/server/notification  
/report-api/v_x_/ciba/server/approval

v2

28

^\\d{4}-\\d{2}-\\d{2}T(?:\[01\]\\d|2\[0-3\]):\[0-5\]\\d:\[0-5\]\\d(?:\\.\\d+)?(?:Z|\[+-\]\[01\]\\d:\[0-5\]\\d)$

2021-11-11T18:08:08.278Z

## Campos retornados em response

**Campo**

**Definição**

**Tipo**

**Domínio**

**Padrão**

**Exemplo**

correlationId

Retorna o valor do atributo `correlationId` informado na solicitação de inclusão de reporte sem alteração.

string

^\[- /:\_.',0-9a-zA-Z\]{0,100}$

uGQHwNupARo7I9E2PLJZph18a0M9y7DcUe7ITt3DqUOJd9NVjnskxf2

reportId

Identificador único interno do reporte no formato UUID v4.

string <uuid>

^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$

0f8b5c7e-3a2d-4b1e-9c6f-7d8e9a0b1c2d

status

Informa o status do registro de reporte.  
**ACCEPTED:** O status ACCEPTED indica que a validação de formato do reporte não tem erros e este será enviado para processamento.  
**DISCARDED:** O status DISCARDED indica que o reporte enviado pelo participante foi rejeitado pela PCM. O motivo do descarte será enviado com a resposta, podendo ser por conta de um reporte inválido ou por um erro no processamento. Não é possível modificar um reporte DISCARDED, portanto o reportador deverá corrigir o registro que apresentou erro e reenviar via POST.

enum<string>

ACCEPTED, DISCARDED

ACCEPTED
