# Optimised Journey – v1.0 – Core

_Para as devidas instruções de acesso e configurações iniciais da ferramenta, é recomendado que sejam seguidas as etapas presentes no Guia de Operação da FVP, na etapa “__Pré-requisitos e configurações para execução__”;_

A ferramenta pode ser acessada no link: [https://web.fvp.directory.openbankingbrasil.org.br/](https://web.fvp.directory.openbankingbrasil.org.br/)

-   **Plano de teste:** Optimised Journey – v1.0 – Core – Open FVP
    
-   **Módulo de teste:** fvp-optimised-journey\_automatic-pix\_test-module-v1
    

**Escopo de validação**

O teste garante que a jornada otimizada não pode ser executada com a API de Pix Automático. Cria-se o consentimento de dados (POST /consents → 201) com o grupo completo de permissões de contas (ACCOUNTS\_READ, ACCOUNTS\_BALANCES\_READ, RESOURCES\_READ e ACCOUNTS\_OVERDRAFT\_LIMITS\_READ) e journey.isLinked = true. Em seguida, cria-se o consentimento recorrente com os campos de Pix Automático (POST /recurring-consents → 201), também com journey.isLinked = true, e o GET /recurring-consents deve retornar AWAITING\_AUTHORISATION. Os dois IDs são enviados juntos no PAR (201, request\_uri), mas o redirecionamento para autorização deve falhar, sem gerar authorization code. Por fim, o GET /recurring-consents deve retornar REJECTED, com rejectedBy = DETENTORA e reason = FLUXO\_NAO\_SUPORTADO\_PRODUTO. O GET /consents também deve retornar REJECTED, com rejectedBy = ASPSP e reason = INTERNAL\_SECURITY\_REASON.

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

**Conta credora**

panel\_c1wide760

Importante: A conta recebedora deve, obrigatoriamente, pertencer a uma pessoa jurídica (CNPJ). Contas de pessoas físicas (CPF) não são válidas para fluxos de Pix Automático.

**Campo**

**Descrição**

**Obrigatoriedade**

**Exemplo**

Creditor Account ISPB

Código ISPB da instituição financeira recebedora.

Obrigatório

99999004

Creditor Account Issuer

Código da agência da conta do recebedor.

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

CNPJ do titular da conta credora (recebedor)

Obrigatório

50685362006773

panel\_c1wide760

**Sobre o campo accountType**: Indica o tipo de conta bancária utilizada pelo credor (recebedor). Este campo é obrigatório e deve ser consistente com os demais dados da conta (ISPB, agência, número).

**Valores Permitidos (conforme versão 2.2.0 da API do Open Finance Brasil):**

**Valor**

**Descrição**

CACC

Conta Corrente

SVGS

Conta Poupança

TRAN

Conta de Pagamento Pré-Paga

**Modelo de Configuração FVP**

![image-20261106-005416.png](images/image-20261106-005416.png)

**Modelo JSON**

jsonwide760truetrue
