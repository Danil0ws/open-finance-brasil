# openid-configuration: e8a21bb7-fa64-496f-b4ad-1ecde2bc5d15

- **Fonte:** https://oidc.facio.asproxy.cumbuca.com/.well-known/openid-configuration
- **Coletado em:** 2026-12-21T17:13:58.270Z

| Campo | Valor |
| --- | --- |
| pushed_authorization_request_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/request |
| end_session_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/session/end |
| introspection_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/token/introspection |
| token_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/token |
| authorization_endpoint | https://shared-consent-openfinance.facio.com.br/facio/auth |
| require_pushed_authorization_requests | true |
| authorization_response_iss_parameter_supported | true |
| require_signed_request_object | true |
| registration_endpoint | https://facio.asproxy.cumbuca.com/auth/reg |
| jwks_uri | https://oidc.facio.asproxy.cumbuca.com/auth/jwks |
| revocation_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/token/revocation |
| claims_parameter_supported | true |
| issuer | https://oidc.facio.asproxy.cumbuca.com |
| userinfo_endpoint | https://oidc.facio.asproxy.cumbuca.com/auth/me |
| request_uri_parameter_supported | false |
| tls_client_certificate_bound_access_tokens | true |
| request_parameter_supported | true |

## claims_supported

- sub
- acr
- sid
- auth_time
- iss

## request_object_signing_alg_values_supported

- PS256

## token_endpoint_auth_methods_supported

- private_key_jwt
- client_secret_post

## mtls_endpoint_aliases

| Campo | Valor |
| --- | --- |
| introspection_endpoint | https://facio.asproxy.cumbuca.com/auth/token/introspection |
| pushed_authorization_request_endpoint | https://facio.asproxy.cumbuca.com/auth/request |
| registration_endpoint | https://facio.asproxy.cumbuca.com/auth/reg |
| revocation_endpoint | https://facio.asproxy.cumbuca.com/auth/token/revocation |
| token_endpoint | https://facio.asproxy.cumbuca.com/auth/token |
| userinfo_endpoint | https://facio.asproxy.cumbuca.com/auth/me |

## id_token_signing_alg_values_supported

- PS256

## token_endpoint_auth_signing_alg_values_supported

- PS256

## request_object_encryption_enc_values_supported

- A256GCM

## id_token_encryption_enc_values_supported

- A256GCM

## grant_types_supported

- implicit
- authorization_code
- refresh_token
- client_credentials

## id_token_encryption_alg_values_supported

- RSA-OAEP

## subject_types_supported

- public

## code_challenge_methods_supported

- S256

## response_modes_supported

- fragment

## request_object_encryption_alg_values_supported

- RSA-OAEP

## scopes_supported

- offline_access
- profile
- openid
- accounts
- credit-cards-accounts
- customers
- resources
- consents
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

## dpop_signing_alg_values_supported

- ES256
- Ed25519
- EdDSA

## acr_values_supported

- urn:brasil:openbanking:loa2
- urn:mace:incommon:iap:silver

## claim_types_supported

- normal

## response_types_supported

- code id_token
