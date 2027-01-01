# Release Notes

## **Objetivo desta página**

Relacionar a lista de iniciativas implementadas em cada uma das Releases da PCM

18002026D

**Data da release:** 17/11/2026

**Data do Informa:** 17/11/2026

**Número do Informa:** 987, 999, 1008

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Ajustes no Swagger PCM

Alteração

Ajustes diversos

**Private API**

-   additionalInfo localInstrument - inclusão de enums
    
-   additionalInfo dropReason - inclusão de enum
    
-   additionalInfo dropReason - alteração da descrição do campo
    
-   additionalInfo journeyIsLinked - alteração no enum
    
-   additionalInfo nfcPayment - alteração no enum
    
-   additionalInfo isRetryAccepted - alteração no enum
    
-   additionalInfo errorCodes - alteração da descrição do campo
    
-   additionalInfo companyProfileInfo - ajuste do nome do campo naturezaJuridica
    
-   additilnalInfo authorisationFlowIntent - inclusão de enum
    

**Payment Status API**

-   paymentType - inclusão de enum
    

**Private API**

-   additionalInfo localInstrument - MANU, DICT, QRDN, QRES, INIC
    
-   additionalInfo dropReason - NONE, NO\_CREDENTIAL, NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH
    
-   additionalInfo dropReason - _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_  
    _O reporte deverá ser feito por todos os transmissores de dados e detentoras de conta. Para os casos em que ocorram falhas técnicas que impossibilitem a verificação do CPF/CNPJ (incluindo, mas não se limitando, a erros HTTP 4xx, 500 ou timeout na resposta), o reporte deve ser realizado com o valor NO\_CREDENTIAL, Em jornadas de múltipla alçada de pessoas jurídicas, quando a autenticação é bem-sucedida mas os poderes constituídos são insuficientes para finalização do Hybrid Flow, deve-se usar NO\_AUTHORITY._
    
    _**NONE**: quando o CPF (loggedUser) / CNPJ (businessEntity) possui credencial autenticadora e poderes suficientes para prosseguir o fluxo monitorado - exemplo: PF, cliente, que possui credencial ativa, mas não se autenticou; cliente que se autenticou utilizando a credencial correta._  
    _**NO\_CREDENTIAL**: quando o CPF (loggedUser) / CNPJ (businessEntity) não for cliente ou não possuir credencial válida/ativa para prosseguir no fluxo monitorado ou quando o HTTP response code for diferente de 201._  
    _**NO\_AUTHORITY**: quando o CPF (loggedUser) / CNPJ (businessEntity) consegue se autenticar, mas não dispõe de poderes ou alçadas para prosseguir no fluxo de compartilhamento de dados e serviços._  
    _**NO\_AUTHORITY\_PERSON\_MISMATCH**: quando o CPF (loggedUser) não possui relação com a credencial utilizada na etapa de autenticação do Hybrid Flow - exemplo: consentimento criado para um CPF e autenticado por outro; criado para um CNPJ e autenticado por CPF sem relação com o CNPJ._  
    _**CREDENTIAL\_UNAVAILABLE:** O CPF/CNPJ é cliente e possui credencial cadastrada, mas ela está **temporariamente indisponível** para uso, ou uma falha técnica impediu a verificação do estado da credencial havendo indício de vínculo com a instituição._
    
-   additionalInfo journeyIsLinked - TRUE, FALSE
    
-   additionalInfo nfcPayment - TRUE, FALSE
    
-   additionalInfo isRetryAccepted - TRUE, FALSE
    
-   additionalInfo errorCodes - _Caso o HTTP Code seja 4XX ou 5XX, esse campo deve ser preenchido com a lista das strings obtidas em ".errors\[\].code", devendo constar apenas um código de erro._
    
-   additionalInfo companyProfileInfo - campo filho naturezaJurídica (com acento)
    
-   additilnalInfo authorisationFlowIntent - FIDO\_FLOW, CIBA\_FLOW, HYBRID\_FLOW
    

**Payment Status API**

-   paymentType - AUTOMATIC, IMMEDIATE, RECURRENT, SWEEPING, WITHDRAW, CHANGE
    

**Private API**

-   additionalInfo localInstrument - MANU, DICT, QRDN, QRES, INIC, APES, APDN
    
-   additionalInfo dropReason - CREDENTIAL\_UNAVAILABLE, NONE, NO\_CREDENTIAL, NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH
    
-   additionalInfo dropReason - _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_
    
    _**NONE:** O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono)._
    
    _**NO\_CREDENTIAL:** Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2._
    
    _**CREDENTIAL\_UNAVAILABLE:** Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial._
    
    _**NO\_AUTHORITY:** Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços._
    
    _**NO\_AUTHORITY\_PERSON\_MISMATCH:** Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow._
    
-   additionalInfo journeyIsLinked - true, false
    
-   additionalInfo nfcPayment - true, false
    
-   additionalInfo isRetryAccepted - true, false
    
-   additionalInfo errorCodes - _Caso o HTTP Code seja 4XX ou 5XX, esse campo deve ser preenchido com a string obtida em ".errors\[\].code". Caso a informação esteja em formato de lista, enviar apenas o primeiro item da lista._
    
-   additionalInfo companyProfileInfo - campo filho naturezaJuridica (sem acento)
    
-   additilnalInfo authorisationFlowIntent - inclusão de enum
    

**Payment Status API**

-   paymentType - AUTOMATIC, IMMEDIATE, RECURRENT, SCHEDULED, SWEEPING, WITHDRAW, CHANGE
    

Ajustes na documentação funcional

Alteração

Ajustes diversos

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Portabilidade de Crédito, Segurança - processTimespan
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo status
    
-   Dados Cadastrais e Transacionais e Pagamentos - campo companyProfileInfo
    
-   Pagamentos - campo errorCodes
    
-   Pagamentos - campo localInstrument
    
-   Pagamentos - campos journeyIsLinked, isRetryAccepted e nfcPayment
    
-   Pagamentos e Dados Cadastrais e Transacionais - campo dropReason
    
-   Pagamentos - campo errorCodes - exceção do statusCode 408
    
-   Iniciação de Pagamentos - campo errorCodes - endpoints da regra de validação
    
-   Pagamentos Automáticos - campo errorCodes - endpoints da regra de validação
    
-   Iniciação de Pagamentos - campo paymentSchedule
    
-   Pagamentos Automáticos - campo rejectionReasonCode
    
-   Pagamentos Automáticos - campo originalRecurringPaymentId
    
-   Pagamentos Automáticos - campo originalRecurringPaymentId - Http code e regra do paymentType
    
-   Pagamentos Automáticos - campo recurringConsentId
    
-   Iniciação de Pagamentos - campo consentId - endpoints da regra de validação
    
-   Iniciação de Pagamentos - campo status - domínio da regra de validação
    
-   Pagamentos Automáticos - campo revocationReasonDetail - endpoint da regra de validação
    
-   Pagamentos Automáticos - campos status e tokenId - endpoints da regra de validação
    
-   Pagamentos - campo errorCodes - nomes dos domínios do 422
    
-   Pagamentos - campo errorCodes - definição
    
-   Iniciação de Pagamentos - campo localInstrument - domínio da regra de validação
    
-   Iniciação de Pagamentos - campo status - valor REVOKED
    
-   Jornada Sem Redirecionamento - campo errorCodes - códigos de Create Consent
    
-   Pagamentos Automáticos - campo localInstrument - domínio
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo journeyIsLinked
    
-   Dados Cadastrais e Transacionais - Dados Cadastrais - campo consentId - Http code
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo expirationDateTime - regra de validação
    
-   Pagamentos e Dados Cadastrais e Transacionais - campos journeyIsLinked, nfcPayment e isRetryAccepted - domínio da regra de validação
    
-   Pagamentos Automáticos - campo errorCodes - método da regra de validação
    
-   Jornada Sem Redirecionamento e Pagamentos Automáticos - campos enrollmentId, journeyLinkId e originalRecurringPaymentId - padrão na regra de validação
    
-   Jornada Sem Redirecionamento - campo revocationReasonCode - redação da condição de método e statusCode
    

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Portabilidade de Crédito, Segurança - campo processTimespan sem regra de preenchimento
    
-   Dados Cadastrais e Transacionais - Consentimento - campo status obrigatório para o endpoint _/open-banking/payments/v5/consents/{consentId}/pix/payments_
    
-   Dados Cadastrais e Transacionais - campo companyProfileInfo - sem menção a possibilidade de uso de API paga
    
-   Pagamentos - campo errorCodes - regra de preenchimento: _Caso o HTTP Code seja 4XX ou 5XX, esse campo deve ser preenchido com a lista das strings obtidas em ".errors\[\].code", devendo constar apenas o primeiro código de erro. Não havendo string, deve ser enviada uma lista vazia._
    
-   Pagamentos - campo localInstrument - obrigatório para GET
    
-   Pagamentos - campos journeyIsLinked, isRetryAccepted e nfcPayment - domínio = TRUE ou FALSE
    
-   Pagamentos e Dados Cadastrais e Transacionais - campo dropReason - _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_  
    _O reporte deverá ser feito por todos os transmissores de dados e detentoras de conta. Para os casos em que ocorram falhas técnicas que impossibilitem a verificação do CPF/CNPJ (incluindo, mas não se limitando, a erros HTTP 4xx, 500 ou timeout na resposta), o reporte deve ser realizado com o valor NO\_CREDENTIAL, Em jornadas de múltipla alçada de pessoas jurídicas, quando a autenticação é bem-sucedida mas os poderes constituídos são insuficientes para finalização do Hybrid Flow, deve-se usar NO\_AUTHORITY._
    
    _**NONE**: quando o CPF (loggedUser) / CNPJ (businessEntity) possui credencial autenticadora e poderes suficientes para prosseguir o fluxo monitorado - exemplo: PF, cliente, que possui credencial ativa, mas não se autenticou; cliente que se autenticou utilizando a credencial correta._  
    _**NO\_CREDENTIAL**: quando o CPF (loggedUser) / CNPJ (businessEntity) não for cliente ou não possuir credencial válida/ativa para prosseguir no fluxo monitorado ou quando o HTTP response code for diferente de 201._  
    _**NO\_AUTHORITY**: quando o CPF (loggedUser) / CNPJ (businessEntity) consegue se autenticar, mas não dispõe de poderes ou alçadas para prosseguir no fluxo de compartilhamento de dados e serviços._  
    _**NO\_AUTHORITY\_PERSON\_MISMATCH**: quando o CPF (loggedUser) não possui relação com a credencial utilizada na etapa de autenticação do Hybrid Flow - exemplo: consentimento criado para um CPF e autenticado por outro; criado para um CNPJ e autenticado por CPF sem relação com o CNPJ._  
    _**CREDENTIAL\_UNAVAILABLE:** O CPF/CNPJ é cliente e possui credencial cadastrada, mas ela está **temporariamente indisponível** para uso, ou uma falha técnica impediu a verificação do estado da credencial havendo indício de vínculo com a instituição._
    
-   Pagamentos - campo errorCodes - obrigatório e validado para statusCode 4xx ou 5xx, exceto 422 (obrigatoriedade) e 4xx ou 5xx (validação)
    
-   Iniciação de Pagamentos - campo errorCodes - endpoints %/payments/vx/consents% e %/payments/vx/pix/payments%; o endpoint /consents/{consentId}/pix/payments era validado com a lista de códigos de consentimento
    
