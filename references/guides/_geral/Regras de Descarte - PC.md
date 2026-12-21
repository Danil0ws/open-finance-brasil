# Regras de Descarte - PC

v 1.0.3

**Objetivo desta página**

Demonstrar funcionalmente as regras de descartes de reportes realizados na PCM. Estas regras são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

# **Credit Portability API**

**Campo**

**Regra**

clientOrgId

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **clientOrgId is not found in directory:** o clientOrgId deve estar cadastrado no Diretório Central
    
-   **clientOrgId 'nnnn' is invalid to role CLIENT.:** o clientOrgId deve possuir o role CLIENT no Diretório Central
    
-   **clientOrgId must match pattern /^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$/:** clientOrgId deve obedecer ao formato UUID
    
-   **Requester id mismatch with clientOrgId:** organização que enviou o reporte com role CLIENT não é o clientOrgId
    

clientSSId

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **clientSSId must match pattern /^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$/:** clientSSId deve obedecer ao formato UUID
    

consentId

**Conteúdo inválido**

-   **consentId must match pattern /^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$/:** consentId deve obedecer ao padrão urn
    

creationDateTime

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **creationDateTime must match pattern /^d{4}-d{2}-d{2}T(?:\[01\]d|2\[0-3\]):\[0-5\]d:\[0-5\]d(?:.d+)?(?:Z|\[+-\]\[01\]d:\[0-5\]d)$/:** creationDateTime deve obedecer ao padrão date-time
    

creditPortabilityStatus

**Conteúdo inválido**

-   **creditPortabilityStatus must be a valid enum value:** creditPortabilityStatus deve obedecer ao domínio do campo
    

endpoint

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   Deve ser um endpoint ingerido pela PCM para ser considerado válido
    

endpointUriPrefix

**Informação não enviada**

-   **endpointUriPrefix is required:** o campo endpointUriPrefix deve ser enviado obrigatoriamente no reporte
    

**Conteúdo inválido**

-   **endpointUriPrefix must match pattern /^\[- /:\_.',0-9a-zA-Z\]{0,200}$/:** endpointUriPrefix informado fora do padrão de 200 caracteres alfanuméricos
    

fapiInteractionId

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **fapiInteractionId must match pattern /^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$/:** fapiInteractionId deve obedecer ao padrão UUID
    

httpMethod

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **httpMethod must be a string:** o campo httpMethod foi informado em um formato diferente do esperado (string)
    
-   **httpMethod must be a valid enum value:** httpMethod deve obedecer ao domínio do campo
    

portabilityId

**Conteúdo inválido**

-   **portabilityId must match pattern /^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$/:** portabilityId deve obedecer ao padrão UUID
    

processTimespan

**Informação não enviada**

-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **processTimespan must be an integer:** o campo processTimespan deve ser numérico
    

rejectedBy

**Conteúdo inválido**

-   **rejectedBy must be a valid enum value:** rejectedBy deve obedecer ao domínio do campo
    

role

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **role must be one of the following values: CLIENT, SERVER:** role deve obedecer ao domínio do campo
    

serverOrgId

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **serverOrgId is not found in directory:** o serverOrgId deve estar cadastrado no Diretório Central
    
-   **serverOrgId must match pattern /^\[0-9a-fA-F\]{8}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{4}-\[0-9a-fA-F\]{12}$/:** serverOrgId deve obedecer ao padrão UUID
    
-   **Requester id mismatch with serverOrgId:** organização que enviou o reporte com role SERVER não é o serverOrgId
    

statusCode

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **statusCode must be at least 200:** statusCode não pode ser inferior a 200
    
-   **statusCode must be at most 599:** statusCode não pode ser superior a 599
    

statusUpdateDateTime

**Conteúdo inválido**

-   **statusUpdateDateTime must match pattern /^d{4}-d{2}-d{2}T(?:\[01\]d|2\[0-3\]):\[0-5\]d:\[0-5\]d(?:.d+)?(?:Z|\[+-\]\[01\]d:\[0-5\]d)$/:** statusUpdateDateTime deve obedecer ao padrão date-time
    

timestamp

**Informação não enviada**

-   Não pode estar vazio
    
-   Deve ser enviado no payload (não deve estar ausente)
    

**Conteúdo inválido**

-   **Timestamp must not be older than 7 days:** campo timestamp com data passada de 7 dias
    
-   **timestamp must not be more than 5 minutes in the future:** campo timestamp com data/hora superior a 5 minutos da data/hora do recebimento do reporte
    
-   **timestamp must match pattern /^d{4}-d{2}-d{2}T(?:\[01\]d|2\[0-3\]):\[0-5\]d:\[0-5\]d(?:.d+)?(?:Z|\[+-\]\[01\]d:\[0-5\]d)$/:** campo timestamp deve obedecer ao formato date-time
