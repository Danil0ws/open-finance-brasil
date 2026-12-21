# Informações Gerais - Canais de Atendimento - v2.0.0

22

## **Prefixo:**

\- Prefixo dos endpoints: /channels/v2

## **Dependências próprias** : (_GET_ /channels/v2/branches)

Obtém a lista de dependências próprias da instituição financeira.

Dependência própria é o espaço físico destinado ao atendimento ao público.

### Visão de alto nível das estruturas de dados

![TLD\_Branches\_v1-e38ebd74.png](images/TLD_Branches_v1-e38ebd74.png)

### Orientações de preenchimento​

Campo: data/identification/checkDigit​

-   Em caso de ausência do dígito no campo `checkDigit`, o preenchimento deverá ser realizado com o valor zero (0).
    

### Dicionário de dados

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/getBranches_v2.csv)

## **Canais de atendimento eletrônico** : _(GET_ /channels/v2/electronic-channels)

Obtém a lista de canais eletrônicos próprios da instituição financeira.

Esse _endpoint_ retorna os possíveis canais de atendimento eletrônico, bem como suas informações, serviços prestados e formas de acesso.

### Visão de alto nível das estruturas de dados

![TLD\_ElectronicChannels\_v1-e494dd91.png](images/TLD_ElectronicChannels_v1-e494dd91.png)

### Dicionário de dados

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/getElectronicChannels_v2.csv)

## **Canais de atendimento telefônico** : (_GET_ /channels/v2/phone-channels)

Obtém a lista de canais telefônicos próprios da instituição financeira.

Esse _endpoint_ retorna os possíveis canais de atendimento telefônico bem como suas informações, serviços prestados e formas de acesso.

### Visão de alto nível das estruturas de dados

![TLD\_PhoneChannels\_v1-c35539ed.png](images/TLD_PhoneChannels_v1-c35539ed.png)

### Dicionário de dados

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/getPhoneChannels_v2.csv)

## **Correspondentes Bancários** : (_GET_ /channels/v2/banking-agents)

Obtém a lista de Correspondentes bancários.

### Visão de alto nível das estruturas de dados

![TLD\_Banking\_Agents\_v1-43e08403.png](images/TLD_Banking_Agents_v1-43e08403.png)

### Dicionário de dados

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/getBankingAgents_v2.csv)

## **Terminais de autoatendimento compartilhados** : (_GET_ /channels/v2/shared-automated-teller-machines)

Obtém a lista de terminais compartilhados de autoatendimento da instituição financeira.

### Visão de alto nível das estruturas de dados

![TLD\_Shared\_Automated\_Teller\_Machines\_v1-8ce1084b.png](images/TLD_Shared_Automated_Teller_Machines_v1-8ce1084b.png)

### Dicionário de dados

[Fazer download do dicionário de dados](https://openbanking-brasil.github.io/openapi/dictionary/getSharedAutomatedTellerMachines_v2.csv)
