# Completude campos PJ

# Completude campos PJ

1\. Controle de Versão

2\. Introdução e Objetivos

3\. Sobre a Métrica

3.1. Fontes informacionais

3.2. Identificação dos produtos

3.3. Identificação de PF e PJ

3.4. Campos avaliados e valores aceitos

4\. Total de Consentimentos

5\. Cálculo do Percentual de Preenchimento

5.1. Período de apuração

5.2. Denominador: Consentimentos avaliados

5.3. Numerador: Preenchidos corretamente

5.4. Não preenchido e fora do domínio

5.5. Exemplo de cálculo

6\. Cálculo das Notas

7\. Interpretação dos Resultados

7.1. A responsabilidade é do client

7.2. Válido não significa correto

7.3. Efeito nas outras abas

8\. Interpretação dos Dados no Painel

8.1. Controles

8.2. Visão macro

8.3. Preenchimento dos domínios

8.4. Quebra por client

8.5. Tabela de evidências

9\. Referências Normativas

# s11\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

18/12/2026

Versão inicial da documentação da aba **Completude PJ** do painel \[BSC\] Monitoramento PJ.

# s22\. Introdução e Objetivos

Esta aba mede a qualidade dos três campos que identificam a pessoa jurídica (PJ) no Open Finance: **tipo de pessoa**, **porte da empresa** e **natureza jurídica**. O objetivo é mostrar quanto de cada campo chega preenchido corretamente, qual é o problema quando não chega e quais clients precisam corrigir o reporte.

Todas as outras abas do painel dependem desses campos. Sem eles, não é possível separar PF de PJ nem abrir os resultados por porte e por natureza jurídica.

Nenhuma métrica apresentada neste painel utiliza os dados de instituições marcadas como ambiente de teste (FVP). As instituições desconsideradas correspondem aos seguintes orgid:

-   d7384bd0-842f-43c5-be02-9d2b2d5efc2c
    
-   1dbfe32a-5f1e-4841-a30c-9f1b5f24ad36
    
-   b2a8233c-eda6-4c46-8263-813d71508f1b
    

Instituições inativas no cadastro também não são exibidas.

# s33\. Sobre a Métrica

Para cada campo, a aba apresenta o **percentual de preenchimento**, que é a parte dos consentimentos criados no mês com o campo preenchido corretamente, e uma **nota** de 0 a 10. Cada campo é medido separadamente.

## s3\_13.1. Fontes informacionais

A apuração usa como fonte a **Plataforma de Coleta de Métricas (PCM)**.

**Base**

**O que fornece**

**Clientes** (PCM)

Criação do consentimento de dados, com os campos reportados pelo client em additionalInfo.

**Pagamentos** (PCM)

Criação do consentimento de pagamento e do vínculo, com os campos reportados pelo client em additionalInfo.

**Cadastro de instituições**

Nome, conglomerado, situação e marcação de FVP.

## s3\_23.2. Identificação dos produtos

A aba reúne os cinco produtos. A separação é feita pelo método HTTP POST, pelo endpoint e, quando necessário, por um filtro de additionalInfo.

**Produto**

**Endpoint**

**Filtro de AdditionalInfo**

**Dados de Clientes**

/open-banking/consents/v3/consents

Não se aplica

**Pagamento com Redirecionamento**

/open-banking/payments/v5/consents

Fluxo de autorização diferente de FIDO\_FLOW ou nulo

**Pix Automático**

/open-banking/automatic-payments/v2/recurring-consents

paymentType = 'AUTOMATIC'

**Transferência Inteligente**

/open-banking/automatic-payments/v2/recurring-consents

paymentType diferente de AUTOMATIC (inclui SWEEPING e nulo)

**Pagamento sem Redirecionamento (Vínculo)**

/open-banking/enrollments/v2/enrollments

Não se aplica

## s3\_33.3. Identificação de PF e PJ

A regra é a mesma das outras abas. Basta **um** dos critérios para o consentimento ser classificado como PJ.

**Classificação**

**Critério**

**PJ**

