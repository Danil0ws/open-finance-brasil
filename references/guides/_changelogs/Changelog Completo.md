# Changelog Completo

## **Objetivo desta página**

Registrar as mudanças realizadas na documentação da PCM.

# **Primeiros passos**

**Área**

**Versão**

**Data**

**Mudança realizada**

**Release**

**Informa**

Índice das páginas

1.0.0

11/06/2026

-   Versão inicial
    

2026B

906 - 11/06/2026

Especificação Técnica

v.7

03/01/2023

-   Atualizadas as premissas técnicas
    

v.1

22/12/2022

-   Versão inicial
    

Manual de integração

v.12

16/03/2026

-   Inclusão do endpoint /token-fresh, que possibilita a geração de um novo token, ignorando o que está em cache.
    

2026A

859 - 11/03/2026

v.11

04/04/2024

-   Atualização de links da documentação da API
    
-   Inclusão do fluxo de autenticação
    
-   Alteração no exemplo de autenticação
    
-   Alteração no exemplo da interação com a API
    
-   Alteração no exemplo do cenário PAIRED\_INCONSISTENT
    

v.1

23/12/2022

-   Versão inicial
    

Lista de endpoints

1.0.6

26/08/2025

-   Remoção dos endpoints da v4 dePagamentos
    

2026C

940 - 26/08/2026

1.0.5

22/06/2026

-   Inclusão do endpoint /open-banking/accounts/v2/accounts/{accountId}/reserved-balances
    

1.0.4

21/05/2026

-   Inclusão do endpoint de Pagamentos _/open-banking/payments/v5/consents/{consentId}/pix/payments_, em substituição ao endpoint _/open-banking/payments/v4/pix/payments/consents/{consentId}_. Ambos os endpoints permanecerão ativos durante o período de convivência entre as versões 4 e 5 da API de Pagamentos.
    
-   Inclusão dos endpoints da v5 da API de Pagamentos  
    /open-banking/payments/v5/consents  
    /open-banking/payments/v5/consents/{consentId}  
    /open-banking/payments/v5/consents/{consentId}/pix/payments   
    /open-banking/payments/v5/pix/payments  
    /open-banking/payments/v5/pix/payments/{paymentId}
    

2026B

906 - 11/06/2026

1.0.3

16/03/2026

-   Inclusão do endpoint de Portabilidade de Crédito /open-banking/credit-portability/v1/credit-operations/{contractId}/portability-eligibility
    

2026A

859 - 11/03/2026

1.0.2

10/11/2025

-   Inclusão do endpoint /open-banking/enrollments/v2/recurring-consents/{recurringConsentId}/authorise
    

2025D

815 - 18/11/2025

1.0.1

12/09/2025

-   Retirada do endpoint /open-banking/credit-portability/v1/credit-operations/{contractId}/portability-eligibility de Portabilidade de Crédito, incluído erronamente.
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

# **Especificações por Domínio**

**Área**

**Versão**

**Data**

**Mudança realizada**

**Release**

**Informa**

Visão Geral dos Campos da PCM

1.0.0

11/06/2026

-   Versão inicial
    

2026B

906 - 11/06/2026

**Dados Abertos**

Campos  
Obrigatórios e  
Opcionais

1.0.2

25/06/2026

-   Alteração do tipo do campo processTimespan - de _integer <int16>_ para _number_
    

2026C

940 - 26/08/2026

1.0.1

11/06/2026

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Opendata API e quais campos são retornados no response
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    
-   Inclusão da coluna “Regras de Preenchimento”
    
-   processTimespan: correção do exemplo para refletir de forma correta o valor esperado
    
-   statusCode: inclusão de regra de preenchimento - _No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server)._
    
    _Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor._
    
    _Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231._
    
-   endpoint: inclusão de regra de preenchimento - _Identificação do Endpoint: Deve ser preenchido com o identificador padronizado do endpoint, conforme uma lista (ENUM) predefinida.Não usar o caminho real: É fundamental NÃO utilizar o caminho completo da requisição original, que inclui dados variáveis (ex: IDs)._  
    _Exemplo: Se a requisição foi para /open-banking/credit-cards-accounts/v1/accounts/123456789/transactions, o valor a ser enviado no endpoint deve ser /open-banking/credit-cards-accounts/v1/accounts/{creditCardAccountId}/transactions. O dado real 123456789 não deve ser enviado no campo endpoint_
    
-   processTimespan: alteração da definição - _Tempo em milissegundos inteiros decorrido desde o recebimento do request até o momento imediatamente anterior ao envio do primeiro byte da resposta._
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Obrigatoriedade  
de additionalInfo

1.0.1

11/06/2026

-   Remoção do campo tokenId, pois constava indevidamente na tabela, uma vez que o mesmo não faz parte do escopo de Dados Abertos
    
-   Remoção da coluna “Regras de Preenchimento”, que estava somente replicando a coluna “Descrição”
    
-   Atualização das versões de API
    
    -   Atendimento: v2
        
    -   Previdência: v2
        
    -   Seguros: v2
        
    -   Títulos de Capitalização: v2
        
    -   Remoção do grupo Produtos e Serviços, que foi desmembrado em grupos menores
        
-   Inclusão de novos grupos:
    
    -   Contas
        
    -   Cartão de Crédito
        
    -   Direitos Creditórios Descontados
        
    -   Empréstimos
        
    -   Financiamentos
        
    -   Adiantamento a Depositantes
        

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.1

11/06/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade de additionalInfo
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Descarte

1.0.1

11/06/2026

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

**Dados Cadastrais e Transacionais**

Campos  
Obrigatórios e  
Opcionais

1.03

17/11/2026

-   Inclusão de regra de preenchimento do campo processTimespan = _"_**_Client:_** _as instituições consumidoras das APIs devem registrar os tempos de resposta das APIs que consomem para envio à PCM. Nelas, a medição do tempo de resposta de cada requisição deve iniciar no momento antes da requisição ser feita e deve terminar após o último byte ser recebido, antes de qualquer processamento;_ **_Server:_** _A medição na instituição provedora da API deve iniciar quando a requisição é recebida pelo gateway e deve terminar após o último byte da resposta desta requisição ser enviado”_
    

2026D

1.0.2

25/08/2026

-   Alteração do tipo do campo processTimespan - de _integer <int16>_ para _number_
    

2026C

940 - 26/08/2026

1.0.1

11/06/2026

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Private API, quais campos são retornados no response e quais são adicionais ao método GET.
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    
-   clientSSIDd: correção nas roles obrigatórias, o correto é somente CLIENT
    
-   processTimespan: correção do exemplo para refletir de forma correta o valor esperado
    
-   statusCode: maior esclarecimento na regra de preenchimento - _No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server)._
    
    _Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor._
    
    _Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231._
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Obrigatoriedade  
de additionalInfo

1.0.9 (Consentimentos), 1.0.7 (Dados Cadastrais)

08/12/2026

-   Consentimentos:
    
    -   Campo journeyIsLinked - domínio true, false e exemplo false (antes TRUE, FALSE e FALSE)
        
    -   Campo journeyIsLinked - regra de preenchimento passa a citar "POST /consents" (Pagamentos Automáticos)
        