-   Pagamentos Automáticos - campo errorCodes - endpoints %automatic-payments/vx/recurring-payments% e %automatic-payments/vx/recurring-consents%
    
-   Iniciação de Pagamentos - campo paymentSchedule - validação do conteúdo do agendamento (tipos single, daily, weekly, monthly e custom e campos de cada tipo); regra de preenchimento: deve ser enviado obrigatoriamente para os tipos de pagamento (paymentType) SCHEDULED e RECURRENT e preenchido com o conteúdo de data.payment.schedule
    
-   Pagamentos Automáticos - campo rejectionReasonCode - domínio com 22 valores
    
-   Pagamentos Automáticos - campo originalRecurringPaymentId - validação de nulo em todos os endpoints do escopo
    
-   Pagamentos Automáticos - campo originalRecurringPaymentd - Http code: Todos (POST/PATCH) e Todos menos 4xx e 5xx (GET); "Deve ser preenchido quando paymentType for AUTOMATIC"
    
-   Pagamentos Automáticos - campo recurringConsentId - regra de preenchimento: preencher com o valor do campo ".data.recurringConsentId"
    
-   Iniciação de Pagamentos - campo consentId - %/payments/v4/pix/payments/consents/{consentId} e %/payments/v5/consents/{consentId}/pix/payments
    
-   Iniciação de Pagamentos - campo status - incluía AWAITING\_RISK\_SIGNALS, AWAITING\_ACCOUNT\_HOLDER\_VALIDATION e AWAITING\_ENROLLMENT
    
-   Pagamentos Automáticos - campo revocationReasonDetail - %/automatic-payments/vx/recurring-payments%
    
-   Pagamentos Automáticos - campos status e tokenId - exceto o endpoint /pix/recurring-payments/{originalRecurringPaymentId}/retry
    
-   Pagamentos - campo errorCodes - domínios do statusCode 422 em formato de lista, por exemplo \["DATA\_PAGAMENTO\_INVALIDA"\]
    
-   Pagamentos - campo errorCodes - definição: Registra os códigos de erro detalhados de uma requisição que resultou em um erro HTTP (série 4xx ou 5xx)
    
-   Iniciação de Pagamentos - campo localInstrument - DICT, INIC, MANU, QRDN, QRES, AUTO, APDN ou APES
    
-   Iniciação de Pagamentos - campo status - REVOKED no domínio de consentimentos (Regras de Obrigatoriedade) e na regra de validação
    
-   Jornada Sem Redirecionamento - campo errorCodes - bloco 422ResponseError Create Consent nas Regras de Obrigatoriedade e códigos aceitos na validação de %/enrollments/vx/consents%: COMBINACAO\_PERMISSOES\_INCORRETA, DATA\_EXPIRACAO\_INVALIDA, DEPENDE\_MULTIPLA\_ALCADA, ERRO\_NAO\_MAPEADO, ESTADO\_CONSENTIMENTO\_INVALIDO, INFORMACOES\_PJ\_NAO\_INFORMADAS, PERMISSAO\_PF\_PJ\_EM\_CONJUNTO, PERMISSOES\_PJ\_INCORRETAS, SEM\_PERMISSOES\_FUNCIONAIS\_RESTANTES
    
-   Pagamentos Automáticos - campo localInstrument - DICT, INIC, MANU, QRDN, QRES, AUTO, APDN ou APES
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo journeyIsLinked - domínio TRUE, FALSE e exemplo FALSE; regra de preenchimento citando "POST /consent" (Pagamentos Automáticos)
    
-   Dados Cadastrais e Transacionais - Dados Cadastrais - campo consentId - Http code: Todos
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo expirationDateTime - nulo e vazio retornam crítica
    
-   Pagamentos e Dados Cadastrais e Transacionais - campos journeyIsLinked, nfcPayment e isRetryAccepted - validação aceita true, false, TRUE ou FALSE
    
-   Pagamentos Automáticos - campo errorCodes - validado em qualquer método
    
-   Jornada Sem Redirecionamento e Pagamentos Automáticos - campos enrollmentId, journeyLinkId e originalRecurringPaymentId - validação somente de nulo e vazio
    
-   Jornada Sem Redirecionamento - campo revocationReasonCode - "método = PATCH OU GET e statusCode = 200"
    

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Portabilidade de Crédito, Segurança - regra de preenchimento do campo processTimespan = _"**Client:** as instituições consumidoras das APIs devem registrar os tempos de resposta das APIs que consomem para envio à PCM. Nelas, a medição do tempo de resposta de cada requisição deve iniciar no momento antes da requisição ser feita e deve terminar após o último byte ser recebido, antes de qualquer processamento; **Server:** A medição na instituição provedora da API deve iniciar quando a requisição é recebida pelo gateway e deve terminar após o último byte da resposta desta requisição ser enviado”_
    
-   Dados Cadastrais e Transacionais - Consentimento - campo status não obrigatório para o endpoint _/open-banking/payments/v5/consents/{consentId}/pix/payments_
    
-   Dados Cadastrais e Transacionais e Pagamentos - campo companyProfileInfo - inclusão de link para acesso a API paga e referência ao FAQ para maiores detalhes - [_Consulta CNPJ_](https://www.loja.serpro.gov.br/consulta-cnpj/product/consultacnpj) _(API Consulta CNPJ)_
    
    _Para mais detalhes, consulte nosso FAQ._
    
-   Pagamentos - campo errorCodes - regra de preenchimento: _Caso o HTTP Code seja 422, esse campo deve ser preenchido com a string obtida em ".errors\[\].code". Caso a informação esteja em formato de lista, enviar apenas o primeiro item da lista._
    
-   Pagamentos - campo localInstrument - sem obrigatoriedade para GET
    
-   Pagamentos - campos journeyIsLinked, isRetryAccepted e nfcPayment - domínio = true ou false
    
-   Pagamentos e Dados Cadastrais e Transacionais - campo dropReason - _O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)_  
    _**NONE:** O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono)._  
    _**NO\_CREDENTIAL:** Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2._  
    _**CREDENTIAL\_UNAVAILABLE:** Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial._  
    _**NO\_AUTHORITY:** Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços._  
    _**NO\_AUTHORITY\_PERSON\_MISMATCH:** Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow._
    
-   Pagamentos - campo errorCodes - obrigatório e validado somente para statusCode 422 (retirada a obrigatoriedade e a validação para os demais 4xx e 5xx)
    
-   Iniciação de Pagamentos - campo errorCodes - endpoints %/payments/vx/consents, %/payments/vx/consents/{consentId}, %/payments/vx/pix/payments, %/payments/vx/pix/payments/{paymentId} e %/payments/vx/consents/{consentId}/pix/payments; o endpoint /consents/{consentId}/pix/payments passa a ser validado com a lista de códigos de PIX Payments
    
-   Pagamentos Automáticos - campo errorCodes - endpoints %/automatic-payments/vx/pix/recurring-payments% e %/automatic-payments/vx/recurring-consents%
    
-   Iniciação de Pagamentos - campo paymentSchedule - validação de nulo, vazio e preenchimento simultâneo com paymentDate; regra de preenchimento: deve ser enviado obrigatoriamente nas requisições POST de consentimento (/consents) para os tipos de pagamento (paymentType) SCHEDULED e RECURRENT e preenchido com o conteúdo integral de data.payment.schedule da requisição, enviado como string
    
-   Pagamentos Automáticos - campo rejectionReasonCode - domínio com 28 valores, com a inclusão de CONTA\_NAO\_PERMITE\_PAGAMENTO, CONTAS\_ORIGEM\_DESTINO\_IGUAIS, FALHA\_INFRAESTRUTURA, FLUXO\_NAO\_SUPORTADO\_PRODUTO, REJEITADO\_USUARIO e TEMPO\_EXPIRADO\_AUTORIZACAO
    
-   Pagamentos Automáticos - campo originalRecurringPaymentId - obrigatório no endpoint /open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry (método POST); validação de nulo apenas nesse endpoint e de vazio em todos os endpoints do escopo
    
-   Pagamentos Automáticos - campo originalRecurringPaymentId - Http code: Todos (POST /recurring-payments, PATCH) e Todos menos 4xx e 5xx (POST /retry, GET); "Deve ser preenchido quando paymentType for AUTOMATIC (exceto para o endpoint /retry)"
    
-   Pagamentos Automáticos - campo recurringConsentId - regra de preenchimento: preencher com o valor do campo ".data.recurringConsentId". No endpoint /open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry, que não retorna esse campo, preencher com o recurringConsentId do consentimento associado ao pagamento original (originalRecurringPaymentId)
    
-   Iniciação de Pagamentos - campo consentId - %/payments/vx/consents/{consentId}/pix/payments
    
-   Iniciação de Pagamentos - campo status - sem AWAITING\_RISK\_SIGNALS, AWAITING\_ACCOUNT\_HOLDER\_VALIDATION e AWAITING\_ENROLLMENT
    
-   Pagamentos Automáticos - campo revocationReasonDetail - %/automatic-payments/vx/pix/recurring-payments%
    
-   Pagamentos Automáticos - campos status e tokenId - inclui o endpoint /pix/recurring-payments/{originalRecurringPaymentId}/retry
    
-   Pagamentos - campo errorCodes - domínios do statusCode 422 apresentados como texto, sem notação de lista, por exemplo DATA\_PAGAMENTO\_INVALIDA (Regras de Obrigatoriedade e Regras de Validação)
    
-   Pagamentos - campo errorCodes - definição sem o trecho "(série 4xx ou 5xx)"
    
-   Iniciação de Pagamentos - campo localInstrument - DICT, INIC, MANU, QRDN, QRES, APDN ou APES (retirado AUTO)
    
-   Iniciação de Pagamentos - campo status - sem o valor REVOKED (Regras de Obrigatoriedade e Regras de Validação)
    
-   Jornada Sem Redirecionamento - campo errorCodes - bloco 422ResponseError Create Consent retirado das Regras de Obrigatoriedade e os mesmos códigos retirados da validação de %/enrollments/vx/consents%
    
-   Pagamentos Automáticos - campo localInstrument - DICT, INIC, MANU ou AUTO (retirados QRDN, QRES, APDN e APES), nas Regras de Obrigatoriedade e nas Regras de Validação
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo journeyIsLinked - domínio true, false e exemplo false; regra de preenchimento citando "POST /consents" (Pagamentos Automáticos)
    
-   Dados Cadastrais e Transacionais - Dados Cadastrais - campo consentId - Http code: Todos exceto 4xx e 5xx
    
-   Dados Cadastrais e Transacionais - Consentimentos - campo expirationDateTime - ausente ou nulo não gera crítica (consentimento com prazo indeterminado); vazio continua retornando crítica
    
-   Pagamentos e Dados Cadastrais e Transacionais - campos journeyIsLinked, nfcPayment e isRetryAccepted - validação aceita somente true ou false, como nas Regras de Obrigatoriedade
    
-   Pagamentos Automáticos - campo errorCodes - validado somente no método POST, como nas Regras de Obrigatoriedade
    
-   Jornada Sem Redirecionamento e Pagamentos Automáticos - campos enrollmentId, journeyLinkId e originalRecurringPaymentId - quando preenchidos, validados contra o padrão da coluna Padrão das Regras de Obrigatoriedade
    
-   Jornada Sem Redirecionamento - campo revocationReasonCode - "método = PATCH, com qualquer statusCode OU método = GET e statusCode = 200" (sem mudança de regra)
    