personType igual a PJ ou PESSOA\_JURIDICA; **ou**

porte da empresa preenchido (diferente de vazio e 00); **ou**

natureza jurídica preenchida (diferente de vazio e 0000).

**PF**

Todos os demais consentimentos criados com sucesso.

A PF é definida por exclusão. Se o client não informar **nenhum** dos três campos de uma empresa, o consentimento será contado como PF. Nesse caso, o problema aparece somente no Tipo de pessoa, e não em Porte nem em Natureza jurídica.

## s3\_43.4. Campos avaliados e valores aceitos

Os campos são reportados pelo client na criação do consentimento. O valor é comparado **exatamente como chegou**, sem retirar espaços e sem converter minúsculas em maiúsculas.

**Campo no painel**

**Campo reportado**

**Quem é avaliado**

**O que é aceito**

**Tipo de pessoa**

personType

PF e PJ

PF, PJ, PESSOA\_NATURAL ou PESSOA\_JURIDICA

**Porte**

porteEmpresa, no objeto companyProfileInfo

Somente PJ

Dois dígitos, exceto 00

**Natureza jurídica**

naturezaJuridica, no objeto companyProfileInfo

Somente PJ

Quatro dígitos, entre os 93 códigos aceitos pelo painel

▾ **Códigos de natureza jurídica aceitos**

**Grupo**

**Códigos**

**1\. Administração Pública**

1015 1023 1031 1040 1058 1066 1074 1082 1104 1112 1120 1139 1147 1155 1163 1171 1180 1198 1210 1228 1236 1244 1252 1260 1279 1287 1295 1309 1317 1325 1333 1341

**2\. Entidades Empresariais**

2011 2038 2046 2054 2062 2070 2089 2097 2100 2127 2135 2143 2151 2160 2178 2194 2216 2224 2232 2240 2259 2267 2275 2283 2291 2305 2313 2321 2330 2348 2356

**3\. Entidades sem Fins Lucrativos**

3034 3069 3077 3085 3107 3115 3131 3204 3212 3220 3239 3247 3255 3263 3271 3280 3298 3301 3310 3328 3999

**4\. Pessoas Físicas**

4014 4022 4081 4090 4111 4120

**5\. Organizações Internacionais e Outras Instituições Extraterritoriais**

5010 5029 5037

A obrigatoriedade, o formato e a origem de cada campo estão em Regras de Obrigatoriedade (additionalInfo). Porte e natureza jurídica são obrigatórios para clientes PJ e devem vir da base oficial do CNPJ.

# s44\. Total de Consentimentos

A aba avalia os consentimentos **criados com sucesso** no mês: solicitações com retorno 2xx e com identificador do consentimento (ou do vínculo). É o mesmo universo da etapa **02\. Solicitação com sucesso** da aba **Funil de Conversão**, com os cinco produtos somados.

Quando um mesmo consentimento tem mais de uma solicitação no mês, é considerada **somente a mais recente**. São desconsiderados os consentimentos em que client e server são a mesma instituição.

# s55\. Cálculo do Percentual de Preenchimento

**% DE PREENCHIMENTO = (CONSENTIMENTOS COM O CAMPO PREENCHIDO CORRETAMENTE) / (CONSENTIMENTOS AVALIADOS)**

## s5\_15.1. Período de apuração

O período segue a regra do painel \[BSC\] Produtos, descrita em "Período de apuração" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334), na versão marcada como **VIGENTE**. A referência **novembro/2026**, usada nos exemplos deste documento, vai de **31/10/2026 a 27/11/2026**.

## s5\_25.2. Denominador: Consentimentos avaliados

O denominador muda conforme o campo, porque porte e natureza jurídica só existem para a PJ:

**Campo**

**Consentimentos avaliados**

**Tipo de pessoa**

Todos os consentimentos criados com sucesso, de PF e de PJ.

**Porte** e **Natureza jurídica**

Somente os consentimentos de PJ (seção 3.3).

## s5\_35.3. Numerador: Preenchidos corretamente

