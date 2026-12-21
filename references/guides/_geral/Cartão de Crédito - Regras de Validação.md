# Cartão de Crédito - Regras de Validação

v 1.0.4

**Objetivo desta página**

Demonstrar funcionalmente as regras de validação de qualidade de campos básicos e additionalInfos realizados na PCM. Estas validações são utilizadas para aberturas de tickets e monitoramento através do dashboard de Monitoramento Operacional.

**Guia de leitura**

1.  Nos endpoints, a referência % significa que vale para qualquer conteúdo antes ou depois, de acordo com o endpoint em questão. Por exemplo, “%/credit-cards-accounts/%” significa que vale para os endpoints “/open-banking/credit-cards-accounts/v2/accounts” e “/open-banking/credit-cards-accounts/v2/accounts/{creditCardAccountId}/limits”.
    

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# **Dados Cadastrais e Transacionais**

### Cartão de Crédito

**Campo**

**Regra**

consentId

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/credit-cards-accounts/%
    
-   **E** método = GET
    

**ENTÃO**

-   Se o consentId for nulo, retorna Nulo
    
-   Se o consentId for vazio, retorna Vazio
    
-   Se o REGEX do consentId não for ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*''%/?#\]+, retorna Invalido
    

tokenId

**SE**

-   Role = CLIENT
    
-   **E** endpoint = %/credit-cards-accounts/%
    
-   **E** statusCode não é 4xx ou 5xx
    

**ENTÃO**

-   Se o tokenId for nulo, retorna Nulo
    
-   Se o tokenId for vazio, retorna Vazio
