# API Credit-cards-accounts - Open Finance Brasil

> API de contas de pagamento pós-pagas do Open Finance Brasil – Fase 2. — v2.4.0-beta.2

- **Versão:** 2.4.0-beta.2
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_credit-cards-accounts_-_open_finance_brasil/2.4.0-beta.2.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

API de contas de pagamento pós-pagas do Open Finance Brasil – Fase 2.
API que retorna informações de contas de pagamento pós-paga mantidas nas instituições transmissoras por seus clientes, incluindo dados como denominação, produto, bandeira, limites de crédito, informações sobre transações de pagamento efetuadas e faturas.

Não possui segregação entre pessoa natural e pessoa jurídica.\
Requer consentimento do cliente para todos os `endpoints`.

# Orientações
A `Role`  do diretório de participantes relacionada à presente API é a `DADOS`.\
Para todos os `endpoints` desta API é previsto o envio de um `token` através do header `Authorization`.\
Este token deverá estar relacionado ao consentimento (`consentId`) mantido na instituição transmissora dos dados, o qual permitirá a pesquisa e retorno, na API em questão, dos
dados relacionados ao `consentId` específico relacionado.\
Os dados serão devolvidos na consulta desde que o `consentId` relacionado corresponda a um consentimento válido e com o status `AUTHORISED`.\
É também necessário que o recurso em questão (conta, contrato, etc) esteja disponível na instituição transmissora (ou seja, sem boqueios de qualquer natureza e com todas as autorizações/consentimentos já autorizados).\
Além disso as `permissions` necessárias deverão ter sido solicitadas quando da criação do consentimento relacionado (`consentId`).\
Relacionamos a seguir as `permissions` necessárias para a consulta de dados em cada `endpoint` da presente API.\
### `/accounts/{creditCardAccountId}/bills`
  - description:
    - Só deve ser informada uma fatura já fechada.
    - Qualquer pagamento deve ser contado para a última fatura fechada.
### `/accounts/{creditCardAccountId}/bills/{billId}/transactions`
  - description:
    - A lista a retornar se refere a transações após conciliado
### `/accounts/{creditCardAccountId}/transactions`
  - description:
    - A lista a retornar se refere a transações após conciliado

## Permissions necessárias para a API Credit-cards-accounts

Para cada um dos paths desta API, além dos escopos (`scopes`) indicados existem `permissions` que deverão ser observadas:

### `/accounts`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_READ**
### `/accounts/{creditCardAccountId}`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_READ**
### `/accounts/{creditCardAccountId}/bills`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_BILLS_READ**
### `/accounts/{creditCardAccountId}/bills/{billId}/transactions`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_BILLS_TRANSACTIONS_READ**
### `/accounts/{creditCardAccountId}/limits`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_LIMITS_READ**
### `/accounts/{creditCardAccountId}/transactions`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_TRANSACTIONS_READ**
### `/accounts/{creditCardAccountId}/transactions-current`
  - permissions:
    - GET: **CREDIT_CARDS_ACCOUNTS_TRANSACTIONS_READ**

## Data de imutabilidade por tipo de transação
O identificador de transações de cartão de crédito é de envio obrigatório no Open Finance Brasil. De acordo com o tipo da transação deve haver o envio de um identificador único, estável e imutável, conforme tabela abaixo.
```
  |-------------------|-------------------------|-----------------------|
  | Tipo de Transação | Data da Obrigatoriedade | Data da Imutabilidade |
  |-------------------|-------------------------|-----------------------|
  | PAGAMENTO         | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | PAGAMENTO_FATURA  | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | TARIFA            | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | OPERACOES_CRED    | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | ESTORNO           | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | CASHBACK          | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  | OUTROS            | D0                      | Fatura fechada        |
  |-------------------|-------------------------|-----------------------|
  ```

## Endpoints

### `GET /accounts`
Conjunto de informações das Contas de pagamento pós paga

Método para obter a lista de contas de pagamento pós-paga mantidas pelo cliente na instituição transmissora e para as quais ele tenha fornecido consentimento

### `GET /accounts/{creditCardAccountId}`
Obtém os dados de identificação da conta identificada por creditCardAccountId.

Método para obter os dados de identificação da conta de pagamento pós-paga identificada por creditCardAccountId mantida pelo cliente na instituição transmissora.

### `GET /accounts/{creditCardAccountId}/bills`
Obtém a lista de faturas da conta identificada por creditCardAccountId.

Método para obter a lista de faturas da conta de pagamento pós-paga identificada por creditCardAccountId mantida pelo cliente na instituição transmissora.\ Só deve ser informada uma fatura já fechada.\ Qualquer pagamento deve ser contado para a última fatura fechada.

### `GET /accounts/{creditCardAccountId}/bills/{billId}/transactions`
Obtém a lista de transações da conta identificada por creditCardAccountId e billId.

Método para obter a lista de transações da conta de pagamento pós-paga identificada por creditCardAccountId e billId mantida pelo cliente na instituição transmissora.  A lista a retornar se refere a transações após conciliado.

### `GET /accounts/{creditCardAccountId}/limits`
Obtém os limites da conta identificada por creditCardAccountId.

Método para obter os limites da conta de pagamento pós-paga identificada por creditCardAccountId mantida pelo cliente na instituição transmissora.

### `GET /accounts/{creditCardAccountId}/transactions`
Obtém a lista de transações da conta identificada por creditCardAccountId.

Método para obter a lista de transações histórica (últimos 12 meses, ou recorte desse período) da conta de pagamento pós-paga identificada por `creditCardAccountId` mantida pelo cliente na instituição transmissora.  A lista a retornar se refere a transações após conciliado. A lista deve ser ordenada da transação mais recente para a mais antiga.

### `GET /accounts/{creditCardAccountId}/transactions-current`
Obtém a lista de transações recentes (últimos 7 dias) da conta identificada por creditCardAccountId.

Método para obter a lista de transações recentes (últimos 7 dias) da conta de pagamento pós-paga identificada por `creditCardAccountId` mantida pelo cliente na instituição transmissora.  A lista a retornar se refere a transações após conciliado. A lista deve ser ordenada a partir da transação mais recente para a mais antiga.