O numerador conta os consentimentos em que o campo tem um dos valores aceitos da seção 3.4.

## s5\_45.4. Não preenchido e fora do domínio

Todo consentimento que não entra no numerador é **não válido** e tem uma destas duas situações:

**Situação**

**O que significa**

**Não preenchido**

O campo não veio ou veio em branco.

**Fora do domínio**

O campo veio, mas com um valor que não é aceito.

Os casos fora do domínio são separados por tipo, para indicar o que precisa ser corrigido:

**Campo**

**Tipo**

**Exemplos**

**Tipo de pessoa**

Minúscula ou espaço

pj, ou PJ com um espaço no final

**Tipo de pessoa**

Valor fora da lista

Qualquer outro texto, como JURIDICA

**Porte**

Porte 00

00

**Porte**

Texto, um dígito ou traço

ME, 1, -

**Natureza jurídica**

4 dígitos fora da tabela (CNAE)

Código da atividade econômica (CNAE) enviado no lugar da natureza, 0000 ou 8885

**Natureza jurídica**

Texto, um dígito ou traço

LTDA, 206-2, -

**VÁLIDO + NÃO PREENCHIDO + FORA DO DOMÍNIO = 100% DOS CONSENTIMENTOS AVALIADOS**

## s5\_55.5. Exemplo de cálculo

O exemplo usa os dados de **novembro/2026**, com todos os produtos e todas as instituições:

**Tipo de pessoa**

**Porte**

**Natureza jurídica**

Consentimentos avaliados

49,0 mi (PF e PJ)

721,5 mil (PJ)

721,5 mil (PJ)

Preenchidos corretamente

49,0 mi

678,8 mil

650,5 mil

Não preenchidos

61

34,6 mil

34,6 mil

Fora do domínio

0

8,1 mil

36,4 mil

**Percentual de preenchimento**

**99,9%**

**94,1%**

**90,2%**

**Nota**

**9,9**

**0**

**0**

**% DE PREENCHIMENTO DO PORTE = 678,8 mil / 721,5 mil = 94,1%**

O percentual só aparece como **100%** quando não há nenhum caso não válido. No Tipo de pessoa, 61 casos em 49 milhões já levam o valor exibido para 99,9%.

# s66\. Cálculo das Notas

A nota vai de 0 a 10 e depende somente do percentual de preenchimento do campo. Cada ponto percentual abaixo de 100% tira **3 pontos** da nota:

**NOTA = 10 - 3 x (100 - % DE PREENCHIMENTO)**

**% de preenchimento**

**100%**

**99,5%**

**99%**

**98%**

**97%**

**96,7% ou menos**

**Nota**

10

8,5

7

4

1

0

-   A nota é exibida com uma casa decimal, **sem arredondar para cima**. Por isso, o Tipo de pessoa tem nota 9,9, e não 10.
    
-   A nota mínima é 0.
    
-   A nota é calculada depois da soma dos volumes do recorte escolhido. Ela muda conforme os filtros, e a nota de um grupo **não** é a média das notas das instituições.
    

Exemplo do Porte em novembro/2026: faltam 5,9 pontos percentuais para 100%. Como 3 x 5,9 = 17,7, que é mais do que os 10 pontos possíveis, a nota é **0**.

Esta regra é própria da Completude. Ela não usa Top 3, Taxa de Tolerância nem Taxa de Diagnóstico, que valem para as abas Funil de Conversão e Funil de Efetivação.

**Nota 0 não significa campo vazio.** Um campo com 94,1% de preenchimento tem nota 0. Leia sempre a nota junto com o percentual.

# s77\. Interpretação dos Resultados

## s7\_17.1. A responsabilidade é do client

Os três campos são reportados pelo **client** (instituição receptora ou iniciadora) na criação do consentimento. É ele quem precisa corrigir o preenchimento.

Ao filtrar um server, a aba mostra a qualidade dos consentimentos que ele **recebeu**. O resultado não representa uma falha de reporte do server.

## s7\_27.2. Válido não significa correto