-   Dados Cadastrais:
    
    -   Campo consentId - Http code ajustado de "Todos" para "Todos exceto 4xx e 5xx"
        

2026D

1.0.7

17/11/2026

-   Inclusão de novos campos para a jornada CIBA em Consentimentos
    
    -   authorisationFlowIntent
        
    -   expirationDateTime
        
    -   rejectedBy
        
    -   rejectionReasonCode
        
-   Consentimentos - campo status - Retirada da obrigatoriedade do endpoint _/open-banking/payments/v5/consents/{consentId}/pix/payments_
    
-   Consentimentos - campo dropReason - ajuste na regra de preenchimento: _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_  
    **_NONE:_** _O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono)._  
    **_NO\_CREDENTIAL:_** _Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2._  
    **_CREDENTIAL\_UNAVAILABLE:_** _Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial._  
    **_NO\_AUTHORITY:_** _Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços._  
    **_NO\_AUTHORITY\_PERSON\_MISMATCH:_** _Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow._
    

2026D

1.0.6

25/08/2026

-   Todos os produtos - alteração na regra do tokenId - _obrigatório para todos os statusCode exceto 4xx e 5xx_
    
-   Recursos
    
    -   statusSummary - _obrigatório somente para statusCode 200_
        
-   Consentimentos
    
    -   dropReason - inclusão do enum _CREDENTIAL\_UNAVAILABLE_
        

2026C

940 - 26/08/2026940 - 26/08/2026

1.0.5

11/06/2026

-   Todos os produtos: inclusão da coluna “Tipo”
    
-   Consentimentos
    
    -   journeyIsLinked: ajustada a regra de preenchimento - _Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.isLinked”, retornado após a chamada inicial na API “POST /consent” (Pagamentos Automáticos) ou “POST /enrollments” (Jornada Sem Redirecionamento) em caso de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE._
        
    -   tokenId: inclusão dos endpoints _/open-banking/consents/v3/consents/{consentId}/extends_ e _/open-banking/consents/v3/consents/{consentId}/extensions_
        
-   Recursos
    
    -   statusSummary: ajuste na regra de preenchimento
        

2026B

906 - 11/06/2026

1.0.4

16/03/2026

-   Inclusão de endpoints em Consentimentos, campo tokenId
    
    -   /open-banking/consents/v_x_/consents/{consentId}/extends
        
    -   /open-banking/consents/v_x_/consents/{consentId}/extensions
        

1.0.3

10/12/2025

-   Ajuste no padrão do campo consentId
    

1.0.2

10/11/2025

-   Inclusão do additionalInfo tokenId
    
-   Inclusão do additionalInfo journeyIsLinked, referente à Jornada Otimizada
    

2025D

815 - 18/11/2025

1.0.1

01/10/2025

-   Melhoria na descrição do campo companyProfileInfo, contemplando os links para pesquisa de CNPJ
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.9 (Consentimentos)

31/12/2026

-   Consentimentos:
    
    -   Campo expirationDateTime - ausente ou nulo não gera crítica (consentimento com prazo indeterminado, conforme as Regras de Obrigatoriedade); vazio continua retornando crítica
        
    -   Campo journeyIsLinked - domínio true ou false (retirados TRUE e FALSE), como nas Regras de Obrigatoriedade
        
    -   Campo authorisationFlowIntent - correção de digitação
        

2026D

1.0.8 (Consentimentos)

08/12/2026

-   Consentimentos (/open-banking/consents/vx/consents): inclusão da validação dos campos da jornada CIBA
    
    -   authorisationFlowIntent - nulo, vazio ou diferente de HYBRID\_FLOW e CIBA
        
    -   expirationDateTime - nulo ou vazio, nos métodos POST e GET com statusCode diferente de 4xx e 5xx
        
    -   rejectedBy - nulo, vazio ou diferente de USER, ASPSP e TPP, quando role CLIENT e status = REJECTED
        
    -   rejectionReasonCode - nulo, vazio ou fora do domínio CONSENT\_EXPIRED, CUSTOMER\_MANUALLY\_REJECTED, CUSTOMER\_MANUALLY\_REVOKED, CONSENT\_MAX\_DATE\_REACHED, CONSENT\_TECHNICAL\_ISSUE, INTERNAL\_SECURITY\_REASON e CONSENT\_MISSING\_INFORMATION, quando role CLIENT, método GET e status = REJECTED
        

2026D

1.0.5

17/11/2026

-   Validação dos novos campos da jornada CIBA
    

2026D

1.0.4

25/08/2026

-   Todos os produtos - alteração na regra do tokenId - _obrigatório para todos os statusCode exceto 4xx e 5xx_
    
-   Recursos
    
    -   statusSummary - _obrigatório somente para statusCode 200_
        

2026C

940 - 26/08/2026

1.0.3

11/06/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade de additionalInfo
    

2026B

906 - 11/06/2026

1.0.2

16/.03/2026

-   Ajuste fino nas regras do consentId de Câmbio, Cartão de Crédito, Contas, Dados Cadastrais
    
    -   Remoção da validação de POST com status 4xx e 5xx
        
    -   Explicitação do GET como método validado
        
-   Retirada do endpoint %/payments/v_x_/consents, indevido no campo dropReason, pois é um endpoint de pagamentos
    

1.0.1

17/12/2025

-   Inclusão da validação do campo companyProfileInfo para Consentimentos, de acordo com a implementação realizada na release 2025C
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Descarte

1.0.1

11/06/2026

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

**Pagamentos**

Campos  
Obrigatórios e  
Opcionais

1.03

17/11/2026

-   Inclusão de regra de preenchimento do campo processTimespan = _"_**_Client:_** _as instituições consumidoras das APIs devem registrar os tempos de resposta das APIs que consomem para envio à PCM. Nelas, a medição do tempo de resposta de cada requisição deve iniciar no momento antes da requisição ser feita e deve terminar após o último byte ser recebido, antes de qualquer processamento;_ **_Server:_** _A medição na instituição provedora da API deve iniciar quando a requisição é recebida pelo gateway e deve terminar após o último byte da resposta desta requisição ser enviado”_
    

2026D

1.02

25/08/2026

-   Alteração do tipo do campo processTimespan - de _integer <int16>_ para _number_
    

2026C

940 - 26/08/2026

1.01

11/06/2026

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Private API, quais campos são retornados no response e quais são adicionais ao método GET.
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    
-   clientSSIDd: correção nas roles obrigatórias, o correto é somente CLIENT
    
-   processTimespan: correção do exemplo para refletir de forma correta o valor esperado
    
-   statusCode: maior esclarecimento na regra de preenchimento
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Obrigatoriedade  
de additionalInfo

1.1.3 (Iniciação e Pagamentos Automáticos), 1.1.2 (Sem Redirecionamento)

08/12/2026

-   Todos os produtos:
    
    -   Campo errorCodes - obrigatório somente para statusCode 422 (retirada a obrigatoriedade para os demais 4xx e 5xx)
        
    -   Campo errorCodes - definição sem o trecho "(série 4xx ou 5xx)"
        
    -   Campo errorCodes - regra de preenchimento: _Caso o HTTP Code seja 422, esse campo deve ser preenchido com a string obtida em ".errors\[\].code". Caso a informação esteja em formato de lista, enviar apenas o primeiro item da lista._
        
    -   Campo errorCodes - domínios do statusCode 422 apresentados como texto, sem notação de lista (por exemplo, DATA\_PAGAMENTO\_INVALIDA)
        
