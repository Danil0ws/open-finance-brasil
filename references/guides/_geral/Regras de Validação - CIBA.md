# Regras de Validação - CIBA

v 1.0.1

**Objetivo desta página**

Demonstrar funcionalmente as regras de validação de qualidade de campos realizadas na PCM para os reportes CIBA. Estas validações são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

**Guia de leitura**

1.  Nos endpoints, a referência “v_x_” deve ser substituída pela versão da API que está sendo enviada. Por exemplo, para a versão 2 (v2) do endpoint de bc-authorize, enviar “/report-api/**v**_**2**_/ciba/client/bc-authorize”.
    
2.  Nos endpoints, a referência % significa que vale para qualquer conteúdo antes ou depois, de acordo com o endpoint em questão. Por exemplo, “%/server/cb” significa que vale para o endpoint “/report-api/v2/ciba/server/cb”.
    

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# CIBA

**Campo**

**Regra**

authReqId

**SE**

-   Endpoint = %/server/notification, %/server/approval, %/client/bc-authorize, %/client/cb ou %/server/cb, %/server/bc-authorize
    
-   **E** o campo error não for informado
    

**ENTÃO**

-   Se o authReqId for nulo, retorna Nulo
    
-   Se o authReqId for vazio, retorna Vazio
    

clientOrgId

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/client/bc-authorize ou %/client/cb
    

**ENTÃO**

-   Se o clientOrgId for nulo, retorna Nulo
    
-   Se o clientOrgId for vazio, retorna Vazio
    
-   Se o REGEX do clientOrgId não for ^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$, retorna Invalido
    

consentId

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb, %/server/cb, %/server/notification ou %/server/approval
    

**ENTÃO**

-   Se o consentId for nulo, retorna Nulo
    
-   Se o consentId for vazio, retorna Vazio
    
-   Se o REGEX do consentId não for ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$, retorna Invalido
    

consentWasApproved

**SE**

-   Role = SERVER
    
-   **E** endpoint = %/server/approval
    

**ENTÃO**

-   Se o consentWasApproved for nulo, retorna Nulo
    
-   Se o consentWasApproved for vazio, retorna Vazio
    
-   Se o consentWasApproved não for TRUE ou FALSE, retorna Invalido
    

error

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb ou %/server/cb
    
-   **E** o campo authReqId não for informado
    

**ENTÃO**

-   Se o error for nulo, retorna Nulo
    
-   Se o error for vazio, retorna Vazio
    

httpMethod

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb, %/server/cb
    

**ENTÃO**

-   Se o httpMethod for nulo, retorna Nulo
    
-   Se o httpMethod for vazio, retorna Vazio
    
-   Se o httpMethod não for POST, GET, PATCH ou DELETE, retorna Invalido
    

loginHint

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/client/bc-authorize
    

**ENTÃO**

-   Se o loginHint for nulo, retorna Nulo
    
-   Se o loginHint for vazio, retorna Vazio
    
-   Se o REGEX do loginHint não for ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$, retorna Invalido
    

notificationTimeStamp

**SE**

-   Role = SERVER
    
-   **E** endpoint = %/server/notification ou %/server/approval
    

**ENTÃO**

-   Se o notificationTimeStamp for nulo, retorna Nulo
    
-   Se o notificationTimeStamp for vazio, retorna Vazio
    

os

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb ou %/server/cb
    

**ENTÃO**

-   Se o os for nulo, retorna Nulo
    
-   Se o os for vazio, retorna Vazio
    
-   Se o os não for ANDROID, IOS, LINUX, MACOS, OTHER, UNIX ou WINDOWS, retorna Invalido
    

osVersion

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb ou %/server/cb
    

**ENTÃO**

-   Se o osVersion for nulo, retorna Nulo
    
-   Se o osVersion for vazio, retorna Vazio
    

platform

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb ou %/server/cb
    

**ENTÃO**

-   Se o platform for nulo, retorna Nulo
    
-   Se o platform for vazio, retorna Vazio
    
-   Se o platform não for APP ou BROWSER, retorna Invalido
    

serverOrgId

**SE**

-   Role = SERVER
    
-   **E** endpoint = %/server/bc-authorize, %/server/cb, %/server/notification ou %/server/approval
    

**ENTÃO**

-   Se o serverOrgId for nulo, retorna Nulo
    
-   Se o serverOrgId for vazio, retorna Vazio
    
-   Se o REGEX não for ^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$, retorna Invalido
    

statusCode

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb, %/server/cb
    

**ENTÃO**

-   Se o statusCode for nulo, retorna Nulo
    
-   Se o statusCode for vazio, retorna Vazio
    
-   Se o statusCode for menor do que 200 ou maior do que 599, retorna Invalido
    

timestamp

**SE**

-   Endpoint = %/client/bc-authorize, %/server/bc-authorize, %/client/cb, %/server/cb, %/server/notification ou %/server/approval
    

**ENTÃO**

-   Se o timestamp for nulo, retorna Nulo
    
-   Se o timestamp for vazio, retorna Vazio
