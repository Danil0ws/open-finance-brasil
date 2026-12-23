# API Enrollments for Payment Initiation - Open Finance Brasil

> Família de API para permitir o pagamento sem redirecionamento via Open Finance Brasil. — v2.3.0-rc.1

- **Versão:** 2.3.0-rc.1
- **Spec:** 3.0.0
- **Arquivo fonte:** `api_enrollments_for_payment_initiation_-_open_finance_brasil/2.3.0-rc.1.yaml`
- **Repositório:** [OpenBanking-Brasil/all-services-repo](https://github.com/OpenBanking-Brasil/all-services-repo)

## Descrição

Família de API para permitir o pagamento sem redirecionamento via Open Finance Brasil.  
Permite tanto o gerenciamento dos dispositivos vinculados as contas quanto a autorização de consentimentos criados via fluxo sem redirecionamento.

## Validação de origin nos endpoints FIDO

Durante o cadastro do cliente (DCR/DCM), o software statement assertion possui o atributo software_origin_uris, que armazena as origens autorizadas para utilização do protocolo FIDO pela iniciadora, tanto origens próprias quanto origens de páginas top-level nas quais a iniciadora opera embarcada via iframe cross-origin.   

- Nas chamadas que possuem o argumento clientDataJSON (fido-registration e authorise), a detentora deve:  
&ensp; ▪ Extrair origin do clientDataJSON e verificar que está contido em software_origin_uris.   
&ensp; ▪ Quando o campo crossOrigin do clientDataJSON for true, extrair adicionalmente o topOrigin e verificar que também está contido em software_origin_uris.  
&ensp; ▪ Quando crossOrigin for false ou estiver ausente, o campo topOrigin não deve ser avaliado.  
&ensp; ▪ A ausência de qualquer uma das origens aplicáveis em software_origin_uris deve resultar em rejeição com código ORIGEM_FIDO_INVALIDA.  
- Caso a iniciadora altere ou inclua o valor do atributo software_origin_uris, será necessária a realização de um novo processo de DCM com as detentoras

## Sobre os limites do dispositivo vinculado no Pix Automático

Existem alguns limites que estão envolvidos durante o processo de autorização de um consentimento e o envio dos pagamentos, seja do inicial avulso ou das recorrências, para Pix Automático. Os limites envolvidos e o tratamento esperado pela instituição detentora são:  
- Limite diário do vínculo: Deve ser considerado apenas durante o pagamento inicial avulso e não deve ser considerado para pagamentos que representem as recorrências de Pix Automático. 
- Limite por transação do vínculo: Deve ser considerado apenas durante o pagamento inicial avulso e não deve ser considerado para pagamentos que representem as recorrências de Pix Automático.   

Considerando que a falha no pagamento inicial avulso não implica em rejeite síncrono do consentimento de Pix Automático, problemas de limite e/ou saldo não devem impedir a criação ou autorização do consentimento.   
O valor mínimo definido pelo recebedor no âmbito do Pix Automático também não é alvo de validação durante a autorização do consentimento através desta API.   
Por fim, os limites do pagamento das recorrências a ser considerado são os definidos no consentimento de Pix Automático.

## Endpoints

### `POST /enrollments`
Criar vínculo de conta.

Método para criar um novo vínculo de conta. Retorna um enrollment em status AWAITING_RISK_SIGNALS.

### `GET /enrollments/{enrollmentId}`
Consultar vínculo de conta.

Método para consultar um vínculo de conta para iniciação de pagamento sem redirecionamento.

### `PATCH /enrollments/{enrollmentId}`
Revogar ou rejeitar vínculo de conta.

Método para revogar ou rejeitar um vínculo de conta. Após a execução com sucesso deste método irreversível, o vínculo de conta não poderá mais ser utilizado para autenticação nem autorização de iniciação de pagamentos. Os conceitos de revogação e rejeição estão associados à máquina de estados do vínculo de conta\:  • Revogação: Cancelamento de um vínculo de conta no status "AUTHORISED";  • Rejeição: Cancelamento do vínculo de conta nos status "AWATING_RISK_SIGNALS", "AWATING_ENROLLMENT" e "AWAITING_ACCOUNT_HOLDER_VALIDATION"  Cabe ao cliente desta API distinguir entre os dois cenários para determinar o motivo adequado.

### `POST /enrollments/{enrollmentId}/fido-registration-options`
Obter parâmetros para criação de credenciais FIDO2.

Método para obter os parâmetros para criação de uma nova credencial FIDO2. Um novo challenge deve ser criado **para cada enrollment, limitando a um challenge por enrollmentId**. Os parâmetros da resposta devem ser compatíveis com a definição [W3C](https://www.w3.org/TR/webauthn-2/#dictionary-makecredentialoptions)

### `POST /enrollments/{enrollmentId}/fido-registration`
Associação da credencial FIDO2 ao vínculo de conta.

O vínculo de conta deve estar no status "AWAITING_ENROLLMENT".  Após o registro com sucesso, o vínculo de conta deve transitar ao status "AUTHORISED". A falha de verificação da credencial FIDO2 deve causar a rejeição do vínculo de conta por parte da detentora, uma vez que não é possível reusar um mesmo "challenge" para mais de um registro.

### `POST /enrollments/{enrollmentId}/fido-sign-options`
Obter parâmetros para autenticação FIDO2.

Método para obter os parâmetros para autenticação a partir de uma credencial FIDO2 previamente registrada. Um novo challenge deve ser criado a cada chamada. Os parâmetros da resposta devem ser compatíveis com a [definição W3C](https://www.w3.org/TR/webauthn-2/#dictionary-assertion-options)

### `POST /enrollments/{enrollmentId}/risk-signals`
Envio de sinais de risco para iniciação do vínculo de dispositivo

Envio de sinais de risco para iniciação do vínculo de dispositivo, o status do enrollment deve estar em ```AWAITING_RISK_SIGNALS```. Após recebimento com sucesso dos sinais, o status do enrollment deve transitar para ```AWAITING_ACCOUNT_HOLDER_VALIDATION```.   Em casos de falha nesse método (HTTP Status 422), o vínculo deve transitar para ```REJECTED``` sincronamente.   Em caso de sucesso no recebimento, a instituição detentora, a seu critério e após análise das informações fornecidas, pode rejeitar esse vínculo por validações internas de segurança.

### `POST /consents/{consentId}/authorise`
Autorização de um consentimento de pagamentos na jornada sem redirecionamento

Autorização de um consentimento de pagamentos em status `AWAITING_AUTHORISATION` a partir do access_token emitido pela jornada sem redirecionamento e envio de sinais de risco.  Para pagamentos de alçadas únicas, o consentimento de pagamento deve transitar ao status `AUTHORISED` na execução com sucesso desse método.  Para pagamentos com múltiplas alçadas aprovadoras, o consentimento de pagamento ficará em `PARTIALLY_ACCEPTED` até que todos tenham autorizado.  Em caso de falha de negócio (HTTP Status Code 422), o consentimento de pagamento precisa transitar para o status `REJECTED` e seguir os motivos de rejeição presentes na API de pagamentos. Caso a detentora identifique que a conta de débito informada pelo iniciador na criação do consentimento diverge da conta de débito vinculada ao dispositivo, o detentor deve retornar o erro HTTP 422 com código `CONTA_DEBITO_DIVERGENTE_CONSENTIMENTO_VINCULO` e rejeitar o consentimento com o motivo `CONTA_NAO_PERMITE_PAGAMENTO`.  Se o iniciador, durante a criação do consentimento, omitir a conta de débito, o detentor deve considerar a conta de débito associada ao vínculo para o preenchimento do objeto `/data/debtorAccount`, presente no consentimento, após a sua autorização. Os limites relacionados ao vínculo devem ser validados apenas em momento de liquidação do pagamento, independente dele ser agendado ou imediato.

### `POST /recurring-consents/{recurringConsentId}/authorise`
Autorização de um consentimento de Pix Automático na jornada sem redirecionamento

Autorização de um consentimento de Pix Automático em status AWAITING_AUTHORISATION a partir do access_token emitido pela jornada sem redirecionamento e envio de sinais de risco. Consentimentos de alçadas únicas devem transitar para o status AUTHORISED na execução com sucesso desse método. Para consentimentos com múltiplas alçadas aprovadoras, o consentimento deverá permanecer em PARTIALLY_ACCEPTED até que todos os aprovadores tenham autorizado. Em caso de falha de negócio (HTTP Status Code 422), o consentimento de pagamento deve transitar para o status REJECTED e seguir os motivos de rejeição presentes na API de pagamentos Automáticos.   Caso a detentora identifique que a conta de débito informada pelo iniciador na criação do consentimento diverge da conta de débito vinculada ao dispositivo, o detentor deve retornar neste método o erro HTTP 422 com código CONTA_DEBITO_DIVERGENTE_CONSENTIMENTO_VINCULO e rejeitar o consentimento com o motivo CONTA_NAO_PERMITE_PAGAMENTO.   Se o iniciador, durante a criação do consentimento, omitir a conta de débito, o detentor deve considerar a conta de débito associada ao vínculo autorizado para o preenchimento do objeto /data/debtorAccount, presente no consentimento.   Os limites relacionados ao vínculo não devem ser validados durante o processo de autorização deste consentimento nem durante o ciclo de vida.
