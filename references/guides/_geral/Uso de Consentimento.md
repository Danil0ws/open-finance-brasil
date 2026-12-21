# Uso de Consentimento

# Uso de Consentimento

1\. Controle de Versão

2\. Introdução e Objetivos

3\. Sobre a Métrica

3.1. Fontes informacionais

3.2. Identificação dos produtos e das famílias

3.3. Identificação de PF e PJ

3.4. Porte da empresa e natureza jurídica

4\. O que conta como uso

5\. Cálculo dos Indicadores

5.1. Período de apuração

5.2. Consentimentos com uso

5.3. Chamadas de dados

5.4. Chamadas por consentimento

5.5. Famílias por consentimento

5.6. Exemplo de cálculo para PF e PJ

6\. Interpretação dos Resultados

6.1. Sem meta e sem nota

6.2. Uso não é conversão

6.3. O que soma e o que não soma

7\. Outras métricas do painel

7.1. Comparação entre PJ e PF

7.2. Percentual do sistema

7.3. Distribuição por porte e por natureza jurídica

8\. Interpretação dos Dados no Painel

8.1. Controles

8.2. Visão macro

8.3. Distribuição de uso

8.4. Distribuição de chamadas por família

8.5. Usos através da contraparte

8.6. Tendência

9\. Referências Normativas

# s11\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

15/12/2026

Versão inicial da documentação da aba **Uso de Consentimento** do painel \[BSC\] Monitoramento PJ.

# s22\. Introdução e Objetivos

Esta aba mostra o que acontece **depois** da autorização: quantos consentimentos foram usados no mês, quantas chamadas fizeram e quais dados foram buscados. O objetivo é comparar o uso de pessoa física (PF) e de pessoa jurídica (PJ) e mostrar em que portes, naturezas jurídicas, famílias de dados e instituições ele se concentra.

Ela complementa as abas **Funil de Conversão**, que mostra a criação do consentimento, e **Funil de Efetivação**, que mostra a liquidação dos pagamentos.

Nenhuma métrica apresentada neste painel utiliza os dados de instituições marcadas como ambiente de teste (FVP). As instituições desconsideradas correspondem aos seguintes orgid:

-   d7384bd0-842f-43c5-be02-9d2b2d5efc2c
    
-   1dbfe32a-5f1e-4841-a30c-9f1b5f24ad36
    
-   b2a8233c-eda6-4c46-8263-813d71508f1b
    

Instituições inativas no cadastro também não são exibidas.

# s33\. Sobre a Métrica

A aba acompanha quatro indicadores, sempre com PF e PJ lado a lado:

**I. Consentimentos com uso:** quantidade de consentimentos com pelo menos uma chamada de sucesso no mês.

**II. Chamadas de dados:** quantidade de chamadas de sucesso feitas por esses consentimentos.

**III. Chamadas por consentimento:** média de chamadas de cada consentimento com uso.

**IV. Famílias por consentimento:** média de famílias de dados diferentes usadas por consentimento, entre as 13 disponíveis. Só existe em Dados de Clientes.

## s3\_13.1. Fontes informacionais

A apuração usa como fonte a **Plataforma de Coleta de Métricas (PCM)**.

**Base**

**O que fornece**

**Clientes** (PCM)

Chamadas de consulta aos dados dos clientes, reportadas pela instituição receptora (client).

**Pagamentos** (PCM)

Solicitações de pagamento, reportadas pela instituição iniciadora (client).

**Consentimentos de PJ**

Tipo de pessoa, porte e natureza jurídica de cada consentimento.

**Cadastro de instituições**

Nome, conglomerado, situação e marcação de FVP.

## s3\_23.2. Identificação dos produtos e das famílias

O filtro **Produtos** tem duas opções: **Dados de Clientes** e **Pagamentos**.

Em **Dados de Clientes**, o uso é aberto em 13 famílias, identificadas pelo endpoint da chamada (/open-banking/{família}/...):

**Família no painel**

**Endpoint**

**Família no painel**

**Endpoint**

**Cadastro**

customers

**Renda fixa de crédito**

credit-fixed-incomes

**Contas**

accounts

**Fundos**

funds

**Cartão de crédito**

credit-cards-accounts

**Renda variável**