FAQ PCM

Alteração

Revisão do conteúdo

Inclusão de orientação sobre companyProfileInfo

FAQ sem menção a companyProfileInfo

FAQ com nova seção **Como deve ser feito o envio do additionalInfo companyProfileInfo?**

CIBA

Inclusão

Ingestão dos reportes CIBA

-   Nova API para ingestão dos reportes CIBA
    
-   Documentação funcional em Especificações por Domínio
    
-   Novos campos em Dados Cadastrais e Transacionais - Consentimentos
    
-   Versão dos endpoints de reporte CIBA
    
-   Endpoint /report-api/vx/ciba/server/bc-authorize
    
-   Campos httpMethod e statusCode - endpoints
    
-   Campos clientOrgId e serverOrgId - reporte de conglomerado
    
-   Campos os, osVersion e platform - obrigatoriedade
    
-   Campo notificationTimeStamp - regra de obrigatoriedade
    
-   Regras de validação dos novos campos de Consentimentos
    

Sem documentação para ingestão de reportes CIBA

-   Swagger inclui nova API CIBA
    
-   Documentação funcional inclui uma nova página de Especificação por Domínio - CIBA
    
-   Novos campos em Dados Cadastrais e Transacionais - Consentimentos - documentação funcional e Swagger PCM
    
-   -   authorisationFlowIntent
        
    -   expirationDateTime
        
    -   rejectedBy
        
    -   rejectionReasonCode
        
-   Endpoints de reporte na versão v2 (/report-api/v2/ciba/...), na coluna Versões de Campos Obrigatórios e Opcionais - CIBA e nos exemplos do guia de leitura de Regras de Validação - CIBA
    
-   Campos authReqId, consentId, error, httpMethod, os, osVersion, platform, serverOrgId, statusCode e timestamp também no endpoint /report-api/vx/ciba/server/bc-authorize
    
-   Campos httpMethod e statusCode - endpoints client/bc-authorize, server/bc-authorize, client/cb e server/cb
    
-   Campos clientOrgId e serverOrgId - quando a instituição mãe reportar em nome de uma instituição filha, preencher com o organisationId da instituição filha
    
-   Campos os, osVersion e platform - não obrigatórios; quando informados, os e platform são validados contra o domínio do campo
    
-   Campo notificationTimeStamp - momento em que a transmissora disparou a notificação ao cliente ou aos aprovadores. Sem notificação disparada, informar no reporte de /server/approval o mesmo valor do campo timestamp e não enviar reporte em /server/notification para o authReqId
    
-   Regras de validação em Consentimentos (/open-banking/consents/vx/consents): authorisationFlowIntent (nulo, vazio ou diferente de HYBRID\_FLOW e CIBA), expirationDateTime (nulo ou vazio), rejectedBy (nulo, vazio ou diferente de USER, ASPSP e TPP) e rejectionReasonCode (nulo, vazio ou fora do domínio)
    

Estados de Pagamento

Inclusão

Regras de descarte de Estados de Pagamento

-   Documentação funcional em Especificações por Domínio - Estados de Pagamento
    
-   Mensagens de descarte por campo do payload de Estados de Pagamento
    

Regras de descarte de Estados de Pagamento documentadas apenas em uma seção da página Regras de Descarte - SV

-   Documentação funcional inclui uma nova página de Regras de Descarte - EP: Regras de Descarte - EP
    
-   Campos documentados: clientOrgId, consentId, eventDateTime, paymentId, paymentStatus, paymentType e statusReasonCode, além de propriedades não previstas no payload
    

Gestão Operacional - Notificações via ticket

Alteração

Ajustes diversos

-   SLA de Envio 95% - campos do arquivo de evidências de Dados Cadastrais, Transacionais e Pagamentos
    
-   SLA de Envio 95% - arquivos de evidências de Estoque de Consentimentos
    
-   SLA de envio 99% - critério de enviados e de não pareados
    
-   SLA de envio 99% - campos do arquivo consolidado e do detalhamento
    
-   SLA de Envio - Estados de Pagamento - arquivo de evidências
    
-   Qualidade de Dados - escopo e campos do arquivo de evidências
    
-   Reportes Descartados - escopo e campos do arquivo de evidências
    
-   Reportes Não Pareados - escopo e campos do arquivo de evidências
    

-   SLA de Envio 95% - timestamp\_gmt\_date, fapiinteractionid, organisationid, role, status e timestamp
    
-   SLA de Envio 95% - sem arquivos de evidências de Estoque de Consentimentos
    
-   SLA de envio 99% - PAIRED\_INCONSISTENT considerado enviado com processTimeSpan inferior a 15.000 ms
    
-   SLA de envio 99% - perc\_sla\_metodo\_endpoint e perc\_unpaired\_inconistent, sem parent\_orgid e sem descrição dos campos do detalhamento
    
-   SLA de Envio - Estados de Pagamento - oragnisation\_id, name e evidencias\_reports
    
-   Qualidade de Dados - sem Portabilidade de Crédito e Estados de Pagamento
    
-   Reportes Descartados - mensagem\_erro\_1 a mensagem\_erro\_4, campo\_erro\_1 a campo\_erro\_4 e evidencias\_de\_xfapi; sem Portabilidade de Crédito, Estados de Pagamento e Endpoints Inválidos (Unlisted)
    
-   Reportes Não Pareados - sem Portabilidade de Crédito; statuscode na identificação do reporte
    

-   SLA de Envio 95% - org\_faltante, nome\_faltante, parent\_orgid, data\_referencia, endpoint, httpmethod, clientorgid, serverorgid, perc\_sla e evidencias\_de\_xfapi
    
-   SLA de Envio 95% - \[estoque-de-consentimentos\]-sla-envio (id\_org, organisationname, parent\_orgid, dt\_consent e data\_recebido) e \[estoque-de-consentimentos\]-nunca-reportam (orgid e name)
    
-   SLA de envio 99% - enviados: PAIRED e PAIRED\_INCONSISTENT de interações com role CLIENT, statusCode = 408 e processTimeSpan igual ou superior a 15.000 ms (os reportes CLIENT e SERVER contam como enviados); não pareados: UNPAIRED e PAIRED\_INCONSISTENT que não se enquadram nesse critério
    
-   SLA de envio 99% - parent\_orgid, percentual\_sla\_endpoint\_metodo e perc\_unpaired\_inconsistent; total\_paired inclui os PAIRED\_INCONSISTENT que atendem ao critério de enviados; descrição dos campos do arquivo de detalhamento
    
-   SLA de Envio - Estados de Pagamento - arquivo \[paymentstatus\]-sla com orgid, organisationname, parent\_orgid e evidencias\_reports (até 5 reportId)
    
-   Qualidade de Dados - inclusão de Portabilidade de Crédito e Estados de Pagamento; campos reestruturados por arquivo (clients, payments, security, credit-portability, hybridflow, Estados de Pagamento e Estoque de Consentimentos)
    
-   Reportes Descartados - inclusão de Portabilidade de Crédito, Estados de Pagamento e Endpoints Inválidos (Unlisted); campos parent\_orgid, status, os e osversion (Hybridflow), error1 a error6, evidencias\_de\_fapi\_discarded e evidencias\_de\_reportid\_discarded
    
-   Reportes Não Pareados - inclusão de Portabilidade de Crédito e de parent\_orgid; statuscode retirado da identificação do reporte
    

18002026C

**Data da release:** 01/09/2026

**Data do Informa:** 26/08/2026

**Número do Informa:** 940

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Ajustes no Swagger PCM

Alteração

Correções de enum

Correção de enums dos campos status, authorisationFlow, authorisationFlowIntent, dropReason e personType

-   status com trailing space ('PAIRED ')
    
-   authorisationFlow com leading space (' FIDO\_FLOW')
    
-   authorisationFlowIntent com trailing space ('CIBA\_FLOW ')
    
-   dropReason com leading space (' NONE')
    
-   dropReason com valor concatenado ('NO\_CREDENTIAL, NONE')
    
-   personType com valor PESSOA\_JURÍDICA (com acento)
    

-   status sem trailing space ('PAIRED')
    
-   authorisationFlow sem leading space ('FIDO\_FLOW')
    
-   authorisationFlowIntent sem trailing space ('CIBA\_FLOW')
    
-   dropReason sem leading space ('NONE')
    
-   dropReason com valores separados ('NO\_CREDENTIAL'
    
    'NONE')
    
-   personType com valor PESSOA\_JURIDICA (sem acento)
    

Inclusão

Novos enums

Inclusão de enums faltantes no Swagger - redirectType de Hybridfow e Iniciação de Pagamentos - localInstrument

-   Enums no Swagger - redirectType de Hybridfow - AWAITING\_HANDOFF, AWAITING\_USER\_AUTH e AWAITING\_REDIRECT\_TO\_APP
    
-   Enums no Swagger - Iniciação de Pagamentos - localInstrument - DICT, INIC, MANU, QRDN, QRES e AUTO
    

-   Enums no Swagger - redirectType de Hybridfow - AWAITING\_HANDOFF, AWAITING\_USER\_AUTH, AWAITING\_REDIRECT\_TO\_APP, AUTHORISED e REJECTED
    
-   Enums no Swagger - Iniciação de Pagamentos - localInstrument - DICT, INIC, MANU, QRDN, QRES, AUTO, APDN e APES
    

Ajustes na documentação funcional

Alteração

Ajustes diversos

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Segurança - processTimespan
    
-   Iniciação de Pagamentos - campo paymentType
    
-   Iniciação de Pagamentos (v5) - cancellationReason e cancelledFrom
    
-   Dados Cadastrais e Transacionais e Pagamentos - tokenId
    
-   Dados Cadastrais e Transacionais - Consentimentos - statusSummary
    
-   Portabilidade de Crédito - rejectedBy e rejectionReason
    
-   Portabilidade de Crédito - rejectionReason
    
-   Pagamentos Automáticos - errorCodes
    
-   Pagamentos Sem Redirecionamento - authenticatorAttachment
    
-   Segurança - tokenId
    
-   Estados de Pagamento - regra de validação - clarificação na regra de validação da exigência do status SCHD
    
-   Estados de Pagamento - paymentType
    

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Segurança - tipo do campo processTimespan = _integer <int16>_
    
-   Iniciação de Pagamentos - paymentType - regra de preenchimento - caminho do purpose = /_data/payment/details/purpose_
    
-   Dados Cadastrais e Transacionais e Pagamentos - tokenId - obrigatório para todos os statusCode
    
-   Dados Cadastrais e Transacionais - Consentimentos - statusSummary - obrigatório para todos os statusCode
    
-   Portabilidade de Crédito - rejectedBy e rejectionReason - regra de preenchimento - obrigatório o envio para status REJECTED, CANCELLED ou PAYMENT\_ISSUE
    
-   Portabilidade de Crédito - rejectionReason - validação por status e rejectedBy
    
-   Pagamentos Automáticos - errorCodes - sem o endpoint /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry na lista de endpoints obrigatórios
    
-   Pagamentos Sem Redirecionamento - authenticatorAttachment - _Deve ser preenchido com a mesma string definida em ".data.authenticatorAttachment". Não havendo string, deve ser explicitamente enviada esse additionalInfo como sendo uma string vazia.​_
    
-   Segurança - tokenId - obrigatoriedade de envio para os endpoints /register e /register{clientId}
    
