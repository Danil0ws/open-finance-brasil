# Regras de Descarte - EP

v 1.0.0

**Objetivo desta página**

Demonstrar funcionalmente as regras de descartes de reportes de Estados de Pagamento realizados na PCM. Estas regras são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# **API Estados de Pagamento**

**Campo**

**Regra**

clientOrgId

**Informação não enviada**

-   **clientOrgId should not be empty:** campo clientOrgId ausente ou vazio
    

**Conteúdo inválido**

-   **clientOrgId must be a string:** tipo do campo clientOrgId inválido; esperado string
    
-   **clientOrgId must be a UUID:** campo clientOrgId deve estar no formato UUID
    

consentId

**Informação não enviada**

-   **consentId should not be empty:** campo consentId ausente ou vazio
    

**Conteúdo inválido**

-   **consentId must be a string:** tipo do campo consentId inválido; esperado string
    

eventDateTime

**Informação não enviada**

-   **eventDateTime should not be empty:** campo eventDateTime ausente ou vazio
    

**Conteúdo inválido**

-   **eventDateTime must be a string:** tipo do campo eventDateTime inválido; esperado string
    
-   **eventDateTime must be a valid ISO 8601 date string:** conteúdo do campo eventDateTime inválido; deve ser uma data no formato ISO 8601
    
-   **EventDateTime must not be older than 7 days:** campo eventDateTime com data anterior a 7 dias
    
-   **Timestamp must not be more than 5 minutes in the future:** campo eventDateTime com data mais de 5 minutos no futuro
    

paymentId

**Informação não enviada**

-   **paymentId should not be empty:** campo paymentId ausente ou vazio
    

**Conteúdo inválido**

-   **paymentId must be a string:** tipo do campo paymentId inválido; esperado string
    

paymentStatus

**Informação não enviada**

-   **paymentStatus should not be empty:** campo paymentStatus ausente ou vazio
    

**Conteúdo inválido**

-   **paymentStatus must be a string:** tipo do campo paymentStatus inválido; esperado string
    
-   **paymentStatus must be one of the following values: ACSC, RJCT, CANC, SCHD:** conteúdo do campo paymentStatus inválido, recebido conteúdo não determinado no enum do campo
    

paymentType

**Informação não enviada**

-   **paymentType should not be empty:** campo paymentType ausente ou vazio
    

**Conteúdo inválido**

-   **paymentType must be one of the following values: IMMEDIATE, RECURRENT, SWEEPING, AUTOMATIC, SCHEDULED, WITHDRAW, CHANGE:** conteúdo do campo paymentType inválido, recebido conteúdo não determinado no enum do campo
    

statusReasonCode

**Informação não enviada**

-   **statusReasonCode should not be empty:** campo statusReasonCode ausente ou vazio; é obrigatório quando paymentStatus for RJCT ou CANC
    

Propriedade não prevista

**Conteúdo inválido**

-   **property \_storageId should not exist:** payload contém uma propriedade que não faz parte do contrato da API (o nome da propriedade na mensagem varia conforme o campo enviado)
