# API Accounts - Open Finance Brasil

> API de contas de depósito à vista, contas de poupança e contas pré-pagas do Open Finance Brasil – Fase 2. — v2.5.1

- **Versão:** 2.5.1
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_accounts_-_open_finance_brasil/2.5.1.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

API de contas de depósito à vista, contas de poupança e contas pré-pagas do Open Finance Brasil – Fase 2.
API que retorna informações de contas de depósito à vista, contas de poupança e contas de pagamento pré-pagas mantidas nas instituições transmissoras por seus clientes,
incluindo dados de identificação da conta, saldos, limites e transações.\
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
Relacionamos a seguir as `permissions` necessárias para a consulta de dados em cada `endpoint` da presente API.

## Permissions necessárias para a API Accounts

Para cada um dos paths desta API, além dos escopos (`scopes`) indicados existem `permissions` que deverão ser observadas:

### `/accounts`
  - permissions:
    - GET: **ACCOUNTS_READ**
### `/accounts/{accountId}`
  - permissions:
    - GET: **ACCOUNTS_READ**
### `/accounts/{accountId}/balances`
  - permissions:
    - GET: **ACCOUNTS_BALANCES_READ**
### `/accounts/{accountId}/transactions`
  - permissions:
    - GET: **ACCOUNTS_TRANSACTIONS_READ**
### `/accounts/{accountId}/transactions-current`
  - permissions:
    - GET: **ACCOUNTS_TRANSACTIONS_READ**
### `/accounts/{accountId}/overdraft-limits`
  - permissions:
    - GET: **ACCOUNTS_OVERDRAFT_LIMITS_READ**
### `/accounts/{accountId}/reserved-balances`
  - permissions:
    - GET: **ACCOUNTS_BALANCES_READ**

## Data de imutabilidade por tipo de transação​
O identificador de transações de contas é de envio obrigatório no Open Finance Brasil. De acordo com o tipo da transação deve haver o envio de um identificador único, estável e imutável em D0 ou D+1, conforme tabela abaixo
```
|---------------------------------------|-------------------------|-----------------------|
| Tipo de Transação                     | Data da Obrigatoriedade | Data da Imutabilidade |
|---------------------------------------|-------------------------|-----------------------|
| TED                                   | DO                      | DO                    |
|---------------------------------------|-------------------------|-----------------------|
| PIX                                   | DO                      | DO                    |
|---------------------------------------|-------------------------|-----------------------|
| TRANSFERENCIA MESMA INSTITUIÇÃO (TEF) | DO                      | DO                    |
|---------------------------------------|-------------------------|-----------------------|
| TARIFA SERVIÇOS AVULSOS               | DO                      | DO                    |
|---------------------------------------|-------------------------|-----------------------|
| FOLHA DE PAGAMENTO                    | DO                      | DO                    |
|---------------------------------------|-------------------------|-----------------------|
| DOC                                   | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| BOLETO                                | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| CONVÊNIO ARRECADAÇÃO                  | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| PACOTE TARIFA SERVIÇOS                | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| DEPÓSITO                              | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| SAQUE                                 | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| CARTÃO                                | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| ENCARGOS JUROS CHEQUE ESPECIAL        | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| RENDIMENTO APLICAÇÃO FINANCEIRA       | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| PORTABILIDADE SALÁRIO                 | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| RESGATE APLICAÇÃO FINANCEIRA          | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| OPERAÇÃO DE CRÉDITO                   | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
| OUTROS                                | DO                      | D+1                   |
|---------------------------------------|-------------------------|-----------------------|
```

Para consultar as regras aplicáveis ao comportamento do transacionID de acordo com o status da transação, consultar a página [Orientações - Contas](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/193658890)

## Endpoints

### `GET /accounts`
Obtém a lista de contas consentidas pelo cliente.

Método para obter a lista de contas depósito à vista, poupança e pagamento pré-pagas mantidas pelo cliente na instituição transmissora e para as quais ele tenha fornecido consentimento.

### `GET /accounts/{accountId}`
Obtém os dados de identificação da conta identificada por accountId.

Método para obter os dados de identificação da conta de depósito à vista, poupança ou pagamento pré-paga identificada por accountId mantida pelo cliente na instituição transmissora.

### `GET /accounts/{accountId}/balances`
Obtém os saldos da conta identificada por accountId.

Método para obter os saldos da conta de depósito à vista, poupança ou pagamento pré-paga identificada por accountId mantida pelo cliente na instituição transmissora.

### `GET /accounts/{accountId}/transactions`
Obtém a lista de transações da conta identificada por accountId.

Método para obter a lista de transações da conta de depósito à vista, poupança ou pagamento pré-paga, identificada por accountId mantida pelo cliente na instituição transmissora. É permitida uma consulta máxima que se estenda em 12 meses no passado mais 12 meses no futuro. A lista deve ser ordenada da transação mais recente para a mais antiga.

### `GET /accounts/{accountId}/transactions-current`
Obtém a lista de transações recentes (últimos 7 dias) da conta identificada por accountId.

Método para obter a lista de transações da conta de depósito à vista, poupança ou pagamento pré-paga, identificada por accountId mantida pelo cliente na instituição transmissora. É permitida uma consulta máxima que se estenda em 7 dias no passado mais 12 meses no futuro. A lista deve ser ordenada da transação mais recente para a mais antiga.

### `GET /accounts/{accountId}/overdraft-limits`
Obtém os limites da conta identificada por accountId.

Método para obter os limites da conta de depósito à vista, poupança ou pagamento pré-paga identificada por accountId mantida pelo cliente na instituição transmissora. Para as instituições financeiras transmissoras que possuam contas sem limites associados devem retornar HTTP Status 200 com o objeto “data” vazio, sem nenhum atributo interno.

### `GET /accounts/{accountId}/reserved-balances`
Obtém os saldos reservados em produtos caixinhas/reserva.

Método para obter os saldos reservados em produtos caixinhas/reserva.  [RESTRIÇÃO] Está no escopo de compartilhamento da API Contas: Reservas sem rendimento, como forma se separar dinheiro para gasto futuro, e Reservas com rendimento, mas não atreladas a um investimento associado ao CPF/CNPJ do cliente.  Nos casos em que o produto é ofertado pela transmissora mas o cliente não possui reserva de saldo, a listagem do endpoint reserved-balances deve vir vazia, com status code 200.  Para instituições que não possuam o produto reserva de saldo, deve ser retornado o HTTP Status Code 404 – Not Found, seguindo os padrões de response para as APIs do ecossistema.