-   Iniciação de Pagamentos:
    
    -   Campo errorCodes - exemplo NAO\_INFORMADO
        
    -   Campo localInstrument - domínio DICT, INIC, MANU, QRDN, QRES, APDN, APES (retirado AUTO)
        
    -   Campo status - retirado o valor REVOKED do domínio de consentimentos
        
-   Jornada Sem Redirecionamento:
    
    -   Campo errorCodes - retirado o bloco 422ResponseError Create Consent (COMBINACAO\_PERMISSOES\_INCORRETA, DATA\_EXPIRACAO\_INVALIDA, DEPENDE\_MULTIPLA\_ALCADA, ERRO\_NAO\_MAPEADO, ESTADO\_CONSENTIMENTO\_INVALIDO, INFORMACOES\_PJ\_NAO\_INFORMADAS, PERMISSAO\_PF\_PJ\_EM\_CONJUNTO, PERMISSOES\_PJ\_INCORRETAS, SEM\_PERMISSOES\_FUNCIONAIS\_RESTANTES)
        
-   Pagamentos Automáticos:
    
    -   Campo localInstrument - domínio DICT, INIC, MANU, AUTO (retirados QRDN, QRES, APDN e APES)
        

2026D

1.1.1

17/11/2026

Todos os produtos:

-   Campo dropReason - ajuste na regra de preenchimento: _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_  
    **_NONE:_** _O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono)._  
    **_NO\_CREDENTIAL:_** _Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2._  
    **_CREDENTIAL\_UNAVAILABLE:_** _Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial._  
    **_NO\_AUTHORITY:_** _Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços._  
    **_NO\_AUTHORITY\_PERSON\_MISMATCH:_** _Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow._
    
-   Campo errorCodes - regra de preenchimento: _Caso o HTTP Code seja 4XX ou 5XX, esse campo deve ser preenchido com a string obtida em ".errors\[\].code". Caso a informação esteja em formato de lista, enviar apenas o primeiro item da lista._
    
-   Campo errorCodes - retirada a obrigatoriedade para statusCode 408 (4xx ou 5xx, exceto 422 e 408)
    
-   Campo localInstrument - retirada a obrigatoriedade para GET
    
-   Campos journeyIsLinked, isRetryAccepted e nfcPayment - alterado o domínio para true ou false
    
-   paymentSchedule: ajuste na regra de preenchimento - Deve ser enviado obrigatoriamente nas requisições POST de consentimento (/consents) para os tipos de pagamento (paymentType) SCHEDULED e RECURRENT. Deve ser preenchido com o conteúdo integral de data.payment.schedule da requisição, enviado como string. Mutuamente excludente com o campo paymentDate
    
-   Pagamentos Automáticos originalRecurringPaymentId: complemento da regra de preenchimento - No endpoint /open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry (método POST), o campo é obrigatório
    
-   Pagamentos Automáticos originalRecurringPaymentId: ajuste no Http code - Todos (POST /recurring-payments, PATCH) e Todos menos 4xx e 5xx (POST /retry, GET); a regra "Deve ser preenchido quando paymentType for AUTOMATIC" passa a excluir o endpoint /retry
    
-   recurringConsentId: complemento da regra de preenchimento - No endpoint /open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry, que não retorna esse campo, preencher com o recurringConsentId do consentimento associado ao pagamento original (originalRecurringPaymentId)
    

2026D

1.1.0

25/08/2026

-   Todos os produtos
    
    -   Alteração na regra do tokenId - _obrigatório para todos os statusCode exceto 4xx e 5xx_
        
    -   dropReason - inclusão do enum _CREDENTIAL\_UNAVAILABLE_
        
-   Iniciação de pagamentos
    
    -   Remoção dos endpoints da v4
        
    -   paymentType - regra de preenchimento - caminho do purpose = _/data/payment/purpose_
        
    -   Inclusão da obrigatoriedade de envio dos campos cancellationReason e cancelledFrom
        
-   Jornada Sem Redirecionamento
    
    -   authenticatorAttachment - ajuste da regra de preenchimento - _Deve ser preenchido com a mesma string definida em ".data.authenticatorAttachment". Não havendo string, deve ser explicitamente enviada esse additionalInfo como sendo uma string vazia.​_  
        _Caso seja enviado um valor neste campo, o mesmo será validado contra o domínio dele_.
        
-   Pagamentos Automáticos
    
    -   errorCodes - obrigatório também para o endpoint /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry
        
    -   Alteração na regra de obrigatoriedade do campo recurringConsentId
        
        -   Endpoint /open-banking/automatic-payments/v2/recurring-consents - obrigatório para POST e statusCode exceto 4xx e 5xx
            
        -   Endpoint /open-banking/automatic-payments/v2/recurring-consents/{recurringConsentId} - obrigatório para GET ou PATCH para qualquer statusCode
            
        -   Endpoints /open-banking/automatic-payments/v2/pix/recurring-payments, /open-banking/automatic-payments/v2/pix/recurring-payments/{recurringPaymentId} e  
            /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry - obrigatório para POST, GET ou PATCH para qualquer statusCode
            

2026C

940 - 26/08/2026

1.0.9

11/06/2026

-   Todos os produtos: inclusão da coluna “Tipo”
    
-   Iniciação de Pagamentos
    
    -   paymentList: inclusão de regra de preenchimento para dar maior clareza da regra do campo - _envio para paymentType IMMEDIATE, RECURRENT e SCHEDULED, mesmo possuindo apenas um paymentId na lista._
        
    -   paymentType: inclusão de regra de preenchimento específica para a v5 de pagamentos
        
    -   rejectionReasonCode: complemento da regra de preenchimento - _Obrigatório somente quando o status for RJCT ou REJECTED_
        
    -   rejectionReasonDetail: complemento da regra de preenchimento - _Obrigatório somente quando o status for RJCT ou REJECTED_
        
-   Jornada Sem Redirecionamento
    
    -   Remoção da versão v1 da API nos endpoints válidos
        
    -   authenticatorAttachment: incluído o domínio do campo - _platform, cross-platform_
        
    -   platform: incluído o domínio do campo - _ANDROID, BROWSER, CROSS\_PLATFORM, IOS_
        
    -   revocationReasonCode: incluída a regra de preenchimento - _Deve ser preenchido com a mesma string obtida no ".data.cancellation.reason.revocationReason". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Dever ser enviado quando o status for REVOKED_
        
    -   tokenId: inclusão do endpoint _/open-banking/enrollments/v2/recurring-consents/{recurringConsentId}/authorise_
        
    -   journeyIsLinked: alteração da regra de preenchimento - _Deve ser preenchido com a string obtida no campo journey.isLinked, após a chamada inicial na API “POST /consents” se o parâmetro isLinked estiver preenchido na requisição no contexto de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE._
        
    -   journeyLinkId: complemento da regra de preenchimento - _Deve ser enviado se journeyIsLinked for TRUE_
        
