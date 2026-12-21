# Optimised Journey – v1.0 - Enrollments API

_Para as devidas instruções de acesso e configurações iniciais da ferramenta, é recomendado que sejam seguidas as etapas presentes no Guia de Operação da FVP, na etapa “__Pré-requisitos e configurações para execução__”;_

A ferramenta pode ser acessada no link: [https://web.fvp.directory.openbankingbrasil.org.br/](https://web.fvp.directory.openbankingbrasil.org.br/)

-   **Plano de teste:** Optimised Journey – v1.0 - Enrollments API - v2.3.0 – Open FVP
    
-   **Módulo de teste:** fvp-optimised-journey\_enrollments-balances\_test-module-v1
    

**Escopo de validação**

O teste garante que uma jornada otimizada, com consentimento de dados e vínculo de dispositivo (JSR) vinculados, seja executada com sucesso, com um ciclo completo de pagamento e validação de saldo. Cria-se o consentimento de dados (POST /consents → 201) com o grupo completo de permissões de contas (ACCOUNTS\_READ, ACCOUNTS\_BALANCES\_READ, RESOURCES\_READ e ACCOUNTS\_OVERDRAFT\_LIMITS\_READ) e isLinked = true. A partir de um SSA do Diretório, extrai-se a primeira URI de software\_origin\_uris. Em seguida, cria-se o enrollment (POST /enrollments, enrollmentName “Vinculo JSR”, journey.isLinked = true e journey.linkId contendo o consentId de dados em URN), que deve retornar 201 com status AWAITING\_RISK\_SIGNALS. Os sinais de risco são enviados (POST /risk-signals → 204), e o GET /enrollments deve retornar AWAITING\_ACCOUNT\_HOLDER\_VALIDATION. Os dois IDs são enviados juntos no PAR (201, request\_uri) e autorizados em um único redirecionamento, que gera o authorization code. Depois disso, o GET /enrollments/{enrollmentId} deve retornar AWAITING\_ENROLLMENT, com journey.isLinked = true e journey.linkId apontando para o consentimento de dados. O registro FIDO é concluído: obtém-se o challenge no fido-registration-options (201), gera-se a credencial com o attestationObject e envia-se o fido-registration (204). Com isso, o enrollment passa a AUTHORISED, e o GET /consents também deve retornar AUTHORISED, com journey.isLinked = true e journey.linkId apontando para o enrollmentId. Com o refresh\_token, chama-se o GET /resources, que pode retornar 200 ou 202 (com 202, faz-se polling de até 5 minutos), até que retorne exatamente um recurso. Após renovar o token, o GET /accounts deve trazer um único accountId, e o GET /accounts/{accountId}/balances registra o availableAmount inicial. Cria-se então o consentimento de pagamento (POST /consents → 201), que é autorizado pela JSR: assina-se o challenge do sign-options com a chave privada e envia-se x-bcb-nfc = false (204). O GET /consents confirma AUTHORISED. O pagamento é iniciado (POST /pix/payments, FIDO\_FLOW → 201) e acompanhado por polling até liquidar em ACSC. Depois, um novo GET /balances deve mostrar o availableAmount reduzido em R$ 1,00, e o GET /overdraft-limits deve retornar 200. Ao final, revoga-se o enrollment (PATCH /enrollments/{enrollmentId} → 204).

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

**Conta credora (PF e PJ)**

**Campo**

**Descrição**

**Obrigatoriedade**

**Exemplo**

Creditor Account ISPB

Código ISPB da instituição financeira credora.

Obrigatório

99999004

Creditor Account Issuer

Emissor da conta credora: agência da instituição credora.

Obrigatório

0001

Creditor Account Number

Número da conta credora.

Obrigatório

11188222

Creditor Account Type

Tipo da conta credora.

Obrigatório

SVGS

Creditor Account Name

Nome do titular da conta credora (recebedor).

Obrigatório

Empresa Exemplo S.A.

Creditor Account CPF/CNPJ

CPF ou CNPJ do titular da conta credora (recebedor)

Obrigatório

50685362006773

panel\_c1wide760

**Sobre o campo accountType**: Indica o tipo de conta bancária utilizada pelo credor (recebedor). Este campo é obrigatório e deve ser consistente com os demais dados da conta (ISPB, agência, número).

**Valores Permitidos:**

**Valor**

**Descrição**

CACC

Conta Corrente

SVGS

Conta Poupança

TRAN

Conta de Pagamento Pré-Paga

**Modelo de Configuração FVP**

![image-20261106-003449.png](images/image-20261106-003449.png)

**Modelo JSON**

jsonwide760truetrue
