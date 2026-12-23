# Regras de Descarte - CIBA

v 1.0.1

**Objetivo desta página**

Demonstrar funcionalmente as regras de descartes de reportes CIBA realizados na PCM. Estas regras são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

panel\_c1wide4000

Rascunho: as mensagens de descarte seguem o padrão das demais APIs de reporte da PCM e devem ser confirmadas contra a implementação da CIBA API antes da publicação.

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# **CIBA API**

**Campo**

**Regra**

authReqId

**Informação não enviada**

-   **Invalid type: authReqId: Required:** campo authReqId ausente quando o campo error não foi informado, ou nos endpoints %/server/notification e %/server/approval
    
-   **Missing property, authReqId can't be empty:** campo authReqId não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid type: authReqId: Expected string, received 'xxxx':** conteúdo do campo authReqId inválido, deve ser string
    
-   **Invalid format: authReqId: String must contain at least 1 character(s):** conteúdo do campo authReqId inválido, deve possuir pelo menos um caractere
    

clientOrgId

**Informação não enviada**

-   **Invalid type: clientOrgId: Required:** campo clientOrgId ausente
    
-   **Missing property, clientOrgId can't be empty:** campo clientOrgId não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid format: clientOrgId: Invalid uuid:** campo clientOrgId vazio, inválido ou com mais de 36 caracteres
    
-   **Invalid field type, clientOrgId must be a valid uuid:** campo clientOrgId deve obedecer ao formato UUID
    

consentId

**Informação não enviada**

-   **Invalid type: consentId: Required:** campo consentId ausente
    
-   **Missing property, consentId can't be empty:** campo consentId não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field type, consentId need match with regex:** conteúdo do campo consentId inválido, não está dentro do padrão especificado
    
-   **Invalid format: consentId: String must contain at least 1 character(s):** conteúdo do campo consentId inválido, deve possuir pelo menos um caractere
    

consentWasApproved

**Informação não enviada**

-   **Invalid type: consentWasApproved: Required:** campo consentWasApproved ausente
    
-   **Missing property, consentWasApproved can't be empty:** campo consentWasApproved não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field value, consentWasApproved must be a valid enum:** conteúdo do campo consentWasApproved inválido, deve ser um enum válido
    
-   **Invalid value: consentWasApproved: Invalid enum value. Expected 'TRUE' | 'FALSE', received 'xxxx':** conteúdo do campo consentWasApproved inválido, recebido conteúdo não determinado no enum do campo
    

error

**Informação não enviada**

-   **Invalid type: error: Required:** campo error ausente quando o campo authReqId não foi informado
    
-   **Missing property, error can't be empty:** campo error não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid type: error: Expected string, received 'xxxx':** conteúdo do campo error inválido, deve ser string
    
-   **Invalid format: error: String must contain at least 1 character(s):** conteúdo do campo error inválido, deve possuir pelo menos um caractere
    

httpMethod

**Informação não enviada**

-   **Invalid type: httpMethod: Required:** campo httpMethod ausente
    
-   **Missing property, httpMethod can't be empty:** campo httpMethod não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field value, httpMethod must be a valid enum:** conteúdo do campo httpMethod inválido, deve ser um enum válido
    
-   **Invalid value: httpMethod: Invalid enum value. Expected 'POST' | 'GET' | 'PATCH' | 'DELETE', received 'xxxx':** conteúdo do campo httpMethod inválido, recebido conteúdo não determinado no enum do campo
    

loginHint

**Informação não enviada**

-   **Invalid type: loginHint: Required:** campo loginHint ausente
    
-   **Missing property, loginHint can't be empty:** campo loginHint não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field type, loginHint need match with regex:** conteúdo do campo loginHint inválido, não está dentro do padrão especificado
    
-   **Invalid format: loginHint: String must contain at least 1 character(s):** conteúdo do campo loginHint inválido, deve possuir pelo menos um caractere
    

notificationTimeStamp

**Informação não enviada**

-   **Invalid type: notificationTimeStamp: Required:** campo notificationTimeStamp ausente
    
-   **Missing property, notificationTimeStamp can't be empty:** campo notificationTimeStamp não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid format: notificationTimeStamp: Invalid date:** conteúdo do campo notificationTimeStamp inválido, não é uma data válida
    
-   **Invalid field type, notificationTimeStamp must be a valid date:** conteúdo do campo notificationTimeStamp inválido, não é uma data válida
    

os

**Informação não enviada**

-   **Invalid type: os: Required:** campo os ausente
    
-   **Missing property, os can't be empty:** campo os não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field value, os must be a valid enum:** conteúdo do campo os inválido, deve ser um enum válido
    
-   **Invalid value: os: Invalid enum value. Expected 'ANDROID' | 'IOS' | 'LINUX' | 'MACOS' | 'OTHER' | 'UNIX' | 'WINDOWS', received 'xxxx':** conteúdo do campo os inválido, recebido conteúdo não determinado no enum do campo
    

osVersion

**Informação não enviada**

-   **Invalid type: osVersion: Required:** campo osVersion ausente
    
-   **Missing property, osVersion can't be empty:** campo osVersion não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid type: osVersion: Expected string, received 'xxxx':** conteúdo do campo osVersion inválido, deve ser string
    
-   **Invalid format: osVersion: String must contain at least 1 character(s):** conteúdo do campo osVersion inválido, deve possuir pelo menos um caractere
    

platform

**Informação não enviada**

-   **Invalid type: platform: Required:** campo platform ausente
    
-   **Missing property, platform can't be empty:** campo platform não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid field value, platform must be a valid enum:** conteúdo do campo platform inválido, deve ser um enum válido
    
-   **Invalid value: platform: Invalid enum value. Expected 'APP' | 'BROWSER', received 'xxxx':** conteúdo do campo platform inválido, recebido conteúdo não determinado no enum do campo
    

serverOrgId

**Informação não enviada**

-   **Invalid type: serverOrgId: Required:** campo serverOrgId ausente
    
-   **Missing property, serverOrgId can't be empty:** campo serverOrgId não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid format: serverOrgId: Invalid uuid:** campo serverOrgId vazio, inválido ou com mais de 36 caracteres
    
-   **Invalid field type, serverOrgId must be a valid uuid:** campo serverOrgId deve obedecer ao formato UUID
    

statusCode

**Informação não enviada**

-   **Invalid type: statusCode: Required:** campo statusCode ausente
    
-   **Missing property, statusCode can't be empty:** campo statusCode não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid value: statusCode must be between 200 and 599:** campo statusCode com valor menor do que 200 ou maior do que 599
    

timestamp

**Informação não enviada**

-   **Invalid type: timestamp: Required:** campo timestamp ausente
    
-   **Missing property, timestamp can't be empty:** campo timestamp não pode estar vazio
    

**Conteúdo inválido**

-   **Invalid format: timestamp: Invalid date:** conteúdo do campo timestamp inválido, não é uma data válida
    
-   **Invalid field type, timestamp must be a valid date:** conteúdo do campo timestamp inválido, não é uma data válida
    
-   **Validation error: Report is too old:** campo timestamp com data passada de 7 dias
    
-   **Timestamp is in the future, timestamp of report is in the future:** conteúdo do campo timestamp futuro em relação à data de recebimento do reporte