-   Pagamentos Automáticos
    
    -   authorisationFlow: ajuste na descrição do campo - _Identifica o fluxo de autorização em que um pagamento ou operação foi solicitado. Descreve como o autenticador (por exemplo, um dispositivo FIDO) está anexado ao cliente que realiza a autenticação (ex: platform para autenticadores integrados como Face ID ou cross-platform para chaves de segurança USB)._
        
    -   errorCodes: correção do campo, estava duplicado. Foi dividido em regras para statusCode 422 e statusCode 4xx / 5xx exceto 422, a exemplo de Iniciação de Pagamentos
        
    -   interval: incluído domínio do campo - _SEMANAL, MENSAL, TRIMESTRAL, SEMESTRAL, ANUAL_
        
    -   isRetryAccepted: incluído domínio do campo - _TRUE, FALSE_
        
    -   originalRecurringPaymentId: inclusão do endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry, complemento da regra de preenchimento: _Para os endpoints /open-banking/automatic-payments/vx/pix/recurring-payments e /open-banking/automatic-payments/vx/pix/recurring-payments/{recurringPaymentId}, métodos GET e PATCH, a informação só deve ser enviada se retornado no response da API._
        
    -   paymentReference: complementada a regra de preenchimento - _Campo de preenchimento obrigatório caso seja um pagamento de Pix automático e deve ser enviado para critérios de coleta de métricas do ecossistema. Caso essa regra não seja respeitada, a instituição detentora da conta deve retornar um erro HTTP 422 com o código DETALHE\_PAGAMENTO\_INVALIDO._
        
    -   paymentType: complemento da regra de preenchimento - **WITHDRAW:** PIX Saque e **CHANGE:** PIX Troco
        
    -   recurringConsentId: ajustada a descrição, incluída a regra de preenchimento e o endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry
        
    -   recurringPaymentDate: complementada a descrição - _Data em que o pagamento será realizado no formato timezone UTC-3 (UTC time format)_
        
    -   recurringPaymentId: ajustadas a descrição e a regra de preenchimento, incluído padrão do campo e o endpoint endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry
        
    -   referenceStartDate: ajustada a descrição - _Data prevista para o início do ciclo de cobrança dos pagamentos associados à recorrência. Trata-se de uma string com data conforme especificação RFC-3339, seguindo o horário de Brasília (UTC-3). O pagamento inicial avulso, declarado no objeto firstPayment do consentimento, não está sujeito a essa data_
        
    -   rejectedBy: incluída a regra de preenchimento - _Deve ser preenchido com a mesma string obtida no ".data.rejection.rejectedBy". Obrigatório somente quando o status for RJCT ou REJECTED_
        
    -   rejectedFrom: incluída a regra de preenchimento - _Deve ser preenchido com a mesma string obtida no ".data.rejection.rejectedFrom". Obrigatório somente quando o status for RJCT ou REJECTED_
        
    -   rejectionReasonCode: complementada a regra de preenchimento - _Obrigatório somente quando o status for RJCT ou REJECTED_
        
    -   rejectionReasonDetail: incluída a regra de preenchimento - _Deve ser preenchido com a mesma string obtida no ".data.rejectionReason.detail". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Obrigatório somente quando o status for RJCT ou REJECTED_
        
    -   revocationReasonCode: incluída a regra de preenchimento - _Deve ser preenchido com a string obtida no campo ".data.revocation.reason.code". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Obrigatório somente quando o status for REVOKED_
        
    -   revocationReasonDetail: incluída a regra de preenchimento - _Deve ser preenchido com a string obtida no campo ".data.revocation.reason.detail". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Obrigatório somente quando o status for REVOKED_
        
    -   status: inclusão do endpoint _/open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry_
        
    -   tokenId: inclusão do endpoint _/open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry_
        

2026B

906 - 11/06/2026

1.0.8

21/06/2026

-   Inclusão dos endpoints  
    /open-banking/payments/v5/consents  
    /open-banking/payments/v5/consents/{consentId}  
    /open-banking/payments/v5/consents/{consentId}/pix/payments   
    /open-banking/payments/v5/pix/payments  
    /open-banking/payments/v5/pix/payments/{paymentId}
    

1.0.7

16/03/2026

-   Inclusão de endpoints em Jornada Sem Redirecionamento, campo tokenId
    
    -   /open-banking/enrollments/v_x_/recurring-consents/{recurringConsentId}/authorise
        
    -   /open-banking/automatic-payments/v_x_/pix/recurring-payments/{originalRecurringPaymentId}/retry
        
-   Unificação das tabelas de Pagamentos Automáticos e PIX Automático com a desativação da v1 de Pagamentos
    
-   Em Regras de Obrigatoriedade de addtionalInfo de Pagamentos Automáticos, substituição do consentId por recurringConsentId
    

1.0.6

23/01/2026

-   Ajuste na regra de preenchimento do campo errorCodes, dando clareza à regra vigente de envio de apenas um registro, e não de uma lista.
    
-   Ajuste na obrigatoriedade de envio dos campos journeyIsLinked e journeyLinkId para PIX Automáticos - retirada da restrição de 4xx e 5xx
    

1.0.5

01/12/2025

-   Inclusão do endpoint /open-banking/enrollments/v_x_/recurring-consents/{recurringConsentId}/authorise, na Jornada Sem Redirecionamento, para os additionalInfo enrollmentId, recurringConsentId e errorCodes.
    

2025D

815 - 18/11/2025

1.0.4

10/11/2025

-   Inclusão do additionalInfo recurringConsentId para o endpoint /open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-sign-options, mutuamente excludente com o additionalInfo consentId
    
-   Inclusão das regras de validação dos additionalInfo consentId e recurringConsentId para Jornada sem Redirecionamento
    
-   Inclusão do domínio AUTO no additionalInfo localInstrument para Iniciação de Pagamentos e PIX Automático
    
-   Retirado do domínio do additionalInfo errorCodes de Pagamentos Automáticos: DETALHE\_TENTATIVA\_INVALIDA e LIMITE\_TENTATIVAS\_EXCEDIDO
    
-   Incluído no domínio do additionalInfo rejectionReasonCode de Pagamentos Automáticos: FLUXO\_NAO\_SUPORTADO\_PRODUTO
    
-   Inclusão do additionalInfo authorisationFlowIntent para Iniciação de Pagamentos e Pagamentos Automáticos
    
-   Inclusão do additionalInfo tokenId para todas as jornadas
    
-   Inclusão dos additionalInfo journeyIsLinked e journeyLinkId em Jornada Sem Redirecionamento e PIX Automático, referentes à Jornada Otimizada
    

2025D

815 - 18/11/2025

1.0.3

01/10/2025

-   Melhoria na descrição do campo companyProfileInfo, contemplando os links para pesquisa de CNPJ
    
-   Inclusão do domínio do campo status para Pagamento Sem Redirecionamento
    

1.0.2

24/09/2025

-   Alteração na regra de preenchimento do campo authorisationFlow em Iniciação de Pagamentos e PIX Automático, de acordo com o contrato da API
    
-   Inclusão de domínio do campo authorisationFlow em Iniciação de Pagamentos e PIX Automático, de acordo com o contrato da API
    

1.0.1

12/09/2025