-   Estados de Pagamento - regra de validação Ausência de status SCHD em Estados de Pagamento - _Caso o pagamento não tenha sido rejeitado ou cancelado, deve haver obrigatoriamente um Estado de Pagamento SCHD_
    
-   Estados de Pagamento - paymentType - SWEEPING, IMMEDIATE, SCHEDULED, RECURRENT ou AUTOMATIC
    
-   Estados de Pagamento dentro da estrutura de pagamentos
    

-   Campos obrigatórios de Dados Abertos, Dados Cadastrais e Transacionais, Serviços, Segurança - tipo do campo processTimespan = _number_.
    
-   Iniciação de Pagamentos - paymentType - regra de preenchimento - caminho do purpose = _/data/payment/purpose_
    
-   Iniciação de Pagamentos (v5) - obrigatoriedade de envio dos campos cancellationReason e cancelledFrom na tabela de additionalInfo e regras de validação.
    
-   Dados Cadastrais e Transacionais e Pagamentos - tokenId - obrigatório para todos os statusCode exceto 4xx e 5xx
    
-   Dados Cadastrais e Transacionais - Recursos - statusSummary - obrigatório somente para statusCode 200
    
-   Portabilidade de Crédito - rejectedBy e rejectionReason - regra de preenchimento - obrigatório o envio para status REJECTED ou CANCELLED
    
-   Portabilidade de Crédito - rejectionReason - lista simples de valores possíveis, sem validação de status e rejectedBy
    
-   Pagamentos Automáticos - errorCodes - obrigatório também para o endpoint /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry
    
-   Pagamentos Sem Redirecionamento - authenticatorAttachment - _Deve ser preenchido com a mesma string definida em ".data.authenticatorAttachment". Não havendo string, deve ser explicitamente enviada esse additionalInfo como sendo uma string vazia.​_  
    _Caso seja enviado um valor neste campo, o mesmo será validado contra o domínio dele_.
    
-   Segurança - tokenId - endpoints /register e /register{clientId} não têm obrigatoriedade de envio
    
-   Estados de Pagamento - regra de validação Ausência de status SCHD em Estados de Pagamento - _Para pagamentos do tipo SCHEDULED ou RECURRENT, caso o pagamento não tenha sido rejeitado ou cancelado, deve haver obrigatoriamente um Estado de Pagamento SCHD_
    
-   Estados de Pagamento - paymentType - SWEEPING, IMMEDIATE, SCHEDULED, RECURRENT, AUTOMATIC, WITHDRAW ou CHANGE
    
-   Reorganização de Estados de Pagamento para uma estrutura apartada
    
-   Criação de uma estrutura para detalhamento de campos ou regras extensas (dropReason)
    

FAQ PCM

Alteração

Revisão do conteúdo

Ajustes nas respostas desatualizadas

Página desatualizada

Conceitos e respostas ajustados

Alteração no dropReason

Alteração

Inclusão de enum

Incluído o enum CREDENTIAL\_UNAVAILABLE

enum do dropReason = NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH, NO\_CREDENTIAL, NONE

-   enum do dropReason = NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH, NO\_CREDENTIAL, NONE, CREDENTIAL\_UNAVAILABLE
    
-   Página dedicada às novas regras do dropReason
    

Refinamento da regra de obrigatoriedade do campo recurringConsentId

Alteração

Ajuste na regra de obrigatoriedade do recurringConsentId

Alteração nos endpoints / statusCode

Todos os statusCode para os endpoints:

-   /open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}
    
-   /open-banking/automatic-payments/v_x_/pix/recurring-payments
    
-   /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}
    
-   /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry
    

-   Endpoint /open-banking/automatic-payments/v2/recurring-consents - obrigatório para POST e statusCode exceto 4xx e 5xx
    
-   Endpoint /open-banking/automatic-payments/v2/recurring-consents/{recurringConsentId} - obrigatório para GET ou PATCH para qualquer statusCode
    
-   Endpoints /open-banking/automatic-payments/v2/pix/recurring-payments, /open-banking/automatic-payments/v2/pix/recurring-payments/{recurringPaymentId} e  
    /open-banking/automatic-payments/v2/pix/recurring-payments/{originalRecurringPaymentId}/retry - obrigatório para POST, GET ou PATCH para qualquer statusCode
    

18002026B

**Data da release:** 11/06/2026

**Data do Informa:** 11/06/2026

**Número do Informa:** 906

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Novos endpoints aceitos pela PCM

Inclusão

Inclusão de novos endpoints da API de Pagamentos

Endpoints incluídos:

-   /open-banking/payments/v5/consents
    
-   /open-banking/payments/v5/consents/{consentId}
    
-   /open-banking/payments/v5/consents/{consentId}/pix/payments
    
-   /open-banking/payments/v5/pix/payments
    
-   /open-banking/payments/v5/pix/payments/{paymentId}
    

Somente endpoints da v4 da API de Pagamentos

Endpoints das v4 e v5 da API de Pagamentos

Dados Abertos - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Opendata API e quais campos são retornados no response
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    
-   Inclusão da coluna “Regras de Preenchimento”
    

Tabela com campos misturados entre campos de POST e RESPONSE da PCM, falta da regra de preenchimento

Tabelas separadas para campos que devem ser enviados via POST, com regra de preenchimento e campos retornados em RESPONSE, dando clareza do contexto de cada campo

Alteração

processTimespan

-   Alteração do exemplo para refletir de forma correta o valor esperado
    
-   Alteração da definição
    

120

Tempo em milissegundos inteiros decorrido desde o registro do timestamp até a chegada do primeiro byte da resposta do server.

120.000000

Tempo em milissegundos inteiros decorrido desde o recebimento do request até o momento imediatamente anterior ao envio do primeiro byte da resposta.

Inclusão

statusCode

Inclusão de regra de preenchimento

Sem regra de preenchimento

No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server).

Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor.

Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231.

Inclusão

endpoint

Inclusão da regra de preenchimento

Sem regra de preenchimento

Identificação do Endpoint: Deve ser preenchido com o identificador padronizado do endpoint, conforme uma lista (ENUM) predefinida.Não usar o caminho real: É fundamental NÃO utilizar o caminho completo da requisição original, que inclui dados variáveis (ex: IDs).  
Exemplo: Se a requisição foi para /open-banking/credit-cards-accounts/v1/accounts/123456789/transactions, o valor a ser enviado no endpoint deve ser /open-banking/credit-cards-accounts/v1/accounts/{creditCardAccountId}/transactions. O dado real 123456789 não deve ser enviado no campo endpoint

Dados Abertos - Obrigatoriedade de additionalInfo

Exclusão

tokenId

Remoção do campo tokenId, pois o mesmo não existe dentro do contexto de Dados Abertos

tokenId declarado como um campo obrigatório para Dados Abertos

tokenId removido da tabela

Alteração

Versões das APIs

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
        

-   Atendimento: v1
    
-   Previdência: v1
    
-   Seguros: v1
    
-   Títulos de Capitalização: v1
    
-   Produtos e Serviços v1
    

-   Atendimento: v2
    
-   Previdência: v2
    
-   Seguros: v2
    
-   Títulos de Capitalização: v2
    
-   Contas: v1
    
-   Cartão de Crédito: v1
    
-   Direitos Creditórios Descontados: v1
    
-   Empréstimos: v1
    
-   Financiamentos: v1
    
-   Adiantamento a Depositantes: v1
    

Dados Cadastrais e Transacionais - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Private API, quais campos são retornados no response e quais são adicionais ao método GET
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    

Tabela com campos misturados entre campos de POST, GET e RESPONSE da PCM

Tabelas separadas para campos que devem ser enviados via POST, campos retornados em RESPONSE e em GET, dando clareza do contexto de cada campo

Alteração

clientSSId

Correção nas roles obrigatórias, o correto é somente CLIENT

CLIENT / SERVER

CLIENT

Alteração

processTimespan

Alteração do exemplo para refletir de forma correta o valor esperado

120

120.000000

Alteração

statusCode

Maior esclarecimento na regra de preenchimento

Para informações adicionais, por favor consulte Reporte - Área do Desenvolvedor - Open Finance Brasil - Área do Desenvolvedor

No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server).

Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor.

Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231.

Dados Cadastrais e Transacionais - Obrigatoriedade de additionalInfo

Alteração

Consentimento - journeyIsLinked

Alteração na regra de preenchimento

Deve ser preenchido com a string obtida no campo journey.isLinked, após a chamada inicial na API “POST /consents” se o parâmetro isLinked estiver preenchido na requisição no contexto de Jornada Otimizada

**Não deve ser reportado o campo journeyIsLinked ou journeyLinkId quando:**

-   O consentimento for criado fora do contexto de Jornada Otimizada, ou seja, quando não houver indicação de journey.isLinked=true no payload da criação do consentimento
    
-   O consentimento for do tipo convencional (ex.: consents isolados, enrollments isolados, recurring-consents isolados), sem vínculo com outro consentimento
    

Nestes casos, a transmissora/detentora deve omitir os campos journeyIsLinked e journeyLinkId no reporte à PCM

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.isLinked”, retornado após a chamada inicial na API “POST /consent” (Pagamentos Automáticos) ou “POST /enrollments” (Jornada Sem Redirecionamento) em caso de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE.

Alteração

Recursos - statusSummary

Alteração na regra de preenchimento

Sumarização da quantidade por ENUM observado em _data.status_

Sumarização da quantidade por ENUM observado em data.status  
Obrigatório para PF e PJ

Pagamentos - Dados Relativos a Estados de Pagamento (Definição do Produto)

Alteração

paymentList

Correção da descrição do campo paymentList, dando maior clareza quanto ao seu escopo

Lista de dados de pagamentos com agendamento recorrentes.

Lista de dados de pagamentos com agendamento imediatos, agendados ou recorrentes.

Alteração

eventDateTime

Complemento da descrição do campo eventDateTime, incluindo o escopo de agendamento aos demais estados

Data e hora associada a mudança de estados finais reportados abaixo, como liquidação, rejeição ou cancelamento. Formato AAAA-MM-DD hh:mm:ss reportado em UTC 0

Data e hora associada à mudança de estados reportados abaixo, como agendamento, liquidação, rejeição ou cancelamento. Formato AAAA-MM-DD hh:mm:ss reportado em UTC 0

Alteração

Regra de Validação – paymentId

Complemento da regra de validação da quantidade de paymentIds distintos para um mesmo consentId, passando a validar também a data do último pagamento

Para _paymentType_ RECURRENT, validar que não há mais de 60 _paymentIds_ por _consentId._ Se houverem mais de 60, ingerir e criticar

Para _paymentType_ RECURRENT, validar que não há mais de 60 _paymentIds_ por _consentId_s, independentemente do modelo de recorrência definido no consentimento. A data do último pagamento agendado não pode ultrapassar o correspondente dia e mês do segundo ano subsequente à data de criação do consentimento (Ex.: consentimento criado em 15/03/2026 admite agendamentos até 15/03/2028)_._ Se houverem mais de 60 ou a data do último pagamento não estiver de acordo com a regra, ingerir e criticar.

Pagamentos - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Private API, quais campos são retornados no response e quais são adicionais ao método GET
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    

Tabela com campos misturados entre campos de POST, GET e REPONSE da PCM

Tabelas separadas para campos que devem ser enviados via POST, campos retornados em RESPONSE e em GET, dando clareza do contexto de cada campo

Alteração

clientSSId

Correção nas roles obrigatórias, o correto é somente CLIENT

CLIENT / SERVER

CLIENT

