# Informações Gerais - Consentimento - v2.0.0

## **Visão Geral**

A API Consents viabiliza a criação, consulta e revogação dos consentimentos para a Fase 2 (customer-data) do [Open Finance Brasil](https://openfinancebrasil.org.br/).

## **Criar novo pedido de consentimento :** (_POST /consents/v2/consents)_

Método para a criação de um novo consentimento.

**Dicionário de dados**

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/consentsPostConsents_v2.csv)

## **Obter detalhes do consentimento identificado por consentId** : (_GET_ /consents/v2/consents/{consentId})

Método para obter detalhes do consentimento identificado por consentId.

**Dicionário de dados**

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/consentsGetConsentsConsentId_v2.csv)

## **Deletar / Revogar o consentimento identificado por consentId** : (_DELETE_ /consents/v2/consents/{consentId})

Método para deletar / revogar o consentimento identificado por consentId.
