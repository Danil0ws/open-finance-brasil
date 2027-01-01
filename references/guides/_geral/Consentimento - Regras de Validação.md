# Consentimento - Regras de Validação

v 1.0.9

**Objetivo desta página**

Demonstrar funcionalmente as regras de validação de qualidade de campos básicos e additionalInfos realizados na PCM. Estas validações são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

**Guia de leitura**

1.  Nos endpoints, a referência “v_x_” deve ser substituída pela versão da API que está sendo enviada. Por exemplo, para a versão 4 (v4) dos endpoints de pagamento, enviar “open-banking/automatic-payments/**v**_**4**_/recurring-consents/{recurringConsentId}”.
    
2.  Nos endpoints, a referência % significa que vale para qualquer conteúdo antes ou depois, de acordo com o endpoint em questão. Por exemplo, “%/automatic-payments/v_x_/recurring-consents%” significa que vale para os endpoints “/open-banking/automatic-payments/v2/recurring-consents” e “/open-banking/automatic-payments/v2/recurring-consents/{recurringConsentId}”.
    

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

**IMPORTANTE: as regras destacadas em verde são válidas apenas durante o período de adequação à próxima release.**

# **Dados Cadastrais e Transacionais**

### Consentimento

**Campo**

**Regra**

authorisationFlowIntent

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %consents/v_x_/consents
    
-   **E** método = POST
    

**ENTÃO**

-   Se authorisationFlowIntent for nulo, retorna Nulo
    
-   Se authorisationFlowIntent for vazio, retorna Vazio
    
-   Se authorisationFlowIntent não for HYBRID\_FLOW ou CIBA, retorna Inválido
    

companyProfileInfo

**SE**

-   Role = CLIENT
    
-   **E** personType = PJ ou PESSOA\_JURIDICA
    
-   **E** endpoint = %consents/v_x_/consents
    
-   **E** método = POST
    

**ENTÃO**

-   Se naturezaJuridica e porteEmpresa forem simultaneamente nulos ou vazios, retorna Nulo/Vazio
    
-   Se naturezaJuridica for nulo ou vazio e porteEmpresa estiver preenchido, retorna Incompleto - sem Natureza Juridica
    
-   Se naturezaJuridica estiver preenchido e porteEmpresa estiver nulo ou vazio, retorna Incompleto - sem Porte da Empresa
    

consentId

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/%
    
-   **E** não é método POST com statusCode 4xx e 5xx
    

**ENTÃO**

-   Se o consentId for nulo, retorna Nulo
    
-   Se o consentId for vazio, retorna Vazio
    
-   Se o REGEX do consentId não for ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*''%/?#\]+, retorna Invalido
    

dropReason

**SE**

-   Role = SERVER
    
-   **E** endpoint = %/consents/v_x_/consents
    
-   **E** método = POST
    

**ENTÃO**

-   Se o dropReason for nulo, retorna Nulo
    
-   Se o dropReason for vazio, retorna Vazio
    
-   Se o dropReason não for CREDENTIAL\_UNAVAILABLE, NONE, NO\_CREDENTIAL, NO\_AUTHORITY ou NO\_AUTHORITY\_PERSON\_MISMATCH retorna Invalido
    

expirationDateTime

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/v_x_/consents/%
    
-   **E** método = POST ou GET
    
-   **E** statusCode não for 4xx e 5xx
    

**ENTÃO**

-   Se o expirationDateTime estiver ausente ou nulo, não há crítica (consentimento com prazo indeterminado)
    
-   Se o expirationDateTime for vazio, retorna Vazio
    

journeyIsLinked

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/v_x_/consents ou %/consents/v_x_/consents/{consentId}
    
-   **E** método = POST ou GET
    

**ENTÃO**

-   Se o journeyIsLinked for nulo, retorna Nulo
    
-   Se o journeyIsLinked for vazio, retorna Vazio
    
-   Se o journeyIsLinked não for true ou false, retorna Invalido
    

personType

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents
    
-   **E** método = POST
    

**ENTÃO**

-   Se o personType for nulo, retorna Nulo
    
-   Se o personType for vazio, retorna Vazio
    
-   Se o personType não for PF, PJ, PESSOA\_NATURAL ou PESSOA\_JURIDICA, retorna Invalido
    

rejectedBy

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/v_x_/consents/%
    
-   **E** método = GET
    
-   **E** statusCode não for 4xx e 5xx
    
-   **E** status = REJECTED
    

**ENTÃO**

-   Se o rejectedBy for nulo, retorna Nulo
    
-   Se o rejectedBy for vazio, retorna Vazio
    
-   Se o rejectedBy não for USER, ASPSP ou TPP, retorna Invalido
    

rejectionReasonCode

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/v_x_/consents/%
    
-   **E** método = GET
    
-   **E** statusCode não for 4xx e 5xx
    
-   **E** status = REJECTED
    

**ENTÃO**

-   Se o rejectionReasonCode for nulo, retorna Nulo
    
-   Se o rejectionReasonCode for vazio, retorna Vazio
    
-   Se o rejectionReasonCode não for CONSENT\_EXPIRED, CUSTOMER\_MANUALLY\_REJECTED, CUSTOMER\_MANUALLY\_REVOKED, CONSENT\_MAX\_DATE\_REACHED, CONSENT\_TECHNICAL\_ISSUE, INTERNAL\_SECURITY\_REASON ou CONSENT\_MISSING\_INFORMATION, retorna Invalido
    

status

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/{consentId}
    
-   **E** método = GET
    
-   **E** statusCode não é 4xx ou 5xx
    

**ENTÃO**

-   Se o status for nulo, retorna Nulo
    
-   Se o status for vazio, retorna Vazio
    
-   Se o status não for AWAITING\_AUTHORISATION, AUTHORISED ou REJECTED retorna Invalido
    

tokenId

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/consents/%
    
-   **E** statusCode não é 4xx ou 5xx
    

**ENTÃO**

-   Se o tokenId for nulo, retorna Nulo
    
-   Se o tokenId for vazio, retorna Vazio