Alteração

processTimespan

Alteração do exemplo para refletir de forma correta o valor esperado

120

120.000000

Alteração

statusCode

Maior esclarecimento na regra de preenchimento

Para informações adicionais, por favor consulte Reporte - Área do Desenvolvedor - Open Finance Brasil - Área do Desenvolvedor

No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server).

Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor.

Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231.

Pagamentos - Obrigatoriedade de additionalInfo

Inclusão

Iniciação de Pagamentos - paymentList

Inclusão de regra de preenchimento para dar maior clareza da regra do campo

Sem regra de preenchimento

Deve ser enviado obrigatoriamente para os tipos de pagamento (paymentType) IMMEDIATE, SCHEDULED e RECURRENT, mesmo que a lista contenha apenas um item. Para o mesmo consentId não podem ser reportados nesta lista mais do que 60 paymentId.

Inclusão

Iniciação de Pagamentos - paymentType

Inclusão de regra de preenchimento específica para a v5 de pagamentos

Sem regra de preenchimento para v5

-   Se /data/payment/details/purpose = IMMEDIATE, paymentType = IMMEDIATE
    
-   Se /data/payment/details/purpose = SINGLE\_SCHEDULED, paymentType = SCHEDULED
    
-   Se /data/payment/details/purpose = RECURRENT\_SCHEDULED, paymentType = RECURRENT
    
-   Se /data/payment/details/purpose = WITHDRAW, paymentType = WITHDRAW
    
-   Se /data/payment/details/purpose = CHANGE, paymentType = CHANGE
    

Inclusão

Iniciação de Pagamentos - localInstrument

Inclusão de domínio

DICT, INIC, MANU, QRDN, QRES, AUTO

DICT, INIC, MANU, QRDN, QRES, AUTO, APDN, APES

Inclusão

Iniciação de Pagamentos - rejectionReasonCode

Inclusão de domínio

Lista de rejectionReasonCode antes da v5 de Pagamentos

Lista de rejectionReasonCode com os novos motivos de rejeição:  
AUTENTICACAO\_DIVERGENTE​

-   CHAVE\_PIX\_DIVERGENTE\_AGENDAMENTO\_LIQUIDACAO
    
-   CONTA\_NAO\_PERMITE\_PAGAMENTO
    
-   QRCODE\_INVALIDO
    
-   PERMISSAO\_INSUFICIENTE
    

Inclusão

Iniciação de Pagamentos - errorCodes

Inclusão de domínio

Lista de errorCodes antes da v5 de Pagamentos

Lista de errorCodes com o novo erro:

-   PROPOSITO\_INVALIDO
    

Exclusão

Jornada Sem Redirecionamento

Remoção da versão v1 da API nos endpoints válidos

Endpoints da v1 da API sendo apresentados como válidos

Somente endpoints da v2 são válidos

Inclusão

Jornada Sem Redirecionamento - authenticatorAttachment

Incluído o domínio do campo

Sem domínio declarado

platform, cross-platform

Inclusão

Jornada Sem Redirecionamento - platform

Incluído o domínio do campo

Sem domínio declarado

ANDROID, BROWSER, CROSS\_PLATFORM, IOS

Inclusão

Jornada Sem Redirecionamento - revocationReasonCode

Incluída a regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a mesma string obtida no ".data.cancellation.reason.revocationReason". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Dever ser enviado quando o status for REVOKED

Inclusão

Jornada Sem Redirecionamento - tokenId

Incluído o endpoint /open-banking/enrollments/v2/recurring-consents/{recurringConsentId}/authorise

/open-banking/enrollments/v_x_/enrollments  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-registration-options  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-registration  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-sign-options  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/risk-signals  
/open-banking/enrollments/v_x_/consents/{consentId}/authorise  
/open-banking/enrollments/v_x_/recurring-consents/{recurringConsentId}/authorise  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{originalRecurringPaymentId}/retry

/open-banking/enrollments/v_x_/enrollments  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-registration-options  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-registration  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/fido-sign-options  
/open-banking/enrollments/v_x_/enrollments/{enrollmentId}/risk-signals  
/open-banking/enrollments/v_x_/consents/{consentId}/authorise  
/open-banking/enrollments/v_x_/recurring-consents/{recurringConsentId}/authorise  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{originalRecurringPaymentId}/retry  
/open-banking/enrollments/v2/recurring-consents/{recurringConsentId}/authorise

Alteração

Jornada Sem Redirecionamento - journeyIsLinked

Alteração da regra de preenchimento

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.isLinked”, retornado após a chamada inicial na API “POST /enrollments” em caso de Jornada Otimizada

Deve ser preenchido com a string obtida no campo journey.isLinked, após a chamada inicial na API “POST /consents” se o parâmetro isLinked estiver preenchido na requisição no contexto de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE.

Alteração

Jornada Sem Redirecionamento - journeyLinkId

Complemento da regra de preenchimento

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.linkId”, retornado após a chamada inicial na API “POST /enrollments” em caso de Jornada Otimizada.

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.linkId”, retornado após a chamada inicial na API “POST /enrollments” em caso de Jornada Otimizada.  
Deve ser enviado se journeyIsLinked for TRUE

Alteração

Pagamentos Automáticos - authorisationFlow

Ajuste na descrição do campo

Identifica o fluxo de autorização em que um pagamento ou operação foi solicitado

Identifica o fluxo de autorização em que um pagamento ou operação foi solicitado. Descreve como o autenticador (por exemplo, um dispositivo FIDO) está anexado ao cliente que realiza a autenticação (ex: platform para autenticadores integrados como Face ID ou cross-platform para chaves de segurança USB).

Alteração

Pagamentos Automáticos - errorCodes

Correção do campo, estava duplicado. Foi dividido em regras para statusCode 422 e statusCode 4xx / 5xx exceto 422, a exemplo de Iniciação de Pagamentos

Linhas duplicadas para errorCodes

Linhas separadas em 422 e demais erros, a exemplo da Iniciação de Pagamentos

Inclusão

Pagamentos Automáticos - interval

Incluído domínio do campo

Sem domínio delcarado

SEMANAL, MENSAL, TRIMESTRAL, SEMESTRAL, ANUAL

Inclusão

Pagamentos Automáticos - isRetryAccepted

Incluído domínio do campo

Sem domínio delcarado

TRUE, FALSE

Alteração

Pagamentos Automáticos - originalRecurringPaymentId

Complemento da regra de preenchimento

Preencher com o valor do campo ".data.originalRecurringPaymentId"  
Deve ser preenchido quando paymentType for AUTOMATIC

Preencher com o valor do campo ".data.originalRecurringPaymentId"  
Para os endpoints /open-banking/automatic-payments/v_x_/pix/recurring-payments e /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}, métodos GET e PATCH, a informação só deve ser enviada se retornado no response da API.  
Deve ser preenchido quando paymentType for AUTOMATIC

Inclusão

Pagamentos Automáticos - originalRecurringPaymentId

Inclusão do endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry

/open-banking/automatic-payments/v_x_/pix/recurring-payments  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}

/open-banking/automatic-payments/v_x_/pix/recurring-payments  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}  
/open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry

Alteração

Pagamentos Automáticos - paymentReference

Complementada a regra de preehchimento

Preencher com o valor do campo ".data.paymentReference"

Deve ser preenchido quando paymentType for AUTOMATIC

Preencher com o valor do campo "paymentReference"  
Campo de preenchimento obrigatório caso seja um pagamento de Pix automático e deve ser enviado para critérios de coleta de métricas do ecossistema. Caso essa regra não seja respeitada, a instituição detentora da conta deve retornar um erro HTTP 422 com o código DETALHE\_PAGAMENTO\_INVALIDO.  
Deve ser preenchido quando paymentType for AUTOMATIC

Alteração

Pagamentos Automáticos - paymentType

Complementada a regra de preehchimento

Identifica o modo de pagamento acionado no consentimento e deve ser preenchido de acordo com o campo ".data.recurringConfiguration/oneOf"

**IMMEDIATE**: Pix sem configuração de agendamento  
**SCHEDULED**: Pix com configuração de agendamento  
**RECURRENT**: Pix com agendamento e recorrência  
**SWEEPING**: Chamadas de pagamentos inteligentes  
**AUTOMATIC**: Pagamentos automáticos

Identifica o modo de pagamento acionado no consentimento e deve ser preenchido de acordo com o campo ".data.recurringConfiguration/oneOf"

**IMMEDIATE**: Pix sem configuração de agendamento  
**SCHEDULED**: Pix com configuração de agendamento  
**RECURRENT**: Pix com agendamento e recorrência  
**SWEEPING**: Chamadas de pagamentos inteligentes  
**AUTOMATIC**: Pagamentos automáticos  
**WITHDRAW:** PIX Saque  
**CHANGE:** PIX Troco

Alteração / Inclusão

Pagamentos Automáticos - recurringConsentId

Ajustada a descrição, incluída a regra de preenchimento e o endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry

-   O consentId é o identificador único do consentimento e deverá ser um URN - Uniform Resource Name.
    
-   /open-banking/automatic-payments/v_x_/recurring-consents  
    /open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}
    

-   Identificador único do consentimento de longa duração criado para a iniciação de pagamento solicitada
    
-   Preencher com o valor do campo ".data.recurringConsentId"​
    
-   /open-banking/automatic-payments/v_x_/recurring-consents  
    /open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}  
    /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry
    

Alteração

Pagamentos Automáticos - recurringPaymentDate

Complementada a descrição

Data em que o pagamento será realizado

Data em que o pagamento será realizado no formato timezone UTC-3 (UTC time format)

Alteração / Inclusão

Pagamentos Automáticos - recurringPaymentId

Ajustadas a descrição e a regra de preenchimento, incluído padrão do campo e o endpoint endpoint /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry

-   Contagem de acionamentos feitos no pagamento​
    
-   Para Pagamentos v4: Preencher com o valor do campo "/data/paymentId"  
    Para Pagamentos Automáticos v2: Preencher com o valor do campo "/data/recurringPaymentId"​
    
-   /open-banking/automatic-payments/v_x_/pix/recurring-payments  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}
    

-   Código ou identificador único informado pela instituição detentora da conta para representar a iniciação de pagamento.
    
-   Preencher com o valor do campo ".data.recurringPaymentId"​
    
-   ^\[a-zA-Z0-9\]\[a-zA-Z0-9\\-\]{0,99}$
    
-   /open-banking/automatic-payments/v_x_/pix/recurring-payments  
    /open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}  
    /open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry
    

Alteração

Pagamentos Automáticos - referenceStartDate

Ajustada a descrição

Data prevista para o início do ciclo de cobrança dos pagamentos associados à recorrência

Data prevista para o início do ciclo de cobrança dos pagamentos associados à recorrência. Trata-se de uma string com data conforme especificação RFC-3339, seguindo o horário de Brasília (UTC-3). O pagamento inicial avulso, declarado no objeto firstPayment do consentimento, não está sujeito a essa data

Inclusão

Pagamentos Automáticos - rejectedBy

Incluída a regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a mesma string obtida no ".data.rejection.rejectedBy". Obrigatório somente quando o status for RJCT ou REJECTED

Inclusão

Pagamentos Automáticos - rejectedFrom

Incluída a regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a mesma string obtida no ".data.rejection.rejectedFrom". Obrigatório somente quando o status for RJCT ou REJECTED

Alteração

Pagamentos Automáticos - rejectionReasonCode