-   Retirada dos campos riskSignalsEnumList e rislSignalsQuantity, incluídos erroneamente na documentação
    
-   Ajustes na documentação:
    
    -   authorisationFlow: inclusão do endpoint /open-banking/payments/v_x_/pix/payments/{paymentId}​ e métodos GET/PATCH
        
    -   consentId: correção do padrão, exemplo e statusCodes
        
    -   errorCodes: ajuste no domínio para erros 422 demais erros
        
    -   paymentSchedule: correção na regra de preenchimento - deve ser mutualmente excludente com paymentDate
        
    -   paymentList: identificação dos itens que fazem parte da lista com o identificador paymentList\[\].
        
    -   paymentType: adequação da regra de preenchimento
        
    -   nfcPayment: ajuste na regra de preenchimento
        
    -   status: ajuste na descrição do campo para Pagamentos Sem Redirecionamento
        

1.0.0

22/08/2025

-   Versão inicial
    

Regras de  
Validação

1.1.1 (Iniciação), 1.0.10 (Sem Redirecionamento), 1.1.2 (Pagamentos Automáticos)

31/12/2026

-   Todos os produtos:
    
    -   Campo companyProfileInfo - texto do retorno corrigido para "Incompleto - sem Porte da Empresa"
        
-   Jornada Sem Redirecionamento:
    
    -   Campos journeyIsLinked e nfcPayment - domínio true ou false (retirados TRUE e FALSE), como nas Regras de Obrigatoriedade
        
    -   Campo journeyLinkId - condição journeyIsLinked = true (antes: true ou TRUE); quando preenchido, validado contra o padrão ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$
        
    -   Campo enrollmentId - quando preenchido, validado contra o padrão ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$; statusCode = 2xx (antes: 2x)
        
    -   Campo revocationReasonCode - condição reescrita como "método = PATCH, com qualquer statusCode OU método = GET e statusCode = 200" (sem mudança de regra)
        
    -   Campos rp e recurringConsentId - correções de digitação
        
-   Pagamentos Automáticos:
    
    -   Campo errorCodes - validação somente no método POST, como nas Regras de Obrigatoriedade
        
    -   Campos journeyIsLinked e isRetryAccepted - domínio true ou false (retirados TRUE e FALSE), como nas Regras de Obrigatoriedade
        
    -   Campo journeyLinkId - condição journeyIsLinked = true (antes: true ou TRUE); quando preenchido, validado contra o padrão ^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$
        
    -   Campo originalRecurringPaymentId - quando preenchido, validado contra o padrão ^\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,99}$
        
    -   Campos paymentReference e personType - correções de redação
        

2026D

1.1.0 (Iniciação), 1.0.9 (Sem Redirecionamento), 1.1.1 (Pagamentos Automáticos)

08/12/2026

-   Todos os produtos:
    
    -   Campo errorCodes - validação somente para statusCode = 422 (antes: 4xx ou 5xx, exceto 408), com os domínios apresentados como texto, sem notação de lista
        
-   Iniciação de Pagamentos:
    
    -   Campo localInstrument - DICT, INIC, MANU, QRDN, QRES, APDN ou APES (retirado AUTO)
        
    -   Campo status - retirado o valor REVOKED
        
-   Jornada Sem Redirecionamento:
    
    -   Campo errorCodes - na validação de %/enrollments/vx/consents%, retirados os códigos COMBINACAO\_PERMISSOES\_INCORRETA, DATA\_EXPIRACAO\_INVALIDA, DEPENDE\_MULTIPLA\_ALCADA, ERRO\_NAO\_MAPEADO, ESTADO\_CONSENTIMENTO\_INVALIDO, INFORMACOES\_PJ\_NAO\_INFORMADAS, PERMISSAO\_PF\_PJ\_EM\_CONJUNTO, PERMISSOES\_PJ\_INCORRETAS, SEM\_PERMISSOES\_FUNCIONAIS\_RESTANTES
        
-   Pagamentos Automáticos:
    
    -   Campo localInstrument - DICT, INIC, MANU ou AUTO (retirados QRDN, QRES, APDN e APES)
        

2026D

1.0.8

17/11/2026

Todos os produtos

-   errorCodes - retirada da validação para statusCode 408 (4xx ou 5xx, exceto 408)
    
-   Iniciação de Pagamentos errorCodes - endpoints sem curinga final (%/payments/vx/consents, %/payments/vx/consents/{consentId}, %/payments/vx/pix/payments, %/payments/vx/pix/payments/{paymentId} e %/payments/vx/consents/{consentId}/pix/payments); o endpoint /consents/{consentId}/pix/payments passa a ser validado com a lista de códigos de PIX Payments
    
-   paymentSchedule - validação restrita a nulo, vazio e preenchimento simultâneo com paymentDate; retirada a validação do conteúdo do agendamento (tipos single, daily, weekly, monthly e custom) consentId - endpoint do segundo ramo unificado em %/payments/vx/consents/{consentId}/pix/payments status - retirados do domínio os valores AWAITING\_RISK\_SIGNALS, AWAITING\_ACCOUNT\_HOLDER\_VALIDATION e AWAITING\_ENROLLMENT
    
-   Pagamentos Automáticos errorCodes - correção dos endpoints para %/automatic-payments/vx/pix/recurring-payments% e %/automatic-payments/vx/recurring-consents%
    
-   rejectionReasonCode - inclusão no domínio de CONTA\_NAO\_PERMITE\_PAGAMENTO, CONTAS\_ORIGEM\_DESTINO\_IGUAIS, FALHA\_INFRAESTRUTURA, FLUXO\_NAO\_SUPORTADO\_PRODUTO, REJEITADO\_USUARIO e TEMPO\_EXPIRADO\_AUTORIZACAO
    
-   originalRecurringPaymentId - validação de nulo apenas no endpoint /pix/recurring-payments/{originalRecurringPaymentId}/retry; validação de vazio mantida em todos os endpoints. No /retry, a validação passa a valer para o método POST exceto 4xx e 5xx, sem a condição paymentType = AUTOMATIC (mantida nos endpoints /pix/recurring-payments e /pix/recurring-payments/{recurringPaymentId}).
    
-   revocationReasonDetail - correção do endpoint para %/automatic-payments/vx/pix/recurring-payments%
    
-   status e tokenId - inclusão do endpoint /pix/recurring-payments/{originalRecurringPaymentId}/retry na validação
    

2026D

1.0.7

25/08/2026

-   Todos os produtos - alteração na regra do tokenId - _obrigatório para todos os statusCode exceto 4xx e 5xx_
    
-   Iniciação de Pagamentos:
    
    -   Inclusão da obrigatoriedade de envio dos campos cancellationReason e cancelledFrom
        
-   Pagamentos Automáticos
    
    -   errorCodes - obrigatório também para o endpoint /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry
        

2026C

940 - 26/08/2026

1.0.6

11/06/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade de additionalInfo
    

2026B

906 - 11/06/2026

1.0.5

20/02/2026

-   Inclusão das regras de validação de Estados de Pagamento
    

1.0.4

09/02/2026

-   Inclusão de campos: paymentSchedule e localInstrument
    
-   Ajustes diversos nas validações
    

1.0.3

15/10/2025

