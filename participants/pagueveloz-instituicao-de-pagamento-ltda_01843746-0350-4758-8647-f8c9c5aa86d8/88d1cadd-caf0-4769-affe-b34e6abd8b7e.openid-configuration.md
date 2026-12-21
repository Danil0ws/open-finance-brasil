# openid-configuration: 88d1cadd-caf0-4769-affe-b34e6abd8b7e

- **Fonte:** https://auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/.well-known/openid-configuration
- **Coletado em:** 2026-12-21T17:13:58.270Z

| Campo | Valor |
| --- | --- |
| issuer | https://auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz |
| authorization_endpoint | https://auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/auth |
| token_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/ext/token |
| introspection_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/token/introspect |
| userinfo_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/userinfo |
| frontchannel_logout_session_supported | true |
| frontchannel_logout_supported | true |
| jwks_uri | https://auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/certs |
| registration_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/clients-registrations/openid-connect |
| claims_parameter_supported | true |
| request_parameter_supported | true |
| request_uri_parameter_supported | true |
| require_request_uri_registration | true |
| tls_client_certificate_bound_access_tokens | true |
| revocation_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/revoke |
| require_pushed_authorization_requests | true |
| pushed_authorization_request_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/ext/par/request |
| authorization_response_iss_parameter_supported | true |

## grant_types_supported

- refresh_token
- client_credentials
- authorization_code

## acr_values_supported

- urn:brasil:openbanking:loa2
- urn:brasil:openbanking:loa3

## response_types_supported

- code id_token

## subject_types_supported

- public

## prompt_values_supported

- none
- login
- consent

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

## response_modes_supported

- fragment

## token_endpoint_auth_methods_supported

- private_key_jwt

## token_endpoint_auth_signing_alg_values_supported

- PS256

## claims_supported

- acr

## claim_types_supported

- normal

## scopes_supported

- variable-incomes
- payments-pix-recurring-payments
- payments-recurring-consents
- payments-pix
- loans
- openid
- payments
- exchanges
- unarranged-accounts-overdraft
- resources
- credit-fixed-incomes
- nrp-consents
- bank-fixed-incomes
- treasure-titles
- payments-consents
- recurring-payments
- financings
- invoice-financings
- consents
- funds
- accounts
- customers

## code_challenge_methods_supported

- S256

## mtls_endpoint_aliases

| Campo | Valor |
| --- | --- |
| token_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/ext/token |
| revocation_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/revoke |
| introspection_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/token/introspect |
| registration_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/clients-registrations/openid-connect |
| userinfo_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/userinfo |
| pushed_authorization_request_endpoint | https://mtls-auth.openfinance.pagueveloz.com.br/of-auth/realms/pagueveloz/protocol/openid-connect/ext/par/request |