A aba verifica se o valor está entre os aceitos, e não se ele corresponde ao cadastro da empresa. Se o client reportar um porte válido, mas diferente do porte real da empresa, o campo será contado como preenchido corretamente.

No Porte, são aceitos dois dígitos quaisquer, exceto 00. Um código como 02 é válido aqui, mas nas outras abas aparece como **Não informado**, porque elas só reconhecem 01 (ME), 03 (EPP) e 05 (Demais).

## s7\_37.3. Efeito nas outras abas

Um problema de preenchimento muda o que se vê nas abas Funil de Conversão, Funil de Efetivação e Uso de Consentimento:

**Problema**

**O que acontece nas outras abas**

Nenhum dos três campos identifica a PJ

O consentimento da empresa é contado como **PF**.

Porte não preenchido ou fora do domínio

O consentimento de PJ aparece com porte **Não informado**.

Natureza não preenchida ou fora do domínio

O consentimento de PJ aparece com natureza **Não informado**.

Na aba **Visão Geral**, as notas desta aba formam a nota de Completude. Na PF, ela é a nota do Tipo de pessoa. Na PJ, é a média dos três campos.

# s88\. Interpretação dos Dados no Painel

## s8\_18.1. Controles

O painel responde aos filtros selecionados em **Controles**. Para retornar à visão sem filtros, basta selecionar "Redefinir para original".

![Topo do painel com a opção Redefinir para original destacada](images/att_0_for_2311389204.png)

Desta forma, têm-se em "**Controles**":

![Controles da aba Completude PJ](images/att_1_for_2311389204.png)

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem de acordo com os dados mais recentes ou **Redefinir** o filtro.

**Campos**

**Descrição**

**Data de Referência**

Seleciona o mês de referência, no formato YYYY-MM-01, conforme o período de apuração (seção 5.1).

**Referência**

Seleciona o conglomerado analisado, no papel definido pelo filtro "Visão" (nota abaixo).

**Contraparte**

Seleciona o conglomerado da outra ponta.

**Produtos**

Seleciona um ou mais dos cinco produtos (seção 3.2). Em "Tudo", os cinco são somados.

O filtro **Visão** não aparece nesta aba, mas a seleção feita nas outras abas **continua valendo aqui**:

-   **Visão = Server:** Referência filtra os servers e Contraparte filtra os clients. Para analisar um client, use **Contraparte**.
    
-   **Visão = Client:** Referência filtra os clients e Contraparte filtra os servers. Para analisar um client, use **Referência**.
    

Os filtros Porte de Empresa, Natureza Jurídica e Modalidade das outras abas não alteram a Completude PJ.

## s8\_28.2. Visão macro

A aba inicia com o resultado do mês de cada campo, conforme os filtros selecionados. Cada linha é um campo.

![Visão macro da aba Completude PJ](images/att_2_for_2311389204.png)

**Elemento**

**O que mostra**

**Legenda**

Escala da nota, definições e valores aceitos em cada campo.

**Nota**

Nota do campo, de 0 a 10 (seção 6).

**Percentual de preenchimento**

Preenchidos corretamente divididos pelo total (seção 5).

**Total de consentimentos**

Consentimentos avaliados (seção 5.2): PF e PJ no Tipo de pessoa, somente PJ em Porte e Natureza jurídica.

**Preenchidos corretamente**

Consentimentos com um valor aceito (seção 5.3).

## s8\_38.3. Preenchimento dos domínios

Esta seção mostra **por que** um campo não é válido. Cada campo tem até três barras, e cada barra abre o trecho vermelho da barra de cima.

![Preenchimento dos domínios em cada campo](images/att_3_for_2311389204.png)

**Barra**

**O que mostra**

**O percentual é sobre**

**Válido x não válido**

Parte válida (verde) e não válida (vermelha).

Todos os consentimentos avaliados

**Não válido**

Divisão entre Não preenchido e Fora do domínio (seção 5.4).

Os não válidos

**Fora do domínio**

Divisão entre os tipos de valor fora do domínio (seção 5.4).

Os fora do domínio