-   Inclusão da validação do campo companyProfileInfo para Iniciação de Pagamentos, Jornada Sem Redirecionamento e Pagamentos Automáticos, de acordo com a implementação realizada na release 2025C
    
-   Inclusão da validação do campo nfcPayment para Jornada Sem Redirecionamento, de acordo com implementação realizada na release 2025B
    

1.0.2

09/10/2025

-   Ajuste das regras de validação para refletir alterações feitas nas obrigatoriedades de campos da PCM
    

1.0.1

15/09/2025

-   Retirada da regra de validação do additionalInfo authenticatorAttachment devido ao campo não ser obrigatório
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Descarte

1.0.3

17/11/2026

-   Remoção da seção da API de Estados de Pagamento, que passou a ter página própria (Regras de Descarte - EP)
    

2026D

1.0.2

11/06/2026

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.1

20/02/2026

-   Inclusão das regras de descarte de Estados de Pagamento
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Jornada Otimizada

1.0.1

11/06/2026

-   journeyIsLinked: alteração da regra de preenchimento - _Deve ser preenchido com a string obtida no campo journey.isLinked, após a chamada inicial na API “POST /consents” se o parâmetro isLinked estiver preenchido na requisição no contexto de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE._
    
-   journeyLinkId: complemento da regra de preenchimento - _Deve ser enviado se journeyIsLinked for TRUE_
    

2026B

906 - 11/06/2026

1.0.0

18/11/2025

-   Versão inicial
    

**Portabilidade de crédito**

Funcionalidade  
e Campos

1.0.1

13/10/2025

-   Alteração do status ACCEPTED\_SETTLEMENT\_IN\_PROCESS para ACCEPTED\_SETTLEMENT\_IN\_PROGRESS
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Campos  
Obrigatórios e  
Opcionais

1.0.9

17/11/2026

-   Inclusão da regra de preenchimento do campo processTimespan = _"_**_Client:_** _as instituições consumidoras das APIs devem registrar os tempos de resposta das APIs que consomem para envio à PCM. Nelas, a medição do tempo de resposta de cada requisição deve iniciar no momento antes da requisição ser feita e deve terminar após o último byte ser recebido, antes de qualquer processamento;_ **_Server:_** _A medição na instituição provedora da API deve iniciar quando a requisição é recebida pelo gateway e deve terminar após o último byte da resposta desta requisição ser enviado”_
    

2026D

1.0.8

25/08/2026

-   rejectionReason - lista simples de valores possíveis, sem validação de status e rejectedBy
    
-   rejectedBy e rejectionReason - regra de preenchimento - obrigatório o envio para status REJECTED ou CANCELLED, retirado PAYMENT\_ISSUE
    

2026C

940 - 26/08/2026

1.0.7

11/06/2026

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Credit Portability API, quais campos são retornados no response e quais são adicionais ao método GET.
    
-   processTimespan: correção do exemplo para refletir de forma correta o valor esperado
    
-   statusCode: maior esclarecimento na regra de preenchimento
    

2026B

906 - 11/06/2026

1.0.6

16/03/2026

-   Inclusão do endpoint /open-banking/credit-portability/v1/credit-operations/{contractId}/portability-eligibility
    

1.0.5

02/01/2026

-   Ajuste na visualização dos campos, separando os campos de acordo com a obrigatoriedade de envio no POST e recuperação através de GET na PCM, com o intuito de diferenciar os métodos e endopints exigidos pelas APIs de produtos contra a forma de envio e obtenção dos campos na PCM.
    

1.0.4

10/12/2025

-   Ajuste no padrão do campo consentId
    

1.0.3

10/11/2025

-   Inclusão dos campos creationDateTime e consentId
    
-   Exclusão dos campos role, contractId, originalContractTerm e propositionTerm
    
-   Inclusão das informações referentes à obrigatoriedade considerando Http code e endpoint
    
-   Complementadas as regras de preenchimento dos campos cresitPortabilityStatus, rejectedBy e rejectionReason para dar mais clareza
    

2025D

815 - 18/11/2025

1.0.2

13/10/2025

-   Alteração do domínio do campo creditPortabilityStatus - de ACCEPTED\_SETTLEMENT\_IN\_PROCESS para ACCEPTED\_SETTLEMENT\_IN\_PROGRESS
    

1.0.1

26/09/2025

-   Exclusão do campo Id do Reporte da API Client
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.4

25/08/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade dos campos
    

2026C

940 - 26/08/2026

1.0.3

11/06/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade dos campos
    

2026B

906 - 11/06/2026

1.0.2

16/03/2026

-   Inclusão do endpoint /open-banking/credit-portability/v1/credit-operations/{contractId}/portability-eligibility
    

1.0.1

09/02/2026

-   Inclusão da regra de validação do campo consentId
    
-   Inclusão da regra de validação do campo errorCode
    
-   Ajustes diversos nas validações
    

1.0.0

03/12/2025

-   Versão inicial
    

2025D

815 - 18/11/2025

Regras de  
Descarte

1.0.3

17/11/2026

-   Padronização do formato das regras de descarte: grupos “Informação não enviada” e “Conteúdo inválido”
    

2026D

1.0.2

11/06/2026

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.1

10/12/2025

-   Inclusão das regras de descarte da API de Estados de Pagamento
    

1.0.0

10/11/2025

-   Versão inicial
    

2025D

815 - 18/11/2025

**Hybridflow**

Campos  
Obrigatórios e  
Opcionais

1.0.1

11/06/2026

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Hybrid Flow API e quais campos são retornados no response
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.2

03/11/2026

-   Inclusão da regra de validação dos campos uriAuthorisationEndpoint e uri\_callback, que não estavam sendo validadas
    

2026D

1.0.1

11/06/2026

-   Ajustes realizados para refletir as regras de obrigatoriedade dos campos
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Descarte

1.0.1

11/06/2026

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Diagramas de Fluxo

Diagrama de  
Envio de  
Reportes

v.3

03/09/2025

-   Atualização do diagrama
    

v.1

26/08/2025

-   Versão inicial
    

Diagrama de  
Sequência

v.1

26/08/2025

-   Versão inicial
    

**Segurança**

Campos  
Obrigatórios e  
Opcionais

1.0.2

17/11/2026

-   Inclusão da regra de preenchimento do campo processTimespan = _"_**_Client:_** _as instituições consumidoras das APIs devem registrar os tempos de resposta das APIs que consomem para envio à PCM. Nelas, a medição do tempo de resposta de cada requisição deve iniciar no momento antes da requisição ser feita e deve terminar após o último byte ser recebido, antes de qualquer processamento;_ **_Server:_** _A medição na instituição provedora da API deve iniciar quando a requisição é recebida pelo gateway e deve terminar após o último byte da resposta desta requisição ser enviado”_
    

2026D

1.0.1

25/08/2026

-   Alteração do tipo do campo processTimespan - de _integer <int16>_ para _number_
    

2026C

940 - 26/08/2026

1.0.0

11/06/2025

-   Versão inicial
    

2026B

906 - 11/06/2026

Regras de  
Obrigatoriedade  
de additionalInfo

1.0.3

25/08/2026

-   tokenId - remoção dos endpoints /register e /register{clientId} (não têm obrigatoriedade de envio)
    

2026C