variable-incomes

**Empréstimos**

loans

**Títulos do Tesouro**

treasure-titles

**Financiamentos**

financings

**Câmbio**

exchanges

**Direitos creditórios**

invoice-financings

**Adiantamento a depositantes**

unarranged-accounts-overdraft

**Renda fixa bancária**

bank-fixed-incomes

Em **Pagamentos**, os quatro produtos são apresentados juntos e o produto ocupa o lugar da família:

**Produto**

**Endpoint**

**Filtro de AdditionalInfo**

**Pagamento com Redirecionamento**

endpoints que contêm pix/payments

authorisationFlow = 'HYBRID\_FLOW'

**Pagamento sem Redirecionamento**

endpoints que contêm pix/payments

authorisationFlow = 'FIDO\_FLOW'

**Transferência Inteligente**

endpoints que contêm pix/recurring-payments

authorisationFlow = 'HYBRID\_FLOW' **e**

paymentType igual a SWEEPING ou nulo

**Pix Automático**

endpoints que contêm pix/recurring-payments

authorisationFlow = 'HYBRID\_FLOW' **e**

paymentType = 'AUTOMATIC'

## s3\_33.3. Identificação de PF e PJ

O uso herda o tipo de pessoa do consentimento, definido na sua criação pelo que o client reportou.

**Classificação**

**Critério**

**PJ**

O consentimento foi criado com um dos dados abaixo:

personType igual a PJ ou PESSOA\_JURIDICA; **ou**

porte da empresa preenchido (diferente de vazio e 00); **ou**

natureza jurídica preenchida (diferente de vazio e 0000).

**PF**

Todos os demais consentimentos com uso.

A PF é definida por exclusão. Um consentimento usado no mês pode ter sido criado há vários meses. Se ele não for encontrado na base de consentimentos de PJ, o uso será contado como PF.

## s3\_43.4. Porte da empresa e natureza jurídica

Porte e natureza jurídica só existem para a PJ. Os códigos reportados são agrupados da seguinte forma:

**Porte**

**Código**

**Descrição**

**ME**

01

Microempresa, com receita bruta de até R$ 360 mil por ano.

**EPP**

03

Empresa de Pequeno Porte, com receita acima de R$ 360 mil e até R$ 4,8 milhões por ano.

**Demais**

05

Sem enquadramento como ME ou EPP.

**Não informado**

Vazio ou outro valor

Porte ausente ou fora dos códigos acima.

**Código**

**Natureza jurídica**

**Código**

**Natureza jurídica**

2062

Sociedade Empresária Limitada

2321

Sociedade Unipessoal de Advocacia

2135

Empresário (Individual)

3220

Organização Religiosa

2232

Sociedade Simples Pura

3999

Associação Privada

2240

Sociedade Simples Limitada

2054

Sociedade Anônima Fechada

Os demais códigos da tabela oficial aparecem como **Outras naturezas**. Valores vazios ou fora da tabela aparecem como **Não informado**.

# s44\. O que conta como uso

Uso é toda **chamada com sucesso** feita com um consentimento já autorizado, reportada pelo client. O que é contado depende do produto:

**Produto**

**O que conta como chamada**

**O que conta como consentimento**

**Dados de Clientes**

Cada GET com retorno 2xx em uma das 13 famílias

consentId

**Pagamento com Redirecionamento**

Cada POST de pagamento com retorno 2xx

consentId

**Pagamento sem Redirecionamento**

Cada POST de pagamento com retorno 2xx

enrollmentId do vínculo, obtido na autorização do consentimento (POST .../consents/{consentId}/authorise) na semana ou no dia anterior

**Transferência Inteligente**

Cada POST de pagamento com retorno 2xx

recurringConsentId ou, na ausência dele, consentId

**Pix Automático**

Cada POST de pagamento com retorno 2xx

Ciclo de cobrança: recurringConsentId (ou consentId) + paymentReference

Nos pagamentos, o **resultado** do pagamento não importa para o uso. Um pagamento rejeitado ou cancelado também conta como chamada, porque o consentimento foi usado. O resultado é analisado na aba **Funil de Efetivação**.

