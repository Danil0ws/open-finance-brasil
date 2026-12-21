# Portabilidade de Crédito - Crédito Pessoal sem Consignação

_Para as devidas instruções de acesso e configurações iniciais da ferramenta, é recomendado que sejam seguidas as etapas presentes no Guia de Operação da FVP, na etapa “__Pré-requisitos e configurações para execução__”;_

A ferramenta pode ser acessada no link: [https://web.fvp.directory.openbankingbrasil.org.br/](https://web.fvp.directory.openbankingbrasil.org.br/)

-   **Plano de teste:** Credit Portability API – v1.1.0 - Personal – Open FVP
    
-   **Módulo de teste:** fvp-credit-portability\_api\_received-portability\_test-module\_v1-1
    

**Escopo de validação**

**Valida que uma solicitação de portabilidade de crédito alcança o status RECEIVED. Pré-condição:** o usuário deve possuir ao menos um contrato CREDITO\_PESSOAL\_SEM\_CONSIGNACAO com elegibilidade de portabilidade DISPONIVEL e isEligible = TRUE.

O fluxo inicia com um POST /consents com o grupo de permissões de Operações de Crédito, retornando 201 com status AWAITING\_AUTHORISATION; após a autorização do usuário (redirect), o GET /consents/{consentId} retorna 200 em AUTHORISED. Em seguida, o GET /resources retorna 200 ou 202 (neste caso, com polling de até 5 minutos até 200). O teste então descobre e valida o contrato: o GET de contratos de empréstimo retorna 200 e recupera os contractId com productSubType = CREDITO\_PESSOAL\_SEM\_CONSIGNACAO e o companyCnpj \[1\]; para cada contractId, o GET /contracts/{contractId}/warranties (200) é chamado e são mantidos apenas os contratos sem garantia; em seguida, o GET /credit-operations/{contractId}/portability-eligibility é chamado até encontrar um com status DISPONIVEL e isEligible = TRUE (ou retorna estado de aviso). Do contrato selecionado, o GET /contracts/{contractId} retorna 200, valida-se que interestRates contém ao menos uma entrada com taxType = NOMINAL e taxPeriodicity = AA e ao menos uma com taxType = EFETIVA e taxPeriodicity = AA, e coleta-se a instalmentPeriodicity \[2\]; coletam-se ainda, via GET, os dueInstalments (scheduled-instalments) \[3\] e o contractOutstandingBalance (payments) \[4\].

Com esses dados, o POST /portabilities é enviado com creditor.companyCnpj = \[1\], instalmentPeriodicity = \[2\], proposedContract.totalNumberOfInstalments = \[3\] e contractAmount = \[4\], retornando 202. O GET /portabilities/{portabilityId} retorna 200 com data.status = RECEIVED. Em seguida, o PATCH /portabilities/{portabilityId}/cancel (com rejectedBy = USUARIO e reason.type = CANCELADO\_PELO\_CLIENTE) retorna 200, e um novo GET /portabilities/{portabilityId} confirma 200 com status CANCELLED e statusReason.reasonType = CANCELADO\_PELO\_CLIENTE. Por fim, o DELETE /consents/{consentId} retorna 204.

-   **Módulo de teste:** fvp-credit-portability\_api\_invalid-contract-terms\_test-module\_v1-1
    

**Escopo de validação**:

**Garante que a solicitação de portabilidade é rejeitada quando os dados enviados divergem do contrato original. Pré-condição:** o usuário deve possuir ao menos um contrato CREDITO\_PESSOAL\_SEM\_CONSIGNACAO com elegibilidade de portabilidade DISPONIVEL e isEligible = TRUE.

O fluxo inicia com um POST /consents com o grupo de permissões de Operações de Crédito, retornando 201 com status AWAITING\_AUTHORISATION; após a autorização do usuário (redirect), o GET /consents/{consentId} retorna 200 em AUTHORISED. O teste então descobre e valida o contrato: o GET de contratos de empréstimo retorna 200 e recupera os contractId com productSubType = CREDITO\_PESSOAL\_SEM\_CONSIGNACAO e o companyCnpj \[1\]; para cada contractId, o GET /contracts/{contractId}/warranties (200) é chamado e são mantidos apenas os contratos sem garantia; em seguida, o GET /credit-operations/{contractId}/portability-eligibility é chamado até encontrar um com status DISPONIVEL e isEligible = TRUE (ou retorna estado de aviso). Do contrato selecionado, o GET /contracts/{contractId} retorna 200, valida-se que interestRates contém ao menos uma entrada com taxType = NOMINAL e taxPeriodicity = AA e ao menos uma com taxType = EFETIVA e taxPeriodicity = AA, e coleta-se a instalmentPeriodicity \[2\]; coletam-se ainda, via GET, os dueInstalments (scheduled-instalments) \[3\] e o contractOutstandingBalance (payments) \[4\].

Com esses dados, o POST /portabilities é enviado em quatro cenários. Em cada um, apenas um campo diverge do contrato original e os demais seguem \[1\] a \[4\]. Todos devem retornar 422:

1.  creditor.companyCnpj diferente de \[1\] retorna o código CAMPO\_INCONSISTENTE;
    
2.  instalmentPeriodicity diferente de \[2\] retorna PERIODICIDADE\_INVALIDA;
    
3.  proposedContract.totalNumberOfInstalments maior que \[3\] retorna PRAZO\_ACIMA\_LIMITE;
    
4.  contractAmount maior que \[4\] retorna NAO\_INFORMADO.
    

-   **Módulo de teste:** fvp-credit-portability\_api\_received-portability-with\_warranty\_test-module\_v1-1
    

**Escopo de validação**:

**Valida que uma solicitação de portabilidade de crédito alcança o status RECEIVED. Pré-condição:** o usuário deve possuir ao menos um contrato CREDITO\_PESSOAL\_SEM\_CONSIGNACAO com garantia vinculada, com elegibilidade de portabilidade DISPONIVEL e isEligible = TRUE.

O fluxo inicia com um POST /consents com o grupo de permissões de Operações de Crédito, retornando 201 com status AWAITING\_AUTHORISATION; após a autorização do usuário (redirect), o GET /consents/{consentId} retorna 200 em AUTHORISED. Em seguida, o GET /resources retorna 200 ou 202 (neste caso, com polling de até 5 minutos até 200). O teste então descobre e valida o contrato: o GET de contratos de empréstimo retorna 200 e recupera os contractId com productSubType = CREDITO\_PESSOAL\_SEM\_CONSIGNACAO e o companyCnpj \[1\]; para cada contractId, o GET /contracts/{contractId}/warranties (200) é chamado e são mantidos apenas os contratos com garantia vinculada; em seguida, o GET /credit-operations/{contractId}/portability-eligibility é chamado até encontrar um com status DISPONIVEL e isEligible = TRUE (ou retorna estado de aviso). Do contrato selecionado, o GET /contracts/{contractId} retorna 200, valida-se que interestRates contém ao menos uma entrada com taxType = NOMINAL e taxPeriodicity = AA e ao menos uma com taxType = EFETIVA e taxPeriodicity = AA, e coleta-se a instalmentPeriodicity \[2\]; coletam-se ainda, via GET, os dueInstalments (scheduled-instalments) \[3\] e o contractOutstandingBalance (payments) \[4\].

Com esses dados, o POST /portabilities é enviado com creditor.companyCnpj = \[1\], instalmentPeriodicity = \[2\], proposedContract.totalNumberOfInstalments = \[3\] e contractAmount = \[4\], retornando 202. O GET /portabilities/{portabilityId} retorna 200 com data.status = RECEIVED. Em seguida, o PATCH /portabilities/{portabilityId}/cancel (com rejectedBy = USUARIO e reason.type = CANCELADO\_PELO\_CLIENTE) retorna 200, e um novo GET /portabilities/{portabilityId} confirma 200 com status CANCELLED e statusReason.reasonType = CANCELADO\_PELO\_CLIENTE. Por fim, o DELETE /consents/{consentId} retorna 204.

-   **Módulo de teste:** fvp-credit-portability\_api\_invalid\_grant\_type\_invalid\_x-fapi\_invalid\_idempodency\_test-module\_v1-1
    

**Escopo de validação**:

**Garante que o x-fapi-interaction-id é obrigatório em todos os endpoints, que os endpoints de portabilidade não aceitam token com grant type incorreto e que o POST /portabilities não aceita um x-idempotency-key já utilizado.**

O fluxo inicia com um POST /consents com o grupo de permissões de Operações de Crédito, retornando 201 com status AWAITING\_AUTHORISATION; após a autorização do usuário (redirect), o GET /consents/{consentId} retorna 200 em AUTHORISED.

No GET /credit-operations/{contractId}/portability-eligibility, o GET de contratos de empréstimo retorna 200 e recupera os contractId com productSubType = CREDITO\_PESSOAL\_SEM\_CONSIGNACAO e o companyCnpj \[1\]. As chamadas sem x-fapi-interaction-id ou com valor inválido retornam 400, e a chamada com token client\_credentials retorna 401 ou 403. Com o grant authorization\_code, o endpoint é chamado para cada contractId até encontrar um com status DISPONIVEL e isEligible = TRUE. Do contrato selecionado, coletam-se, via GET, a instalmentPeriodicity \[2\], os dueInstalments (scheduled-instalments) \[3\] e o contractOutstandingBalance (payments) \[4\].

No POST /portabilities, as chamadas sem x-fapi-interaction-id ou com valor inválido retornam 400. O envio com institution.creditor.companyCnpj = \[1\], proposing.creditor.companyCnpj = CNPJ da FVP, instalmentPeriodicity = \[2\], proposedContract.totalNumberOfInstalments = \[3\] e contractAmount = \[4\] retorna 401 ou 403 com token client\_credentials. Com x-fapi-interaction-id e grant type válidos, o mesmo envio retorna 202, e valida-se que o x-fapi-interaction-id devolvido é o mesmo enviado. Uma nova chamada com o mesmo idempotency key e payload diferente retorna 422 com o código ERRO\_IDEMPOTENCIA. No GET /portabilities/{portabilityId} e no PATCH /portabilities/{portabilityId}/cancel, as chamadas sem x-fapi-interaction-id ou com valor inválido retornam 400, e as chamadas com token authorization\_code retornam 401 ou 403.

No GET /portabilities/{portabilityId}/account-data, a chamada com token authorization\_code retorna 401 ou 403, e as chamadas sem x-fapi-interaction-id ou com valor inválido retornam 400.

Por fim, o PATCH /portabilities/{portabilityId}/cancel (com rejectedBy = USUARIO e reason.type = CANCELADO\_PELO\_CLIENTE) retorna 200, e um novo GET /portabilities/{portabilityId} confirma 200 com status CANCELLED e statusReason.reasonType = CANCELADO\_PELO\_CLIENTE. O DELETE /consents/{consentId} retorna 204.

**Preenchimento de Campos**

**Campo**

**Descrição**

**Obrigatoriedade**

**Exemplo**

authorizationServerId

ID do Authorization Server da instituição no Diretório.

Obrigatório

770f6211-dbd4-4c84-b6b1-9104b4a99359

**Segmento Pessoa Física (PF)**

**Campo**

**Descrição**

**Obrigatoriedade**

**Exemplo**

brazilCpf

CPF utilizado durante a autenticação.

Obrigatório

76109277673

**Segmento Pessoa Jurídica (PJ)**

**Campo**

**Descrição**

**Obrigatoriedade**

**Exemplo**

brazilCpf

CPF utilizado durante a autenticação.

Obrigatório

76109277673

brazilCnpj

CNPJ utilizado durante a autenticação, caso o teste seja com um usuário pessoa jurídica.

Obrigatório

82799716000165

**Modelo de Configuração FVP**

![att\_0\_for\_2065039903.png](images/att_0_for_2065039903.png)

**Modelo JSON**

jsonwide760truetrue
