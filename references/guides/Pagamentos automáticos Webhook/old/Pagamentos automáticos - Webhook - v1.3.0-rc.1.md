# Pagamentos automáticos - Webhook - v1.3.0-rc.1

## API - Pagamentos Automáticos

### Endpoints

-   /automatic-payments/{versionApi}/pix/recurring-payments/{recurringPaymentId}
    
-   /automatic-payments/{versionApi}/recurring-consents/{recurringConsentId}
    

Na **API de Pagamentos automáticos**, a instituição (**detentora** de contas e/ou transmissora de dados) envia uma notificação à **iniciadora** de pagamento e/ou receptora de dados informando que ocorreu uma **mudança no estado ou em campos** do recurso e ela deverá consultar o recurso para obter mais informações.

### Máquinas de estados  

**Arranjo Pix Automático** - POST /pix/recurring-payments

**Consentimento de longa duração** - POST /recurring-consents

### Obrigatoriedade

A deliberação sobre a obrigatoriedade de implementação do Webhook pelas detentoras se teve através de discursões realizadas no GT Especificação, pelo fato em que as iniciadoras precisam se comunicar com todas as detentoras do ecossistema para realizar a iniciação de pagamentos, enquanto a opcionalidade para iniciadora implementar o Webhook se deve pelo fato em querer melhorar a sua experiência na apresentação das informações ao seu cliente, desse modo os recursos existentes seriam o suficiente para a sua implementação.  

**Iniciadora - Opcional**

**Detentora - Obrigatório**

## Casos de Uso

Os casos de uso fornecem uma **visão clara** e **estruturada** de quando o **Webhook** será **acionado** e o **fluxo geral** de das **máquinas de estado**.

### Notificação sobre consentimento

POST /automatic-payments/{versionApi}/recurring-consents/{recurringConsentId}

Os **eventos** que **acionarão notificações** via Webhook na máquina de estados do **consentimento de longa duração** do pagamento serão os status **REJECTED, REVOKED** e **CONSUMED**.

![image-20231108-183025.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884791/download)

### Condicionalidades para disparo de eventos

-   **AUTHORISED:**​
    
    -   Caso o consentimento tenha atingido o status **AUTHORISED** após ter transitado pelo status **PARTIALLY\_ACCEPTED**, o detentor deve notificar o Iniciador via Webhook.​
        
    -   Caso o consentimento tenha transitado diretamente para **AUTHORISED**, é facultada ao detentor a notificação.
        

### Notificação sobre pagamento

POST /automatic-payments/{versionApi}/pix/recurring-payments/{recurringPaymentId}

Os **eventos** que **acionarão as notificações** via Webhook na máquina de estados do **pagamento**: Arranjo Pix da API de Iniciação de Pagamentos serão: **ACSC**, **PDNG, SCHD, RJCT** e **CANC**.

![image-20231107-205942.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884803/download)

### Cenários de notificações

Cenários que podem ocorrer como resultado da convivência entre as chamadas assíncronas do Webhook e as chamadas síncronas do `POST /pix/recurring-payments` ou `POST /recurring-consents`:

-   **Cenário 1:** Notificação de Webhook pode chegar antes da resposta do POST. Neste caso, a iniciadora seria notificada de uma alteração de estado de pagamento ou consentimento, cujo o id ela ainda não conhece;
    
-   **Cenário 2:** Não há qualquer ordem ou vínculo garantido entre notificações de Webhook de máquinas de estados diferentes, por exemplo, consentimento e pagamento. Neste caso, a iniciadora seria notificada de um estado final da máquina de consentimento após a notificação do primeiro estado da máquina de pagamento, por exemplo, CONSUMED da máquina de estados do consentimento depois do PDNG da máquina de estados do pagamento
    

As iniciadoras e/ou detentoras poderão criar mecanismos para tratar os cenários apresentados. Por exemplo, para o Cenário 1, a iniciadora pode optar por guardar a notificação por alguns segundos na espera da finalização do POST ou pode descartar a mensagem de imediato e utilizar o _polling_.

## Diagramas de Sequência

No diagrama de exemplo abaixo, é possível identificar como será o **comportamento da Iniciadora** de pagamentos no processo de **consulta de um pagamento**.

A **detentora** de contas **envia uma notificação** à instituição **iniciadora** de pagamento informando que ocorreu uma **mudança significativa** da máquina de estados da API e que a mesma deverá **consultar** o pagamento para obter mais informações.

### Consulta de Consentimento

![Exemplo de consulta de consentimento](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884836/download)

### Consulta de Pagamento

![Exemplo de consulta de pagamento](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884797/download)

## Conteúdo do Payload/ URL

O **payload** será composto pela informação do _**timestamp**_ do momento da **alteração da situação do consentimento de longa duração ou do pagamento**;

-   timestamp
    

### Payload

### URL