São desconsideradas as chamadas sem identificador do consentimento. Em Dados de Clientes, também as que têm relatos inconsistentes entre as duas pontas (PAIRED\_INCONSISTENT). No Pix Automático, também as que não têm paymentReference.

# s55\. Cálculo dos Indicadores

## s5\_15.1. Período de apuração

O período segue a regra do painel \[BSC\] Produtos, descrita em "Período de apuração" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334), na versão marcada como **VIGENTE**. A referência **novembro/2026**, usada nos exemplos deste documento, vai de **31/10/2026 a 27/11/2026**.

O período vale para a **data da chamada**, e não para a data de criação do consentimento. Um consentimento autorizado em um mês anterior entra no mês em que foi usado.

## s5\_25.2. Consentimentos com uso

Quantidade de consentimentos com **pelo menos uma chamada** no período. Cada consentimento conta **uma vez** por par de instituições (client e server), não importa quantas chamadas tenha feito.

**CONSENTIMENTOS COM USO = QTD DE CONSENTIMENTOS DIFERENTES COM PELO MENOS 1 CHAMADA**

## s5\_35.3. Chamadas de dados

Soma de todas as chamadas com sucesso dos consentimentos com uso, conforme a seção 4.

**CHAMADAS DE DADOS = SOMA DAS CHAMADAS COM SUCESSO NO PERÍODO**

## s5\_45.4. Chamadas por consentimento

Mostra a intensidade do uso: quantas chamadas cada consentimento faz, em média, no período.

**CHAMADAS POR CONSENTIMENTO = (CHAMADAS DE DADOS) / (CONSENTIMENTOS COM USO)**

## s5\_55.5. Famílias por consentimento

Mostra a variedade do uso: quantas famílias de dados diferentes cada consentimento usa, em média, no mês. Uma família conta uma vez por consentimento, mesmo com várias chamadas.

**FAMÍLIAS POR CONSENTIMENTO = (SOMA DAS FAMÍLIAS USADAS POR CADA CONSENTIMENTO) / (CONSENTIMENTOS COM USO)**

Em **Pagamentos**, o indicador não se aplica e aparece como um traço.

## s5\_65.6. Exemplo de cálculo para PF e PJ

O exemplo usa os dados de **novembro/2026** para **Dados de Clientes**, com todas as instituições:

**PF**

**PJ**

**Comparação**

Consentimentos com uso

218,3 mi

2,2 mi

PJ é 1,0% do total

Chamadas de dados

29,5 bi

607,2 mi

PJ é 2,0% do total

**Chamadas por consentimento**

**135,2**

**281,4**

PJ / PF = **2,08x**

**Famílias por consentimento**

**3,19**

**3,28**

PJ - PF = **+0,09**

**Leitura:** a PJ tem poucos consentimentos em uso, mas cada um faz cerca do dobro de chamadas da PF. O número de famílias por consentimento é próximo nos dois públicos.

As médias são calculadas com os volumes exatos. Com os valores arredondados da tela, o resultado pode variar.

# s66\. Interpretação dos Resultados

## s6\_16.1. Sem meta e sem nota

Esta aba é de **diagnóstico**. Diferente dos funis de conversão e de efetivação, o uso não tem Top 3, Taxa de Tolerância, Taxa de Diagnóstico nem nota. Um valor alto ou baixo não é, por si só, bom ou ruim: depende do caso de uso da instituição.

A referência de comparação é sempre relativa: PJ contra PF, ou cada linha contra a linha **Sistema**.

## s6\_26.2. Uso não é conversão

Os números desta aba **não podem ser conciliados** com os do Funil de Conversão:

**Funil de Conversão**

**Uso de Consentimento**

**O que conta**

Consentimentos **solicitados** no mês

Consentimentos **usados** no mês

**Quando foi autorizado**

No próprio período ou até 7 dias depois

Neste mês ou em qualquer mês anterior

**Pergunta respondida**

Quantos clientes concluíram a autorização?

Quantos consentimentos estão sendo usados, e como?

Os consentimentos com uso não são uma parte dos consentimentos autorizados no mês. Não divida um pelo outro para obter um percentual de utilização.

## s6\_36.3. O que soma e o que não soma

**Indicador**

**Soma entre semanas?**

**Soma entre famílias?**

**Chamadas de dados**