1.0.2

11/06/2025

-   consentId: complemento da regra de preenchimento - _Deve ser preenchido com a mesma string obtida no campo .data.consentId retornado após a chamada inicial na API "POST /consent”. \*Ao reportar o uso de um endpoint /token, o identificador único de consentimento só será reportado nos casos em que "grant\_type" é do tipo "authorization\_code" ou do tipo "refresh\_token"_
    
-   grantType: complemento da regra de preenchimento - _Deve ser preenchido com a mesma string enviada no campo ".grant\_type "​_  
    **_AUTHORIZATION\_CODE:_** _Utilizado na autorização de acesso a um recurso por meio de login de usuário_  
    **_REFRESH\_TOKEN:_** _Utilizado para obter um novo token de acesso quando o token anterior expira_  
    **_CLIENT\_CREDENTIALS:_** _Utilizado na autorização de acesso entre aplicações onde não há a figura do usuário_
    
-   webhookEnable: correção na regra de preenchimento; não deve ser enviado um valor booleano TRUE ou FALSE, mas sim uma string contendo ou TRUE ou FALSE.
    

2026B

906 - 11/06/2026

1.0.1

10/12/2025

-   Ajuste no padrão do campo consentId
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.3

25/08/2026

-   tokenId - remoção dos endpoints /register e /register{clientId}
    

2026C

1.0.2

11/06/2025

-   Ajustes realizados para refletir as regras de obrigatoriedade de additionalInfo
    

2026B

906 - 11/06/2026

1.0.1

05/03/2026

-   Ajuste na regra de validação do campo grantType
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Descarte

1.0.1

11/06/2025

-   Atualizado com os motivos de descarte dos últimos 6 meses
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

**Consentimentos**

Estoque de  
Consentimentos  
Ativos

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Campos  
Obrigatórios e  
Opcionais

1.0.2

25/08/2026

-   Ajuste na descrição do campo date
    

2026C

940 - 26/08/2026

1.0.1

11/06/2025

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Consents API e quais campos são retornados no response
    

2026B

906 - 11/06/2026

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.1

09/02/2026

-   Inclusão da regra de validação de envio diário do estoque de consentimento
    
-   Inclusão da regra de validação dos campos clientOrgId e serverOrgId
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

**Estados de Pagamento**

Campos  
Obrigatórios e  
Opcionais

1.0.4

25/08/2026

-   Inclusão de enum em paymentType - WITHDRAW, CHANGE
    

2026C

1.0.3

11/06/2026

-   Correção da descrição do campo paymentList, dando maior clareza quanto ao seu escopo
    
-   Complemento da descrição do campo eventDateTime, incluindo o escopo de agendamento aos demais estados
    
-   Complemento da regra de validação da quantidade de paymentIds distintos para um mesmo consentId, passando a validar também a data do último pagamento
    

2026B

906 - 11/06/2026

1.0.2

10/12/2025

-   Ajuste no padrão do campo paymentId
    

1.0.1

03/10/2025

-   Correção do role responsável pelo envio - de CLIENT para SERVER
    
-   Inclusão do domínio “SCHEDULED” em paymentType
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Regras de  
Validação

1.0.1

25/08/2026

-   Inclusão de enum em paymentType - WITHDRAW, CHANGE
    

2026C

940 - 26/08/2026

1.0.0

20/02/2026

-   Versão inicial
    

Regras de  
Validação -  
Comportamento  
Estados de  
Pagamento

1.0.2

25/08/2026

-   Refinamento da regra de validação “Ausência de status SCHD em Estados de Pagamento” - _Para pagamentos do tipo SCHEDULED ou RECURRENT, caso o pagamento não tenha sido rejeitado ou cancelado, deve haver obrigatoriamente um Estado de Pagamento SCHD_
    

2026C

940 - 26/08/2026

1.0.1

11/06/2026

-   Revisão e ajustes nas regras e critérios de validação
    

2026B

906 - 11/06/2026

1.0.0

20/04/2026

-   Versão inicial
    

Regras de  
Descarte

1.0.0

17/11/2026

-   Versão inicial
    

2026D

**CIBA**

Campos  
Obrigatórios e  
Opcionais

1.0.2

22/12/2026

-   Campos os, osVersion e platform - deixam de ser obrigatórios; quando informados, os e platform devem seguir o domínio do campo
    
-   Campo notificationTimeStamp - regra de obrigatoriedade: informar o momento em que a transmissora disparou a notificação, mesmo que a entrega falhe ou que a aprovação seja concluída pela Central Open Finance. Sem notificação disparada, informar no reporte de /server/approval o mesmo valor do campo timestamp e não enviar reporte em /server/notification para o authReqId
    

2026D

1.0.1

08/12/2026

-   Coluna Versões - v2 em todos os campos (antes v1), em linha com os endpoints /report-api/v2/ciba/...
    
-   Inclusão do endpoint /report-api/vx/ciba/server/bc-authorize nos campos authReqId, consentId, error, httpMethod, os, osVersion, platform, serverOrgId, statusCode e timestamp
    
-   Campos httpMethod e statusCode - endpoints client/bc-authorize, server/bc-authorize, client/cb e server/cb (retirados server/notification e server/approval)
    
-   Campos clientOrgId e serverOrgId - regra de obrigatoriedade: _Quando a instituição mãe reportar em nome de uma instituição filha, deve ser preenchido com o organisationId da instituição filha._
    

2026D

1.0.0

17/11/2026

-   Versão inicial
    

2026D

Regras de  
Validação

1.0.2

22/12/2026

-   Campos os e platform - crítica somente quando informados com valor fora do domínio (antes: nulo e vazio também criticados)
    
-   Campo osVersion - sem validação (antes: nulo e vazio criticados)
    

2026D

1.0.1

08/12/2026

-   Guia de leitura - exemplos de endpoint em v2 (/report-api/v2/ciba/client/bc-authorize e /report-api/v2/ciba/server/cb)
    
-   Inclusão de %/server/bc-authorize na condição de endpoint dos campos authReqId, consentId, error, httpMethod, os, osVersion, platform, serverOrgId, statusCode e timestamp
    
-   Campos httpMethod e statusCode - validação restrita a %/client/bc-authorize, %/server/bc-authorize, %/client/cb e %/server/cb (retirados %/server/notification e %/server/approval)
    

2026D

1.0.0

17/11/2026

-   Versão inicial
    

2026D

Regras de  
Descarte

1.0.0

17/11/2026

-   Versão inicial
    

2026D

# **Integração Técnica**

**Área**

**Versão**

**Data**

**Mudança realizada**

**Release**

**Informa**

**Especificações de Reporte**

Processo de  
Reporte

v.50

31/10/2025

-   Atualização do link do manual de integtação
    
-   Inclusão e ajustes dos modelos dos reportes
    
-   Inclusão de informações sobre additionalInfo
    
-   Inclusão e ajustes das formas de envio
    

v.1

22/12/2022

-   Versão inicial
    

Processamento  
de Dados

v.11

21/11/2025

-   Retirado um trecho da Conciliação que estava gerando dúvida sobre o processo de descarte do campo fapiInteractionId x statusCode 408 e 5xx.
    