As **URLs** do ecossistema são formadas com a **configuração** abaixo:  
<host> / <string> / <api> / <versão> / <recurso>

-   **Detentoras** de contas e/ou Transmissora de dados: Precisam construir a **URI** de notificação da seguinte forma:
    

![Exemplo de URI do consentimento de longa duração](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884806/download)![Exemplo de URI do pagamento automático](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/1053884765/child/attachment/att1053884809/download)

-   Quando **habilitar** a **funcionalidade** de **Webhook** para a **API de Pagamentos**, a **iniciadora** de pagamentos deverá estar **apta a receber** notificações nos seguintes endereços:
    
    -   `https://itp.com/kong3/open-banking/webhook/{Versão do Webhook}/automatic-payments/{Versão da API}/recurring-consents/{recurringConsentId}`
        
    -   `https://itp.com/kong3/open-banking/webhook/{Versão do Webhook}/automatic-payments/{Versão da API}/pix/recurring-payments/{recurringPaymentId}`
        

## Header das Requests / Responses

A Fim de **permitir** o **monitoramento** e facilitar a **identificação** dos **tickets bilaterais**, foi necessário a **criação** de um **novo parâmetro** de cabeçalho de **requests e responses** na utilização do Webhook.

Parâmetro: **x-webhook-interaction-id**

**Detentora**: No header do request, deverá conter o parâmetro, contendo a seguinte descrição:

“Identificador único para cada tentativa de notificação realizada. O identificador deverá seguir o padrão UID RFC4122”

_**\*O Campo é obrigatório**_

**Iniciadora**: No header do response, deverá conter o parâmetro, contendo a seguinte descrição:

“Identificador único recebido da detentora de conta na notificação enviada pelo Webhook”

_**\*O Campo é obrigatório para a instituição que optar pela utilização da funcionalidade**_

O **Parâmetro** foi **incluso** nas **tabelas** abaixo:

-   [Cabeçalhos HTTP | Cabeçalho de requisição](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/17377351/Cabe+alhos+HTTP#Cabe%C3%A7alho-de-requisi%C3%A7%C3%A3o)
    
-   [Cabeçalhos HTTP | Cabeçalho de resposta](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/17377351/Cabe+alhos+HTTP#Cabe%C3%A7alho-de-resposta)
    

## Código de Resposta HTTP

Foi definido código de resposta HTTP específico para o Webhook, que pode ser consultado no link abaixo:

[Códigos de Resposta HTTP | Códigos de resposta HTTP](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/17377374/C+digos+de+Resposta+HTTP#C%C3%B3digos-de-resposta-HTTP)

## Segurança

Todos os **endpoints** do **Webhook** utilizam-se de **mTLS** para **autenticação**, não possuem _scopes_ e _permissions_ específicos de segurança. **Toda a segurança é feita via certificado(mTLS – ICP Brasil).**

**\*** _**Não será necessário a assinatura do webhook, pois não haverão dados sensíveis no conteúdo do payload.**_

## Orientação em caso de falha

-   Em caso de **falha** de **notificação**
    

A iniciadora de pagamentos, ao perceber que não está recebendo as notificações oriundas da detentora de contas, poderá utilizar os _endpoints_ de consulta para obter informações sobre o andamento de uma determinada transação do consentimento e/ou pagamento.

Endpoints de Consulta:

**Consulta de Consentimento**

**Consulta de Pagamento**

GET /recurring-consents/{recurringConsentId}

GET /pix/recurring-payments/{recurringPaymentId}

GET /pix/recurring-payments

## Requisitos Não Funcionais

-   Foram **definidos** os seguintes **requisitos não funcionais**, que podem ser **consultados no seguinte link:** Referência
    
    -   Frequência;
        
    -   SLA;
        
    -   Timeout;
        
    -   TPS;
        

### Orientações para as Iniciadoras e Detentoras

-   **Orientações** para as **Iniciadoras** de Pagamento:
    
    -   Não deverá ser feito nenhum processamento ou validação síncrona para resposta da notificação
        
    -   As regras de cálculo de SLA devem utilizar as especificações definidas no Portal do Open Finance para todas as APIs
        
-   **Orientações** para as **Detentoras** de Pagamento:
    
    -   A **detentora** de conta fará no **máximo 3 tentativas de notificação**:
        
    -   A **segunda** e a **terceira** tentativas **só ocorrerão em caso de falha**;
        
    -   A **primeira** tentativa de notificação do evento, pela detentora de conta, **deverá ocorrer** em até **1,5 segundo após o evento**;
        
    -   A **segunda** tentativa deverá ocorrer **10 segundos** **após a falha** da **primeira** tentativa;
        
    -   A **terceira** tentativa deverá ocorrer **60 segundos após a falha** da **segunda** tentativa;
        
-   A API de Webhook **não deverá sofrer redirecionamentos de sua URL cadastrada** (HTTP 3XX), caso isso ocorra, deverá ser **considerado como erro**.