**Sim.** As semanas somam o total do mês.

**Sim.** As famílias somam o total.

**Consentimentos com uso**

**Não.** O mesmo consentimento pode ser usado em várias semanas.

**Não.** O mesmo consentimento pode usar várias famílias.

**Médias** (por consentimento)

**Não**

**Não**

# s77\. Outras métricas do painel

## s7\_17.1. Comparação entre PJ e PF

A linha de baixo da Visão macro compara os dois públicos. O cálculo muda conforme o indicador:

**Indicador**

**Comparação**

**Como ler**

Consentimentos com uso e chamadas de dados

PJ / (PF + PJ)

Participação da PJ no total.

Chamadas por consentimento

PJ / PF

Quantas vezes a média da PJ é a da PF. Acima de 1, a PJ usa mais.

Famílias por consentimento

PJ - PF

Diferença em número de famílias. Positivo quando a PJ usa mais.

## s7\_27.2. Percentual do sistema

Peso de cada linha (família ou contraparte) no total do recorte. A coluna soma 100%, e a linha **Sistema** é o total.

**% DO SISTEMA = VOLUME DA LINHA / VOLUME DO SISTEMA**

## s7\_37.3. Distribuição por porte e por natureza jurídica

Nas tabelas, o volume da PJ de cada linha é distribuído em dois grupos de colunas: porte e natureza jurídica. **Cada grupo soma 100% da PJ** daquela linha. Quanto maior o percentual, mais forte é a cor.

**% DO PORTE = VOLUME DA PJ NAQUELE PORTE / VOLUME TOTAL DA PJ NA LINHA**

**% DA NATUREZA = VOLUME DA PJ NAQUELA NATUREZA / VOLUME TOTAL DA PJ NA LINHA**

Para saber se uma linha foge do padrão, compare o percentual dela com o da linha **Sistema**.

# s88\. Interpretação dos Dados no Painel

## s8\_18.1. Controles

O painel responde aos filtros selecionados em **Controles**. Para retornar à visão sem filtros, basta selecionar "Redefinir para original".

![Topo do painel com a opção Redefinir para original destacada](images/att_0_for_2300706843.png)

Desta forma, têm-se em "**Controles**":

![Controles da aba Uso de Consentimento](images/att_1_for_2300706843.png)

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem de acordo com os dados mais recentes ou **Redefinir** o filtro.

**Campos**

**Descrição**

**Referência** (\_str\_dt\_month)

Seleciona o mês de referência, no formato YYYY-MM-01, conforme o período de apuração (seção 5.1).

**Conglomerado** (\_nm\_instituicao\_cong)

Seleciona o conglomerado analisado, no papel definido em "Visão".

**Produtos**

Seleciona **Dados de Clientes** ou **Pagamentos** (seção 3.2).

Os filtros **Visão**, **Natureza Jurídica** e **Porte de Empresa** não aparecem nesta aba, mas a seleção feita nas abas Funil de Conversão e Funil de Efetivação **continua valendo aqui**. Antes de analisar o uso, confira esses filtros nas outras abas ou use "Redefinir para original".

## s8\_28.2. Visão macro

A aba inicia com os quatro indicadores do mês para PF (azul) e PJ (laranja), conforme os filtros selecionados.

![Visão macro da aba Uso de Consentimento](images/att_2_for_2300706843.png)

**Elemento**

**O que mostra**

**Legenda**

Definição resumida de cada indicador.

**Consentimentos com uso**

Consentimentos com pelo menos uma chamada no mês (seção 5.2).

**Chamadas de dados**

Chamadas com sucesso no mês (seção 5.3).

**Chamadas por consentimento**

Média de chamadas (seção 5.4).

**Famílias por consentimento**

Média de famílias, entre as 13 disponíveis (seção 5.5).

**Linha de baixo**

Comparação entre PJ e PF (seção 7.1).

## s8\_38.3. Distribuição de uso

Esta seção mostra quem concentra o uso. Os gráficos de cima trazem quanto cada grupo **representa** nos consentimentos com uso (à esquerda) e nas chamadas (à direita):

![Participação de PF e PJ, e da PJ por porte e por natureza jurídica](images/att_3_for_2300706843.png)

**Barra**

**O que mostra**