As barras de baixo só aparecem quando há casos. Por isso, o Tipo de pessoa tem duas barras em novembro/2026: não houve nenhum valor fora do domínio.

Ao passar o mouse sobre uma barra, o painel mostra também a **quantidade** de consentimentos:

![Quantidade exibida ao passar o mouse sobre a barra de não preenchido do Porte](images/att_4_for_2311389204.png)

**Exemplo de leitura:** em novembro/2026, 5,9% dos consentimentos de PJ não têm porte válido. Desses, 81,1% não vieram preenchidos e 18,9% vieram fora do domínio. Entre os fora do domínio, 92,6% são porte 00. Na Natureza jurídica, 99,8% dos casos fora do domínio têm quatro dígitos que não estão na tabela, como os códigos de CNAE.

## s8\_48.4. Quebra por client

Esta tabela mostra o preenchimento de cada client e indica onde está concentrado o problema. São listados **todos** os clients, do maior para o menor em consentimentos de PJ. A linha **Sistema** é o total do recorte.

![Percentual de preenchimento por client](images/att_5_for_2311389204.png)

**Coluna**

**Descrição**

**Consentimentos**

Consentimentos de PF e PJ criados com sucesso. É a base do Tipo de pessoa.

**Consentimentos PJ**

Somente os de PJ. É a base de Porte e Natureza jurídica.

**Válido**

Percentual preenchido corretamente.

**Não preenchido**

Percentual que não veio ou veio em branco.

**Fora do domínio**

Percentual que veio com um valor não aceito.

-   Em cada campo, as três colunas somam 100%.
    
-   O traço indica que o client não tem consentimento de PJ no recorte.
    
-   O valor <0,1% indica que existem casos, mas em percentual muito baixo.
    
-   Só as colunas **Não preenchido** e **Fora do domínio** têm cor. A cor fica mais forte a cada 1/3 de ponto percentual, que equivale a 1 ponto da nota, e chega ao máximo em 3,3%, quando a nota do campo já é 0.
    

**Como usar:** compare o percentual com o volume. Um percentual alto em um client pequeno quase não muda o resultado do sistema. Em um client grande, um percentual menor pode pesar mais.

## s8\_58.5. Tabela de evidências

Esta tabela lista os consentimentos com problema, para que o client localize a chamada e corrija o reporte. Ela aparece no capítulo 4 do painel.

![Tabela de evidências filtrada por Fora do domínio](images/att_6_for_2311389204.png)

**Coluna**

**Descrição**

**Dia**

Data da solicitação de consentimento.

**Client**

Instituição que reportou o campo. É a responsável pela correção.

**Server**

Instituição que recebeu a solicitação.

**Campo**

Tipo de pessoa, Porte ou Natureza jurídica.

**Tipo de problema**

Não preenchido ou Fora do domínio (seção 5.4).

**Tipo de inválido**

Tipo do valor fora do domínio (seção 5.4). Aparece como null quando o campo não foi preenchido.

**xfapiid**

Identificador da chamada (fapiInteractionId), usado para localizar o reporte na PCM.

**Valor preenchido**

Valor exatamente como foi reportado. Aparece como null quando o campo não foi preenchido.

Cada linha é um campo com problema em um consentimento. Se o mesmo consentimento tiver problema em Porte e em Natureza jurídica, ele aparece em **duas linhas**, com o mesmo xfapiid.

Ao lado da tabela, o **Filtro do tipo de problema** permite ver somente os casos **Não preenchido** ou **Fora do domínio**. Ele altera apenas esta tabela.

# s99\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026
    
-   Manual de Monitoramento do Open Finance, versão 3.0
    
-   Resolução Conjunta nº 1, de 4 de maio de 2020: disposições gerais sobre implementação do Open Finance
    
-   Resolução BCB nº 32, de 29 de outubro de 2020: requisitos técnicos e procedimentos operacionais do Open Finance
    
-   Regras de Obrigatoriedade (additionalInfo)
    
-   [Documentação da Taxa de Conversão, item monitorado 2.6.2 (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334)
