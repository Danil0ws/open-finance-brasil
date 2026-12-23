# API Customers - Open Finance Brasil

> API de dados cadastrais de clientes do Open Finance Brasil – Fase 2. — v2.3.0

- **Versão:** 2.3.0
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_customers_-_open_finance_brasil/2.3.0.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

API de dados cadastrais de clientes do Open Finance Brasil – Fase 2.
API que retorna os dados cadastrais de clientes e de seus representantes, incluindo dados de identificação, de qualificação financeira, informações sobre representantes cadastrados e sobre o relacionamento financeiro do cliente com a instituição transmissora dos dados.\
Possui segregação entre pessoa natural e pessoa jurídica.\
Requer consentimento do cliente para todos os `endpoints` .

# Orientações
A `Role`  do diretório de participantes relacionada à presente API é a `DADOS`.\
Para todos os `endpoints` desta API é previsto o envio de um `token` através do header `Authorization`.\
Este token deverá estar relacionado ao consentimento (`consentId`) mantido na instituição transmissora dos dados, o qual permitirá a pesquisa e retorno, na API em questão, dos 
dados relacionados ao `consentId` específico relacionado.\
Os dados serão devolvidos na consulta desde que o `consentId` relacionado corresponda a um consentimento válido e com o status `AUTHORISED`.\
É também necessário que o recurso em questão (conta, contrato, etc) esteja disponível na instituição transmissora (ou seja, sem boqueios de qualquer natureza e com todas as autorizações/consentimentos já autorizados).\
Além disso as `permissions` necessárias deverão ter sido solicitadas quando da criação do consentimento relacionado (`consentId`).\
Relacionamos a seguir as `permissions` necessárias para a consulta de dados em cada `endpoint` da presente API.

## Permissions necessárias para a API Customers

Para cada um dos paths desta API, além dos escopos (`scopes`) indicados existem `permissions` que deverão ser observadas:

### `/personal/identifications`
  - permissions:
    - GET: **CUSTOMERS_PERSONAL_IDENTIFICATIONS_READ**
### `/personal/qualifications`
  - permissions: **CUSTOMERS_PERSONAL_ADITTIONALINFO_READ**
### `/personal/financial-relations`
  - permissions:
    - GET: **CUSTOMERS_PERSONAL_ADITTIONALINFO_READ**
### `/business/identifications`
  - permissions:
    - GET: **CUSTOMERS_BUSINESS_IDENTIFICATIONS_READ**
### `/business/qualifications`
  - permissions:
    - GET: **CUSTOMERS_BUSINESS_ADITTIONALINFO_READ**
### `/business/financial-relations`
  - permissions:
    - GET: **CUSTOMERS_BUSINESS_ADITTIONALINFO_READ**

## Endpoints

### `GET /personal/identifications`
Obtém os registros de identificação da pessoa natural.

Método para obter os registros de identificação da pessoa natural mantidos na instituição transmissora.

### `GET /personal/qualifications`
Obtém os registros de qualificação da pessoa natural.

Método para obter os registros de qualificação da pessoa natural mantidos na instituição transmissora.

### `GET /personal/financial-relations`
Obtém os registros de relacionamentos com a instituição financeira e de representantes da pessoa natural.

Método para obter registros de relacionamentos com a instituição financeira e de representantes da pessoa natural mantidos na instituição transmissora.

### `GET /business/identifications`
Obtém os registros de identificação da pessoa jurídica.

Método para obter os registros de identificação da pessoa jurídica mantidos na instituição transmissora

### `GET /business/qualifications`
Obtém os registros de qualificação da pessoa jurídica.

Método para obter os registros de qualificação da pessoa jurídica mantidos na instituição transmissora.

### `GET /business/financial-relations`
Obtém os registros de relacionamentos com a instituição financeira e de representantes da pessoa jurídica.

Método para obter registros de relacionamentos com a instituição financeira e de representantes da pessoa jurídica mantidos na instituição transmissora.