**PF x PJ**

Participação de cada público no total.

**PJ por porte**

Somente a PJ, dividida por porte. Soma 100%.

**PJ por natureza**

Somente a PJ, dividida por natureza jurídica. Soma 100%.

Os gráficos de baixo trazem quanto cada grupo **usa em média**: chamadas por consentimento (à esquerda) e famílias por consentimento (à direita), para PF, PJ e cada porte e natureza da PJ.

![Chamadas e famílias por consentimento em cada grupo](images/att_4_for_2300706843.png)

**Como combinar os dois:** um grupo pode representar pouco e usar muito. Em novembro/2026, a ME é 70% dos consentimentos de PJ com uso e 63% das chamadas, porque a média dela (253 chamadas por consentimento) está abaixo da média da PJ (281).

## s8\_48.4. Distribuição de chamadas por família

Esta tabela abre as chamadas por família de dados, da maior para a menor. Em **Pagamentos**, as linhas são os produtos.

![Chamadas por família, com participação de PF e PJ, porte e natureza jurídica](images/att_5_for_2300706843.png)

**Coluna**

**Descrição**

**Chamadas de dados** e **% do sistema**

Volume da família e peso dela no total (seção 7.2).

**Participação PF** e **Participação PJ**

Divisão das chamadas da família entre os dois públicos. A linha soma 100%.

**PJ por porte**

Distribuição das chamadas de PJ por porte (seção 7.3).

**PJ por natureza jurídica**

Distribuição das chamadas de PJ por natureza jurídica (seção 7.3).

**Exemplo de leitura:** em novembro/2026, a PJ responde por 2,0% das chamadas do sistema, mas por 62,0% das chamadas de **Direitos creditórios**. É a única família em que a PJ supera a PF.

## s8\_58.5. Usos através da contraparte

Esta seção mostra o uso por contraparte. A contraparte depende do filtro "Visão" (seção 8.1): se for server, são listados os clients. Se for client, são listados os servers. São duas tabelas, com contagens diferentes:

**Tabela**

**O que conta**

**Linhas**

**Colunas**

**Por contraparte**

Consentimentos com uso

Todas as contrapartes

Participação de PF e PJ, porte e natureza jurídica

**Perfil das 15 maiores**

Chamadas de dados

15 maiores contrapartes em chamadas

Famílias de dados

**Por contraparte:** mostra o peso de cada contraparte nos consentimentos com uso e a composição da sua PJ.

![Consentimentos com uso por contraparte](images/att_6_for_2300706843.png)

**Perfil das 15 maiores:** mostra quais famílias cada contraparte mais consulta, separando PF e PJ. Em cada público, as colunas somam 100% das chamadas daquela contraparte.

![Perfil de chamadas por família das 15 maiores contrapartes](images/att_7_for_2300706843.png)

As famílias com coluna própria são as de maior peso, até cobrir 95% das chamadas da PF e da PJ, com no máximo seis colunas. As demais são somadas em **Outras famílias**.

## s8\_68.6. Tendência

Mostra o comportamento dos indicadores em cada semana do mês de referência, em uma linha para PF e outra para PJ. Cada barra é uma semana, identificada pela sexta-feira em que ela termina.

![image-20261218-180931.png](images/image-20261218-180931.png)

**Gráfico**

**Como ler**

**Chamadas por consentimento**

Média da **semana**. É menor que a média do mês, porque cada consentimento acumula chamadas ao longo das semanas.

**Chamadas de dados**

Chamadas da semana. As semanas somam o total do mês.

**Consentimentos com uso**

Consentimentos com pelo menos uma chamada na semana. As semanas não somam o total do mês (seção 6.3).

Os gráficos têm escalas próprias. Compare o comportamento entre as semanas, e não a altura das barras de PF com as de PJ.

# s99\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026
    
-   Manual de Monitoramento do Open Finance, versão 3.0
    
-   Resolução Conjunta nº 1, de 4 de maio de 2020: disposições gerais sobre implementação do Open Finance
    
-   Resolução BCB nº 32, de 29 de outubro de 2020: requisitos técnicos e procedimentos operacionais do Open Finance
    
-   [Documentação da Taxa de Conversão, item monitorado 2.6.2 (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334)