Complementada a regra de preenchimento

Deve ser preenchido com a mesma string obtida no ".data.rejectionReason.code". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista

Deve ser preenchido com a mesma string obtida no ".data.rejectionReason.code". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista  
Obrigatório somente quando o status for RJCT ou REJECTED

Inclusão

Pagamentos Automáticos - rejectionReasonDetail

Inclusão na regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a mesma string obtida no ".data.rejectionReason.detail". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Obrigatório somente quando o status for RJCT ou REJECTED

Inclusão

Pagamentos Automáticos - revocationReasonCode

Inclusão na regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a string obtida no campo ".data.revocation.reason.code". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista  
Obrigatório somente quando o status for REVOKED

Inclusão

Pagamentos Automáticos - revocationReasonDetail

Inclusão na regra de preenchimento

Sem regra de preenchimento

Deve ser preenchido com a string obtida no campo ".data.revocation.reason.detail". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista. Obrigatório somente quando o status for REVOKED

Inclusão

Pagamentos Automáticos - status

Inclusão do endpoint _/open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry_

/open-banking/automatic-payments/v_x_/pix/recurring-payments  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}  
/open-banking/automatic-payments/v_x_/recurring-consents  
/open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}

/open-banking/automatic-payments/vx/pix/recurring-payments  
/open-banking/automatic-payments/vx/pix/recurring-payments/{recurringPaymentId}  
/open-banking/automatic-payments/vx/recurring-consents  
/open-banking/automatic-payments/vx/recurring-consents/{recurringConsentId}  
/open-banking/automatic-payments/vx/pix​/recurring-payments​/{originalRecurringPaymentId}​/retry

Inclusão

Pagamentos Automáticos - tokenId

Inclusão do endpoint _/open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry_

/open-banking/automatic-payments/v_x_/recurring-consents  
/open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}  
/open-banking/automatic-payments/v_x_/pix/recurring-payments  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}

/open-banking/automatic-payments/v_x_/recurring-consents  
/open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}  
/open-banking/automatic-payments/v_x_/pix/recurring-payments  
/open-banking/automatic-payments/v_x_/pix/recurring-payments/{recurringPaymentId}  
/open-banking/automatic-payments/vx/pix/recurring-payments/{originalRecurringPaymentId}/retry

Jornada Otimizada

Alteração

journeyIsLinked

Alteração da regra de preenchimento

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.isLinked”, retornado após a chamada inicial na API “POST /enrollments” em caso de Jornada Otimizada.

Deve ser preenchido com a string obtida no campo journey.isLinked, após a chamada inicial na API “POST /enrollments” se o parâmetro isLinked estiver preenchido na requisição no contexto de Jornada Otimizada. Em casos em que a informação não está disponível espera-se o envio do valor FALSE.

Alteração

journeyLinkId

Complementada a regra de preenchimento

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.i sLinked”, retornado após a chamada inicial na API “POST /consent” em caso de Jornada Otimizada

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.linkId”, retornado após a chamada inicial na API “POST /enrollments” em caso de Jornada Otimizada  
Deve ser enviado se journeyIsLinked for TRUE

Alteração

Exceções de reporte

Removida a exceção de reporte e incluída uma observação importante em seu lugar

-   Não deve ser reportado o campo journeyIsLinked ou journeyLinkId quando:
    
    -   O consentimento for criado fora do contexto de Jornada Otimizada, ou seja, quando não houver indicação de journey.isLinked=true no payload da criação do consentimento
        
    -   O consentimento for do tipo convencional (ex.: consents isolados, enrollments isolados, recurring-consents isolados), sem vínculo com outro consentimento
        
-   Nestes casos, a transmissora/detentora deve omitir os campos journeyIsLinked e journeyLinkId no reporte à PCM
    

Para estes endpoints os campos journeyIsLinked e journeyLinkId devem ser preenchidos. Caso se trate de uma Jornada Otimizada, em jjourneyIsLinked enviar TRUE; caso contrário, enviar FALSE. O campo jounryLinkId deve ser enviado caso journeyIsLinked seja TRUE.

Portabilidade de Crédito - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Opendata API e quais campos são retornados no response
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    

Tabela com campos misturados entre campos de POST, GET e REPONSE da PCM

Tabelas separadas para campos que devem ser enviados via POST, campos retornados em RESPONSE e em GET, dando clareza do contexto de cada campo

Alteração

processTimespan

Alteração do exemplo para refletir de forma correta o valor esperado

120

120.000000

Alteração

statusCode

Maior esclarecimento na regra de preenchimento

Para informações adicionais, por favor consulte Reporte - Área do Desenvolvedor - Open Finance Brasil - Área do Desenvolvedor

No contexto operacional do Open Finance, de acordo com a definição de governança, a instituição consumidora (Client) deve aguardar até 15 segundos pela resposta da instituição provedora (Server).

Caso esse período seja atingido ou excedido (≥ 15 segundos) sem resposta, a instituição consumidora pode, por decisão própria e para preservar a experiência do usuário, encerrar a conexão. Nessa situação, o evento deve ser reportado com status code 408, caracterizando timeout na interação, ainda que a interrupção tenha sido iniciada pelo lado consumidor.

Por sua vez, quando a instituição estiver atuando como provedora (Server) e encerrar a conexão por não ter recebido a requisição completa dentro do tempo esperado, também deverá reportar status code 408, em conformidade com a RFC 7231.

Hybrid Flow - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

-   Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Hybrid Flow API e quais campos são retornados no response
    
-   Remoção da coluna “Métodos” para evitar conflito com a reestruturação da página
    

Tabela com campos misturados entre campos de POST e RESPONSE da PCM

Tabelas separadas para campos que devem ser enviados via POST e campos retornados em RESPONSE, dando clareza do contexto de cada campo

Segurança - Campos Obrigatórios e Opcionais

Inclusão

Criação da página

Criação da página de campos obrigatórios e opcionais de Segurança

Página não existente

Página criada com os campos obrigatórios e opcionais de Segurança

Segurança - Obrigatoriedade de additionalInfo

Alteração

consentId

Complementada a regra de preenchimento

Deve ser preenchido com a mesma string obtida no campo .data.consentId retornado após a chamada inicial na API "POST /consent

Deve ser preenchido com a mesma string obtida no campo .data.consentId retornado após a chamada inicial na API "POST /consent”. \*Ao reportar o uso de um endpoint /token, o identificador único de consentimento só será reportado nos casos em que "grant\_type" é do tipo "authorization\_code" ou do tipo "refresh\_token"

Alteração

grantType

Complementada a regra de preenchimento

Deve ser preenchido com a mesma string enviada no campo ".grant\_type "​

Deve ser preenchido com a mesma string enviada no campo ".grant\_type "​  
**AUTHORIZATION\_CODE:** Utilizado na autorização de acesso a um recurso por meio de login de usuário  
**REFRESH\_TOKEN:** Utilizado para obter um novo token de acesso quando o token anterior expira  
**CLIENT\_CREDENTIALS:** Utilizado na autorização de acesso entre aplicações onde não há a figura do usuário

Alteração

webhookEnable

Correção na regra de preenchimento; não deve ser enviado um valor booleano TRUE ou FALSE, mas sim uma string contendo ou TRUE ou FALSE.

Valor booleano

Valor string

Estoque de Consentimentos - Campos Obrigatórios e Opcionais

Alteração

Reestruturação da página

Reestruturação da página, dando clareza dos campos que devem ser enviados no método POST da Consents API e quais campos são retornados no response

Tabela com campos misturados entre campos de POST e RESPONSE da PCM

Tabelas separadas para campos que devem ser enviados via POST e campos retornados em RESPONSE, dando clareza do contexto de cada campo

Notificações via ticket

Alteração

SLA de envio 99%

Maior clareza na referência do percentual de SLA

perc\_sla: percentual calculado do SLA

perc\_sla\_metodo\_endpoint: percentual calculado do SLA por método e endpoint

Alteração

Comportamento e Qualidade Estados de Pagamentos

Revisão e alteração das regras de validação

Regras removidas:

-   Não encontrado schedule para pagamento agendado/recorrente no endpoint de consentimentos
    
-   Tipo de pagamento IMMEDIATE / SWEEPING incompatível com agendamento
    
-   Tipo de pagamento SCHEDULED só pode ter tipo de agendamento single
    
-   Tipo de pagamento RECURRENT não pode ter tipo de agendamento single
    
-   Última parcela vigente não reportada em estados de pagamento
    

Regras alteradas:

-   paymentId não encontrado em estados de pagamento
    
-   Último estado de pagamento informado inconsistente: Exceto se a parcela ainda não venceu, nem foi cancelada, obrigatoriamente o último estado de pagamento deve ser ACSC, RJCT ou CANC.
    

Regras alteradas:

-   paymentId / recurringPaymentId não encontrado em estados de pagamento
    
-   Último estado de pagamento informado inconsistente: Dentre os status ACSC, RJCT e CANC, o último status do Pagamento não deve ser diferente do informado no Estado de Pagamento.
    

Nova regra:

-   Ausência de status SCHD em Estados de Pagamento: Caso o pagamento não tenha sido rejeitado ou cancelado, deve haver obrigatoriamente um Estado de Pagamento SCHD
    

Regras de Validação (geral)

Alteração

Campos alterados em cada produto

Ajuste nas regras de validação para refletir todas as mudanças pontuadas nesta release

Regras antigas

Regras ajustadas

Regras de descarte (gera)

Alteração

Regras de descartes de todos os produtos

Regras de descarte atualizadas com os motivos de descarte dos últimos 8 meses

Regras de descarte até 08/2025

Regras de descarte até 04/2026

Swagger

Alteração

Campos alterados em cada produto

Ajuste no swagger para refletir todas as mudanças pontuadas nesta release

Swagger destaulizado

Swagger atualizado

18002026A

**Data da release:** 17/03/2026

**Data do Informa:** 11/03/2026

**Número do Informa:** 859 / 860 / 867

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Inclusão de novo endpoint para Portabilidade de Crédito

Inclusão

Novo endpoint /credit-operations/{contractId}/portability-eligibility ingerido pela PCM

Ingestão e monitoramento do novo endpoint /credit-operations/{contractId}/portability-eligibility de Portabilidade de Crédito

Endpoint não monitorado pela PCM

Endpoint sendo monitorado pela PCM

Inclusão na documentação do endpoint /credit-operations/{contractId}/portability-eligibility da Portabilidade de Crédito

Inclusão

Inclusão do endpoint na validação dos campos de Portabildiade de Crédito

Inclusão do endpoint na validação dos campos:

-   clientOrgId
    
-   clientSSId
    
-   consentId
    
-   correlationId
    
-   endpoint
    
-   endpointUriPrefix
    
-   errorCode
    
-   fapiInteractionId
    
-   httpMethod
    
-   serverOrgId
    
-   statusCode
    
-   timestamp
    

Validação dos campos não consideravam o novo endpoint.

Documentação das regras de validação atualizada com o novo endpoint

Criação do fluxo fresh (/token-fresh), que sempre gera um token novo, ignorando qualquer token em cache para leitura.

Inclusão

Inclusão de novo fluxo para obtenção de token

É possível utilizar o fluxo fresh, ficando a cargo das instituições o comportamento mais adequado a cada situação.

`<endereço de autenticação conforme ambiente>/token-fresh/`

O fluxo fresh sempre gera um token novo, ignorando qualquer token em cache para leitura. Após a leitura, salva esse token em cache.

