# Edição do vínculo de dispositivo - v2.3.0-rc.1 - [SV] Vínculo de dispositivo

## Campos passíveis de edição e suas condições:

O produto Vinculo de dispositivo possui características de edição de campos que podem ser realizadas em ambiente do detentor.  
Nas tabelas abaixo foram listados os campos, o ambiente em que será editado, o tipo de mudança (ex. aumentar/reduzir valor), se o usuário precisará estar presente e ser redirecionado ou não para confirmar essa alteração. Apenas vínculos em estado AUTHORISED podem ser editados, independente do produto ao qual estão associados.

Na vinculação inicial, os campos `transactionLimit` e `dailyLimit` devem ser apresentados sem preenchimento. Após a autorização do vínculo, o usuário pagador poderá definir, aumentar, reduzir ou retirar esses limites.

**Campo**

**Presença do usuário**

**Anuência do usuário?**

**Quem edita?**

**Campo possui valor antes da alteração?**

**Tipo de alteração**

**Exige redirecionamento?**

**Exemplo**

**Webhook**

`transactionLimit`

Necessária

Sim

Usuário pagador

Sim

Aumentar o valor

Não

Limite por transação passa de R$ 700 para R$ 900

Sim

`transactionLimit`

Necessária

Sim

Usuário pagador

Sim

Reduzir o valor

Não

Limite por transação passa de R$ 700 para R$ 300

Sim

`transactionLimit`

Necessária

Sim

Usuário pagador

Não

Definir valor

Não

Limite por transação não definido passa a ser de R$ 800

Sim

`transactionLimit`

Necessária

Sim

Usuário pagador

Sim

Indefinir valor

Não

Limite por transação definido em R$ 800 passa a ser indefinido

Sim

`dailyLimit`

Necessária

Sim

Usuário pagador

Sim

Aumentar o valor

Não

Limite diário passa de R$ 1.000 para R$ 1.500

Sim

`dailyLimit`

Necessária

Sim

Usuário pagador

Sim

Reduzir o valor

Não

Limite diário passa de R$ 1.000 para R$ 500

Sim

`dailyLimit`

Necessária

Sim

Usuário pagador

Não

Definir valor

Não

Limite diário não definido passa a ser de R$ 1.000

Sim

`dailyLimit`

Necessária

Sim

Usuário pagador

Sim

Indefinir valor

Não

Limite diário definido em R$ 1.000 passa a ser indefinido

Sim

`expirationDateTime`\*

Necessária

Sim

Usuário pagador

Sim

Aumentar o prazo de expiração

Não

Vínculo com expiração em 01/01/2027 passa a expirar em 01/12/2027

Sim

`expirationDateTime`\*

Necessária

Sim

Usuário pagador

Sim

Reduzir o prazo de expiração

Não

Vínculo com expiração em 01/12/2027 passa a expirar em 01/06/2027

Sim

`expirationDateTime`\*

Necessária

Sim

Usuário pagador

Não

Definir prazo

Não

Vínculo com prazo indeterminado passa a expirar em 01/12/2027

Sim

`expirationDateTime`\*

Necessária

Sim

Usuário pagador

Sim

Indefinir prazo

Não

Vínculo com expiração em 01/12/2027 passa a ter prazo indeterminado

Sim

Legenda: \* Possível de edição apenas para vínculos criados a partir da versão 2.2.0 da API Vinculo de dispositivos

Quando `transactionLimit` ou `dailyLimit` passar a ser indefinido, isso significa que não haverá um limite adicional específico estabelecido no vínculo. A ausência do valor não deve ser interpretada como limite igual a zero, permanecendo aplicáveis os limites Pix da instituição detentora.