-   Ajustado o diagrama de Ciclo de vida do reporte para refletir o processo correto na ausência do fapiInteractionId para statusCode 408 e 5xx.
    
-   Ajustada a definição de ACCEPTED, refletindo o ajuste realizado no diagrama do Ciclo de vida de reporte.
    

v.10

23/02/2024

-   Inclusão do processo de conciliação
    
-   Inclusão do ciclo de vida do reporte
    

v.1

22/12/2022

-   Versão inicial
    

Tratamento de  
Divergências

v.4

25/12/2022

-   Ajuste de texto (inconsistências)
    

v.1

22/12/2022

-   Versão inicial
    

**Documentação da API**

v.7

07/10/2025

-   Movimentação da visualização legada para a estrutura de histórico
    

v.1

25/08/2025

-   Versão inicial
    

# **Gestão Operacional**

**Área**

**Versão**

**Data**

**Mudança realizada**

**Release**

**Informa**

**Notificações via ticket**

SLA de Envio 95%

1.0.4

08/12/2026

-   Campos do arquivo de evidências de Dados Cadastrais, Transacionais e Pagamentos - org\_faltante, nome\_faltante, parent\_orgid, data\_referencia, endpoint, httpmethod, clientorgid, serverorgid, perc\_sla e evidencias\_de\_xfapi (retirados timestamp\_gmt\_date, fapiinteractionid, organisationid, role, status e timestamp)
    
-   Inclusão dos arquivos de evidências de Estoque de Consentimentos: \[estoque-de-consentimentos\]-sla-envio (id\_org, organisationname, parent\_orgid, dt\_consent e data\_recebido) e \[estoque-de-consentimentos\]-nunca-reportam (orgid e name)
    

2026D

1.0.2

10/11/2025

-   Ajuste da fórmula apresentada de cálculo do SLA - o cálculo está sendo feito corretamente, porém a fórmula documentada não estava refletindo a realidade
    

2025D

815 - 18/11/2025

1.0.1

10/10/2025

-   Início do envio dos tickets de SLA de Envio de Dados Cadastrais e Transacionais (Fases 2 e 4b)
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

SLA de envio 99%

1.0.2

08/12/2026

-   Critério de enviados: reportes PAIRED e reportes PAIRED\_INCONSISTENT de interações com role CLIENT, statusCode = 408 e processTimeSpan igual ou superior a 15.000 ms; nessas interações, tanto o reporte do role CLIENT quanto o do role SERVER são considerados enviados (antes: processTimeSpan inferior a 15.000 ms)
    
-   Critério de não pareados: reportes UNPAIRED e reportes PAIRED\_INCONSISTENT enviados contra a organização que não se enquadram no critério acima
    
-   Exemplo prático ajustado aos critérios
    
-   Campos do arquivo consolidado - inclusão de parent\_orgid; percentual\_sla\_endpoint\_metodo e perc\_unpaired\_inconsistent (antes perc\_sla\_metodo\_endpoint e perc\_unpaired\_inconistent); total\_paired passa a incluir os PAIRED\_INCONSISTENT que atendem ao critério de enviados; total\_paired\_inconsistent passa a considerar somente os que não atendem
    
-   Inclusão da descrição dos campos do arquivo de detalhamento
    

2026D

1.0.1

11/06/2026

-   Maior clareza na referência do percentual de SLA - _perc\_sla\_metodo\_endpoint: percentual calculado do SLA por método e endpoint_
    

2026B

906 - 11/06/2026

1.0.0

25/03/2026

-   Versão inicial
    

SLA de Envio - Estados de Pagamento

1.0.1

08/12/2026

-   Arquivo de evidências - nome do arquivo \[paymentstatus\]-sla; campos orgid, organisationname, parent\_orgid e evidencias\_reports (até 5 reportId); antes oragnisation\_id, name e evidencias\_reports
    

2026D

Qualidade de  
Dados

1.0.1

08/12/2026

-   Escopo - inclusão de Portabilidade de Crédito e Estados de Pagamento
    
-   Campos do arquivo de evidências reestruturados por arquivo: clients, payments, security, credit-portability e hybridflow (orgid, organisationname, parent\_orgid, ts\_to\_date\_gmt, role, endpoint, httpmethod, statuscode, api\_family, api\_version, clientorgid, serverorgid, message e fapi\_ids); Estados de Pagamento (organisationid, organisationname, parent\_orgid, data\_ref, críticas por campo, evidencias\_consentid\_qtd\_paymentid e evidencias\_reports); Estoque de Consentimentos (id\_org, organisationname, mensagem, data\_referencia, nm\_role, org\_invalida, qtd\_unico e total\_ativo)
    

2026D

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Reportes  
Descartados

1.0.2

08/12/2026

-   Escopo - inclusão de Portabilidade de Crédito, Estados de Pagamento e Endpoints Inválidos (Unlisted)
    
-   Campos do arquivo de evidências - inclusão de parent\_orgid, status, os e osversion (Hybridflow); error1 a error6 (antes mensagem\_erro\_1 a mensagem\_erro\_4 e campo\_erro\_1 a campo\_erro\_4); evidencias\_de\_fapi\_discarded e evidencias\_de\_reportid\_discarded (antes evidencias\_de\_xfapi); indicação dos campos não gerados em cada domínio
    

2026D

1.0.1

03/11/2025

-   Início do envio dos tickets de Reportes Descartados de Segurança
    

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

Reportes  
Não Pareados

1.0.1

08/12/2026

-   Escopo - inclusão de Portabilidade de Crédito
    
-   Campos do arquivo de evidências - inclusão de parent\_orgid; statuscode retirado da identificação do reporte
    

2026D

1.0.0

22/08/2025

-   Versão inicial
    

2025C

781 - 22/08/2025

**FAQ**

v.6

17/11/2026

-   Inclusão de nova seção **Como deve ser feito o envio do additionalInfo companyProfileInfo?**
    

2026D

v.5

25/08/2026

-   Atualização das respostas às perguntas do FAQ
    

2026C

940 - 26/08/2026

v.4

15/04/2024

-   Atualização do descritivo do SLA de reportes à PCM
    
-   Inclusão de informação sobre crítica de criação de consentimento
    

v.1

18/01/2023

-   Versão inicial
    

**Troubleshooting**

v.6

08/04/2024

-   Inclusão das críticas “Report is too old” e “OrganisationId doesn’t exist on Directory”
    

v.1

18/01/2023

-   Versão inicial
    

# **Controle de Versões**

**Área**

**Versão**

**Data**

**Mudança realizada**

**Release**

**Informa**

Release Notes

1.0.0

15/09/2025

-   Versão inicial
    

Release Candidate

1.0.0

09/10/2025

-   Versão inicial
    

Calendário de releases

1.0.2

31/12/2026

-   Calendário apresentado em tabelas, no lugar das imagens, com as mesmas datas e etapas
    
-   Inclusão das releases de 2027 (2027A a 2027D)
    

1.0.1

30/11/2026

-   Retirada da seção de 2027
    

2026D

1.0.0

09/10/2025

-   Versão inicial
    

Changelog completo

1.0.1

-   Reestruturação do changelog de acordo com a nova árvore de documentação da PCM
    

1.0.0

-   Versão inicial
    

2025C

781 - 22/08/2025