O comportamento desse endpoint é:

-   Ao chamar o endpoint fresh, o sistema **não reutiliza** token de cache existente.
    
-   O sistema chama o provedor de autenticação e obtém **um token novo**.
    
-   Em seguida, esse token novo **também é gravado no cache**.
    
-   Depois disso, uma chamada ao endpoint `/token` pode retornar esse token recém-gerado, desde que ele ainda esteja válido.
    

Em resumo: **fresh ignora cache na entrada, mas alimenta cache na saída**.

Para a maioria das requisições, o uso de **token em cache continua sendo o comportamento padrão**, trazendo:

-   menor latência
    
-   menos chamadas externas
    
-   melhor escalabilidade do sistema
    

Isso mantém o sistema **rápido e eficiente para uso cotidiano**.

Não era possível gerar um novo token, sendo obrigatório sempre a utilização do token em cache

Possibilidade de geração de novo token que ignora o que está armazenado em cache

Envio dos tickets de validação - comportamento e qualidade de Estados de Pagamento, onde é feita a verificação entre a parametrização dos pagamentos realizada através da API Private, nos reportes de Pagamentos, e seus respectivos estados enviados através da API Payment Status.

Inclusão

Emissão de novo ticket de validação dos dados referentes aos Estados de Pagamento

As regras de validação podem ser encontradas em: Comportamento e Qualidade Pagamentos x Estados de Pagamento - EP

Integração entre os reportes de pagamento e seus respectivos estados sem monitoramento

Criação das regras de validação e emissão de tickets correspondentes

Obrigatoriedade de additionalInfo de Pagamantos Automáticos

Alteração

Remoção do campo consentId e inclusão do recurringConsentId na tabela de additionalInfo de Pagamentos Automáticos

Explicitação da obrigatoriedade de envio do campo recurringConsentId em pagamentos automáticos, em substituição ao consentId.

Dados de consentimento dos reportes sendo recebidos no additionalInfo consentId

Dados de consentimento dos reportes sendo recebidos no additionalInfo recurringConsentId

Unificação das tabelas de additionalInfo dos produtos Pagamentos Automáticos e Exclusivo PIX Automático

Alteração

Unificação das tabelas de regras de validação

Com a desativação da v1 de Pagamentos Automáticos fez-se necessária a unificação das tabelas, visto que a divisão estava sendo mantida única e exclusivamente para manter o histórico de regras de validação da v1 e as regras de PIX Automático da v2.

Tabelas de campos additionalInfo de Pagamentos Automáticos e PIX Automáticos distintas

Tabela unificada sob o nome de additionalInfo de Pagamentos Automáticos

18002025D

**Data da release:** 17/11/2025

**Data do Informa:** 18/11/2025

**Número do Informa:** 815 / 823

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Reestruturação da documentação da PCM, reorganizando os itens por contexto

Alteração

Reorganização da estrutura da árvore

Principais benefícios:

-   Organização dos itens por contexto, de forma que siga uma jornada de construção e entendimento dentro do contexto da PCM.
    

Itens “soltos” dentro da estrutura da PCM, unificação de itens por tipo (validação, addinfo, descartes) e não por contexto.

Criação de árvores de contexto que mostrem o contexto da PCM dentro de um fluxo.

Inclusão da documentação das regras de descarte de Portabilidade de Crédito

Inclusão

Disponibilização das regras de descarte de Portabilidade de Crédito

As regras de descarte de reportes de Portabilidade de Crédito não estavam documentadas.

Regras de descarte de reportes de Portabilidade de Crédito não documentadas.

Documentação das regras de descarte de reportes de Portabilidade de Crédito.

Ajustes na documentação de campos obrigatórios e opcionais de Portabilidade de Crédito

Alteração

Inclusões, exclusões e adequações dos campos da Portabilidade de Crédito na PCM

-   Inclusão de http code e endpoints/versões
    
-   Adequação da obrigatoriedade de envio de acordo com o statusCode
    
-   Inclusão dos campos creationDateTime, consentId e errorCode
    
-   Remoção dos campos originalContractTerm, propositionTerm e contractId
    
-   Ajustes nas regras de preenchimento para tornar mais claro a origem do dado
    

Tabela de campos obrigatórios e opcionais não aderentes às alterações realizadas no produto

Tabela de campos obrigatórios e opcionais alinhado com as últimas atualizações do produto

Revisão nas regras de descarte de reportes de Portabilidade de Crédito

Alteração

Regras de descarte de reportes de Portabilidade de Crédito

-   Retirada a obrigatoriedade dos campos portabilityId, creationDateTime e creditPortabilityStatus para casos de statusCode 4xx e 5xx
    
-   Retirada a validação de enum do campo rejectionReason (será validado dentro do processo de aferição de qualidade dos reportes)
    

Reportes sendo descartados indevidamente

Regras de descarte ajustadas

Descarte indevido de reportes de Estados de Pagamento

Alteração

Ajuste no enum do campo paymentType na validação da ingestão da PCM

Correção de um erro que estava descartando indevidamente reportes de Estados de Pagamento no campo paymentType (SCHEDULED)

Rejeitando paymentType do tipo SCHEDULED

Crítica ajustada para aceitar corretamente

Descarte indevido de reportes de Dados Cadastrais e Transacionais

Alteração

Ajuste do tipo do campo statusSummary e seus subitens

Correção de um erro que estava descartando indevidamente reportes de Dados Cadastrais e Transacionais no additionalInfo statusSummary

Rejeitando statusSummary (enviando string, correto número)

Ajustada a regra do statusSummary (aceitando string)

Jornada Sem Redirecionamento - enums

Alteração

Inclusão de enums dos campos errorCodes e rejectionReasonCode

-   Inclusão de novos errorCodes:
    
    -   ORIGEM\_FIDO\_INVALIDA no POST /consents/{consentId}/authorise
        
    -   MAXIMO\_CHALLENGES\_ATINGIDO no POST /enrollments/{enrollmentId}/fido-registration-options
        
    -   PERMISSAO\_INVALIDA\_VINCULO\_CONSENTIMENTO em /enrollments/{enrollmentId}/fido-sign-options
        
-   Inclusão de novo rejectionReasonCode:
    
    -   REJEITADO\_TITULARIDADE\_DIVERGENTE no GET /enrollments/enrollmentId
        

Não existente

Novos enums adicionados na documentação funcional e nos critérios de aberturas de ticket de qualidade de dados e dashboard de monitoramento operacional

Jornada Sem Redirecionamento - novo endpoint

Inclusão

Novo endpoint ingerido pela PCM

Novo endpoint para autorização de consentimentos recorrentes de PIX Automático:

-   /recurring-consents/{recurringConsentId}/authorise
    

Não existente

Novo endpoint sendo ingerido pela PCM

PIX Automático - enums

Alteração

Inclusão e exclusção de enums dos campos localInstrument, errorCodes e rejectionReasonCode

-   Inclusão de novo localInstrument:
    
    -   AUTO em GET /pix/payments/{recurringPaymentId} e PATCH /pix/payments/{recurringPaymentId}
        
-   Remoção de rejectionReasonCode:
    
    -   CONSENTIMENTO\_REVOGADO de POST/pix/recurring-payments, GET /pix/recurringpayments/{recurringPaymentId} e PATCH /pix/recurring-payments/{recurringPaymentId}
        
-   Remoção de errorCodes:
    
    -   DETALHE\_TENTATIVA\_INVALIDA e LIMITE\_TENTATIVAS\_EXCEDIDO de POST /pix/recurring-payments
        
-   Inclusão de novo rejectionReasonCode:
    
    -   FLUXO\_NAO\_SUPORTADO\_PRODUTO em POST /recurring-consents, GET /recurring-consents/{recurringConsentId} e PATCH /recurring-consents/{recurringConsentId}
        

Não existente

Novos enums adicionados na documentação funcional e nos critérios de aberturas de ticket de qualidade de dados e dashboard de monitoramento operacional

Novo additionalInfo tokenId em todas as APIs da PCM

Inclusão

Novo additionalInfo

Inclusão do additionalInfo tokenId nas APIs Private, Hybridflow e Open Data no papel CLIENT. Este campo atuará como um identificador único e criptograficamente seguro do token utilizado no consumo da API

Não existente

additionalInfo sendo ingerido pela PCM

Novo additionalInfo authorisationFlowIntent na API Private

Inclusão

Novo additionalInfo

Inclusão do additionalInfo authorisationFlowIntent, no reporte da etapa de solicitação de consentimento. O propósito principal deste campo é permitir a desambiguação e clara distinção entre as jornadas de pagamento que demandam ou não redirecionamento do usuário, já na etapa de provisionamento do consentimento

Não existente

additionalInfo sendo ingerido pela PCM

Novo additionalInfo recurringConsentId na API Private

Inclusão

Novo additionalInfo

Inclusão do additionalInfo recurringConsentId mutuamente exclusivo com consentId para o endpoint POST /enrollments/{enrollmentId}/fido-sign-options

Não existente

additionalInfo sendo ingerido pela PCM

Jornada Otimizada

Inclusão

Novos additionalInfo

Inclusão de additionalInfo para Jornada Otimizada:

-   Consentimentos: journeyIsLinked
    
-   JSR e PIX Automático: journeyIsLinked e journeyLinkId
    

Não existente

additionalInfo sendo ingerido pela PCM

Nova regra de descarte - timestamp

Inclusão

Nova regra de descarte em todas as APIs

Inclusão de regra de descarte para o campo timestamp:

-   Não permitir o recebimento de timestamp com data futura superior a 5 minutos da data de recebimento do reporte na PCM
    
    -   Não permitir o recebimento de timestamp fora do formato válido (YYYY-MM-DDTHH:mm:ss.sssZ)
        

Não existente

Reportes descartados que infrinjam a nova regra

Ajuste na formatação do campo "expires\_in"

Alteração

Ajuste no retorno do campo expires\_in

Ajuste na formatação do campo "expires\_in" no retorno de um novo token para envio doa dados da PCM

Retornando sempre o valor inicial, não o total restante

Retornando o total restante

18002025C

**Data da release:** 01/09/2025

**Data do Informa:** 22/08/2025

**Número do Informa:** 781

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Evolução da estrutura funcional na Área do Desenvolvedor, permitindo reorganizar, ampliar e evidenciar regras de Monitoramento Operacional.

Inclusão

Criação da documentação funcional

Principais benefícios e entregáveis:

-   Reorganização dos Campos Adicionais (Addinfos), unificando as informações em tabelas por Famílias de Produtos;
    
-   Criação de estrutura contendo as regras de descartes, qualidade e pareamento de reportes, em aderência aos dados demonstrados no _Dashboar_d de Monitoramento Operacional e tickets emitidos;
    
-   Criação de página de _Changelog_, permitindo acompanhamento das mudanças na documentação.
    

Tabelas de additionalInfo espalhadas, regras não documentadas

Área de documentação funcional estruturada para comportar tabela unificada de additionalInfo e documentação de regras

Evolução da estrutura _Swagger_ no padrão Open API, disponível na Área do Desenvolvedor

Evolução

Disponibilização de novo swagger

Principais benefícios e entregáveis:

-   Acelerador de integrações, com a geração de docs (_Swagger_ UI/ReDoc), SDKs e stubs automaticamente, viabilizando a geração de contratos de testes;
    
-   Possibilidade de automação e validação de entradas/saídas com JSON _Schema_, mitigando riscos de quebras antes da publicação em produção;
    
