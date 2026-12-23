# openid-configuration: 15cacddd-d0f2-4f1e-8baf-85d20eb42b44

- **Fonte:** https://openfinance-contabilizei.dock.tech/.well-known/openid-configuration
- **Coletado em:** 2026-12-23T06:19:18.644Z

| Campo | Valor |
| --- | --- |
| authorization_endpoint | https://shared-consent.openbanking.dock.tech/20182807000108/auth |
| claims_parameter_supported | true |
| end_session_endpoint | https://openfinance-contabilizei.dock.tech/auth/session/end |
| issuer | https://openfinance-contabilizei.dock.tech/ |
| jwks_uri | https://openfinance-contabilizei.dock.tech/auth/jwks |
| registration_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/reg |
| authorization_response_iss_parameter_supported | true |
| token_endpoint | https://openfinance-contabilizei.dock.tech/auth/token |
| pushed_authorization_request_endpoint | https://openfinance-contabilizei.dock.tech/auth/request |
| require_pushed_authorization_requests | true |
| request_uri_parameter_supported | false |
| request_parameter_supported | true |
| require_signed_request_object | true |
| userinfo_endpoint | https://openfinance-contabilizei.dock.tech/auth/me |
| introspection_endpoint | https://openfinance-contabilizei.dock.tech/auth/token/introspection |
| revocation_endpoint | https://openfinance-contabilizei.dock.tech/auth/token/revocation |
| tls_client_certificate_bound_access_tokens | true |

## acr_values_supported

- urn:brasil:openbanking:loa2
- urn:mace:incommon:iap:silver

## claims_supported

- sub
- acr
- sid
- auth_time
- iss

## code_challenge_methods_supported

- S256

## grant_types_supported

- implicit
- authorization_code
- refresh_token
- client_credentials

## response_modes_supported

- fragment

## response_types_supported

- code id_token

## scopes_supported

- offline_access
- profile
- openid
- accounts
- credit-cards-accounts
- customers
- resources
- consents
- payments
- recurring-payments
- nrp-consents
- invoice-financings
- financings
- loans
- unarranged-accounts-overdraft
- bank-fixed-incomes
- credit-fixed-incomes
- variable-incomes
- treasure-titles
- funds
- exchanges
- payroll-credit-portability
- credit-portability

## subject_types_supported

- public

## token_endpoint_auth_methods_supported

- private_key_jwt
- client_secret_post

## token_endpoint_auth_signing_alg_values_supported

- PS256

## id_token_signing_alg_values_supported

- PS256

## id_token_encryption_alg_values_supported

- RSA-OAEP

## id_token_encryption_enc_values_supported

- A256GCM

## request_object_signing_alg_values_supported

- PS256

## request_object_encryption_alg_values_supported

- RSA-OAEP

## request_object_encryption_enc_values_supported

- A256GCM

## dpop_signing_alg_values_supported

- ES256
- Ed25519
- EdDSA

## claim_types_supported

- normal

## mtls_endpoint_aliases

| Campo | Valor |
| --- | --- |
| token_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/token |
| introspection_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/token/introspection |
| revocation_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/token/revocation |
| registration_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/reg |
| userinfo_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/me |
| pushed_authorization_request_endpoint | https://mtls-openfinance-contabilizei.dock.tech/auth/request |
