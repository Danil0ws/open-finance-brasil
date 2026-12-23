# API Webhook - Open Finance Brasil

> API de Webhook é responsável por notificar eventos definidos em cada uma das APIs que possuem a funcionalidade no Open Finance Brasil. — v1.3.0-rc.2

- **Versão:** 1.3.0-rc.2
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_webhook_-_open_finance_brasil/1.3.0-rc.2.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

API de Webhook é responsável por notificar eventos definidos em cada uma das APIs que possuem a funcionalidade no Open Finance Brasil.   

Informações sobre endpoints suportados e funcionamento podem ser encontrados na página <a href="https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/105021661/Conven+o+de+Webhook">Convenção de Webhook</a>, disponível no portal do desenvolvedor do Open Finance Brasil.

## Endpoints

### `POST /payments/{versionApi}/consents/{consentId}`
Notificações de mudanças de estados de consentimentos da API de Iniciação de Pagamentos.

### `POST /payments/{versionApi}/pix/payments/{paymentId}`
Notificações de mudanças de estados do pagamento: Arranjo Pix da API de Iniciação de Pagamentos.

### `POST /enrollments/{versionApi}/enrollments/{enrollmentId}`
Mudanças de estado ou dados no vínculo de conta da API - Pagamentos sem Redirecionamento.

Notificações de mudanças de estados ou limites no vínculo de conta da API - Pagamentos sem Redirecionamento.

### `POST /automatic-payments/{versionApi}/recurring-consents/{recurringConsentId}`
Notificações de mudanças da entidade de consentimentos da API de Pagamentos automáticos.

### `POST /automatic-payments/{versionApi}/pix/recurring-payments/{recurringPaymentId}`
Notificações de mudanças da entidade de pagamentos da API de Pagamentos automáticos.