-   Remoção de ambiguidades na escrita e fonte única para áreas e perfis envolvidos;
    
-   Acompanhamento do versionamento das mudanças;
    
-   Maior portabilidade e menor acoplamento, independentemente da linguagem/_framework_.
    

Swagger baseado na documentação OpenAPI

Swagger baseado na documentação APIDog

Portabilidade de Crédito

Alteração

Obrigatoriedade do campo portabilityId e lista de endpoints

-   Aprimoramento da documentação funcional na PCM;
    
-   Inclusão da obrigatoriedade de ingestão do campo PortabilityId em todos os _endpoints_ da API;
    
-   Atualização dos _endpoints_ aceitos.Endpoints aceitos pela PCM
    

portabilityId não era obrigatório em todos os endpoints; lista de endpoints aceitos pela PCM não apresentava os endpoints de Portabilidade de Crédito

portabilityId obrigatório em todos os endpoints; endpoints de Portabilidade de Crédito apresentados na lista de endpoints aceitos pela PCM

Novo campo Addinfo statusSummary, que permite o monitoramento da jornada de consentimentos para o público PJ, através do reporte pelos receptores de todos os estados observados na API _Resources._

Inclusão

Novo additionalInfo

![image-20250909-182537.png](images/image-20250909-182537.png)

Tabela de Obrigatoriedade de additionalInfo - Dados Cadastrais e Transacionais

Não existente

additionalInfo statusSummary incluído na API Resources

Novo campo Addinfo companyProfileInfo, que permite observar a Natureza Jurídica e Porte do Cliente PJ, através do reporte do lado cliente no consumo das APIs de consentimentos para recepção de dados cadastrais e de pagamentos.

Inclusão

Novo additionalInfo

![image-20250909-182618.png](images/image-20250909-182618.png)

Tabela de Obrigatoriedade de additionalInfo - Pagamentos

Tabela de Obrigatoriedade de additionalInfo - Dados Cadastrais e Transacionais

Não existente

additionalInfo _companyProfileInfo_ incluído na API Private para Pagamentos e Clientes

Novo _endpoint_ Path /pix/recurring-payments/{originalRecurringPaymentId}/retry de retentativas de pagamentos e Addinfo referencestartDate, para identificação da data prevista para início do ciclo de cobrança dos pagamentos associados à recorrência no Pix Automático.

Inclusão

Novo endpoint e additionalInfo

Endpoints aceitos pela PCM

![image-20250909-182831.png](images/image-20250909-182831.png)

Tabela de Obrigatoriedade de additionalInfo - Pagamentos

Não existente

endpoint _/pix/recurring-payments/{originalRecurringPaymentId}/retry_ incluído na lista de endpoints aceitos pela PCM; additionalInfo _referencestartDate_ incluído na API Private para Pagamentos

Novo _endpoint_ PATCH /consents/{consentId}/pix/payments, para consulta de recursos na API Pagamentos, a partir do identificador do consentimento.

Inclusão

Novo endpoint

Endpoints aceitos pela PCM

Não existente

endpoint _/consents/{consentId}/pix/payments_ incluído na lista de endpoints aceitos pela PCM

Novo Fluxo de Ingestão de Reportes para obtenção dos Estados de Pagamentos, com o objetivo de garantir a identificação precisa da liquidação, rejeição e outros estados de pagamentos.

Inclusão

Nova API

Dados Relativos aos Estados de Pagamento - EP

Não existente

Criação de API de Dados Relativos aos Estados de Pagamento, com a devida documentação funcional

Atualização dos _endpoints_ aceitos na PCM, reforçando a necessidade de reporte para os _endpoints_ de investimentos em Dados Transacionais e de Clientes.

Evolução

Lista de endpoints aceitos pela PCM

Endpoints aceitos pela PCM

Lista de endpoints não apresentava os endpoints de investimentos

Lista de endpoints aceitos pela PCM atualizada com os endpoints de investimentos

Demais melhorias funcionais

Alteração

Fluxo do HybridFlow atualizado, definições dos campos de Hybridflow

-   Detalhamento das informações no fluxo _Hybrid Flow_
    

/report-api/v2/hybrid-flow/client/redirect-to-server:

1.  Incluída a descrição do campo “uriAuthorizationEndpoint”: Endpoint utilizado para o redirecionamento do usuário conforme cadastrado pela transmissora/detentora no arquivo .well-known/openid-configuration sem qualquer parâmetro introduzido pelo sistema da receptora/iniciadora. Caso a URI tenha mais de 200 caracteres de extensão, **truncar.**
    
2.  Alterado o campo uriAuthorizationEndpoint no exemplo para "[https://auth.banco.com.br/open-banking/Auth](https://auth.banco.com.br/open-banking/Auth)"
    

/report-api/v2/hybrid-flow/server/redirect-target:

1.  Alterado o texto da descrição para "Inclusão de reporte de chegada de usuário em sistema da transmissora/detentora. É ESSENCIAL A LEITURA DO DIAGRAMA DE SEQUÊNCIA PARA O ENTENDIMENTO DE COMO DEVE SER FEITO O REPORTE. Ao enviar um report, a Plataforma vai fazer o processo de validação de maneira síncrona e devolver o resultado dessa validação na resposta. O status HTTP de retorno será 200 caso o reporte enviado seja aceito."
    
2.  Incluída a descrição do campo “uriAuthorizationEndpoint”: Endpoint utilizado para o redirecionamento do usuário conforme cadastrado pela transmissora/detentora no arquivo .well-known/openid-configuration sem qualquer parâmetro introduzido pelo sistema da receptora/iniciadora. Caso a URI tenha mais de 200 caracteres de extensão, **truncar**
    
3.  Alterado o campo uriAuthorizationEndpoint no exemplo para "[https://auth.banco.com.br/openbanking/Auth](https://auth.banco.com.br/openbanking/Auth)"
    

/report-api/v2/hybrid-flow/server/authenticated

1.  Alterado o texto da descrição para "Inclusão de reporte de que o usuário está apto a prosseguir com a autorização do consentimento. Deverá ser enviado após o usuário se autenticar/entrar na área autenticada e antes de autorizar o consentimento. É ESSENCIAL A LEITURA DO DIAGRAMA DE SEQUÊNCIA PARA O ENTENDIMENTO DE COMO DEVE SER FEITO O REPORTE. Ao enviar um reporte, a Plataforma vai fazer o processo de validação de maneira síncrona e devolver o resultado dessa validação na resposta. O status HTTP de retorno será 200 caso o reporte enviado seja aceito."
    

/report-api/v2/hybrid-flow/server/redirect-to-client

1.  Alterado o campo uri\_callback no exemplo para "[https://receptora.com.br/open-banking/landing-page](https://receptora.com.br/open-banking/landing-page)"
    
2.  No campo uri\_callback, incluída a descrição "Preencher com a uri\_callback registrada pelo sistema consumidor durante o DCR/DCM. Caso a URI tenha mais de 200 caracteres de extensão, **truncar**."
    

Demais melhorias funcionais

Alteração

Descrição do campo clientIp

-   Maior detalhamento funcional do campo clientIp.
    

clientIp estava obrigatório para enrollments

Alterada a documentação de forma a ficar claro que o campo clientip no enrollment é opcional

Demais melhorias funcionais

Alteração

Descrição do campo dropReason

-   Maior detalhamento funcional do campo dropReason
    

De " \* NO\_CREDENTIAL: quando o CPF (loggedUser) / CNPJ (businessEntity) não for cliente ou não possuir credencial válida/ativa para prosseguir no fluxo monitorado. "

Para " \* NO\_CREDENTIAL: quando o CPF (loggedUser) / CNPJ (businessEntity) não for cliente ou não possuir credencial válida/ativa para prosseguir no fluxo monitorado ou quando o HTTP response code for diferente de 201"

18002025B

**Data da release:** 01/07/2025

**Data do Informa:** 16/06/2025

**Número do Informa:** 753

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Portabilidade de Crédito

Inclusão

Lançamento da documentação na versão beta

Lançamento da documentação na versão beta, permitindo o entendimento para a ingestão dos reportes a serem monitorados através da PCM

Não existente

Disponibilização da documentação da nova API de Portabilidade de Crédito

Tratamento de Conglomerado e Organizações Filhas

Evolução

Tratamento no recebimento de reportes para identificar conglomerados enviando dados de organizações filhas

Solução que possibilitará, a partir de 18/06/2025, a uma organização mãe ou filha o envio de reportes utilizando o certificado válido de qualquer organização pertencente ao conglomerado.

Descarte de reportes devido às organizações filhas não possuírem certificado; não-pareamento de reportes quando as organizações reportam client ou server da organização filha, mas o conglomerado reporta como mãe.

Tratamento no recebimento do reporte, identificando que é uma organização filha utilizando o certificado da organização mãe, eliminando os descartes e problemas de pareamento.

Novo additionalInfo nfcPayment

Inclusão

Novo additionalInfo no fluxo da JSR

Inclusão de campo adicional (AdditionalInfo) nfcPayment na PCM: a inclusão do campo no monitoramento permite a identificação do pagamento quando realizado através do método de aproximação no POS (Point of Safe) via NFC (Near Field Communication) no fluxo da JSR.

Não existente

additionalInfo nfcPayment incluído na API Private

Alteração no additionalInfo dropReason

Alteração

Novos domínios para o additionalInfo

Adequação dos valores disponíveis do campo (AdditionlInfo) DropReason: a alteração permite a correta distinção, esclarecendo valores previstos para envio no campo

Domínio:  
NO\_CREDENTIAL, NONE

Domínio:  
NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH, NO\_CREDENTIAL, NONE

Detalhamento do additionalInfo grantType

Evolução

Descrição do domínio do campo grantType

Detalhamento dos valores disponíveis do campo (AdditionalInfo) GrantType

Não especificado

Domínio:  
AUTHORIZATION\_CODE, REFRESH\_TOKEN, CLIENT\_CREDENTIALS

1800Release 2025A / 2025A1

**Data da release:** 01/04/2025

**Data do Informa:** 13/03/2025

**Número do Informa:** 709 / 723 / 731 / 752

**Contexto**

**Tipo de alteração**

**O que foi alterado?**

**Detalhes**

**Antes**

**Depois**

Novos campos de additionalInfo para PIX Automático

Inclusão

Inclusão de novos campos additionalInfo; criação de tabela de obrigatoriedade de additionalInfo para PIX Automático

Esta atualização possibilitará uma análise mais apurada do serviço, e segue o cronograma de implementação da v2.0.0 da API Pagamentos automáticos (Pix automático), conforme comunicado no Informa #661

Não existentes

Inclusão dos additionalInfo:

-   amountType
    
-   interval
    
-   isfirstPayment
    
-   hasMinimumAmount​
    
-   isRetryAccepted
    
-   originalRecurringPaymentId
    
-   paymentReference
    
-   cancellationReason​
    

Nova API de Dados Relativos à Quantidade de Consentimentos Ativos e Únicos por clientes

Inclusão

Nova API para recebimento de dados relativos a Estoque de Consentimentos

Apuração dos dados de Estoque de Consentimentos através da PCM, não mais por planilhas autorreportadas.

Dados recebidos via planilha

Dados recebidos pela PCM

Chamada da Private API (GET)

Alteração

Alteração na forma de chamada da API

Maior eficiência e aumento de performance do recurso

Chamada pelo reportId

Chamada pelo fapiInteractionId
