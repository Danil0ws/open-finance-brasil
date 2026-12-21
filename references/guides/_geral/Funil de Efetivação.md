# Funil de Efetivação

# Funil de Efetivação

1\. Controle de Versão

2\. Introdução e Objetivos

3\. Sobre a Métrica

3.1. Fontes informacionais

3.2. Identificação dos produtos

3.3. Identificação de PF e PJ

3.4. Porte da empresa e natureza jurídica

4\. Total de Solicitações de Pagamento

5\. Cálculo da Taxa de Efetivação de Pagamento

5.1. Período de apuração

5.2. Denominador: Quantidade de solicitações de pagamento válidas

5.3. Numerador: Quantidade de pagamentos liquidados

5.4. Exemplo de cálculo para PF e PJ

6\. Interpretação dos Resultados

7\. Cálculo das Notas

8\. Outras métricas do painel

8.1. Percentual de solicitações válidas

8.2. Diferença entre PJ e PF

8.3. Participação da PJ

8.4. Queda justificada e queda natural

9\. Interpretação dos Dados no Painel

9.1. Controles

9.2. Visão macro

9.3. Funil de efetivação

9.4. Maiores quedas

9.5. Taxa de efetivação por contraparte

9.6. Quedas em todas as etapas

9.7. Motivos de drops

10\. Referências Normativas

# s11\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

15/12/2026

Versão inicial da documentação da aba **Funil de Efetivação** do painel \[BSC\] Monitoramento PJ.

# s22\. Introdução e Objetivos

Esta aba compara a efetivação de pagamentos de clientes pessoa física (PF) e pessoa jurídica (PJ) no Open Finance. O objetivo é mostrar quanto dos pagamentos solicitados pela PJ é liquidado em relação à PF, em que etapa os pagamentos se perdem e por quais motivos.

A métrica é a mesma da documentação de [Efetivação de Pagamento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406). O que esta aba acrescenta é a abertura por tipo de pessoa, porte da empresa e natureza jurídica.

Período de apuração, metas e notas seguem a metodologia do painel \[BSC\] Produtos. Para evitar duas versões da mesma regra, este documento direciona para a documentação daquele painel, em que vale a versão marcada como **VIGENTE**.

Nenhuma métrica apresentada neste painel utiliza os dados de instituições marcadas como ambiente de teste (FVP). As instituições desconsideradas correspondem aos seguintes orgid:

-   d7384bd0-842f-43c5-be02-9d2b2d5efc2c
    
-   1dbfe32a-5f1e-4841-a30c-9f1b5f24ad36
    
-   b2a8233c-eda6-4c46-8263-813d71508f1b
    

Instituições inativas no cadastro também não são exibidas. Por isso, pequenas diferenças em relação ao painel \[BSC\] Produtos podem ocorrer.

# s33\. Sobre a Métrica

A métrica acompanha quatro produtos, cada um com uma jornada própria. O painel mostra um produto por vez, conforme o filtro.

**I. Pagamento com Redirecionamento:** proporção de pagamentos liquidados com sucesso em relação às solicitações de pagamento válidas, direcionadas para a instituição detentora.

**II. Pagamento sem Redirecionamento:** mesma metodologia do item **I**.

**III. Transferência Inteligente:** mesma metodologia do item **I**, com o resultado avaliado por consentimento recorrente.

**IV. Pix Automático:** a análise é feita por ciclo de cobrança. Contempla os ciclos programados (recorrente) e as cobranças avulsas.

## s3\_13.1. Fontes informacionais

A apuração usa como fonte a **Plataforma de Coleta de Métricas (PCM)** e a **Base de Status de Pagamentos (BSP)**.

**Base**

**O que fornece**

**Pagamentos** (PCM)

Solicitação do pagamento (POST) e consultas de status (GET e PATCH), reportadas pela instituição iniciadora (client).

**Base de Status de Pagamentos (BSP)**

Status do pagamento e motivo de rejeição, reportados pela instituição detentora (server). Usada a partir de novembro/2026.

**Consentimentos de PJ**

Tipo de pessoa, porte e natureza jurídica do consentimento que originou o pagamento.

**Cadastro de instituições**

Nome, conglomerado, situação e marcação de FVP.

**Notas do painel \[BSC\] Produtos**

Top 3, Taxa de Tolerância e Taxa de Diagnóstico de cada produto no mês.

## s3\_23.2. Identificação dos produtos

A separação dos produtos é feita pelo método HTTP POST, pelo endpoint e pelo filtro de additionalInfo.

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

O pagamento herda o tipo de pessoa do consentimento que o originou. A ligação entre os dois é feita pela chave de cada produto:

**Produto**

**Chave do consentimento**

**Pagamento com Redirecionamento**

consentId

**Pagamento sem Redirecionamento**

enrollmentId do vínculo, obtido na autorização do consentimento (POST .../consents/{consentId}/authorise) na semana do pagamento ou no dia anterior

**Transferência Inteligente** e **Pix Automático**

recurringConsentId ou, na ausência dele, consentId

**Classificação**

**Critério**

**PJ**

O consentimento foi criado com um dos dados abaixo, reportado pelo client:

personType igual a PJ ou PESSOA\_JURIDICA; **ou**

porte da empresa preenchido (diferente de vazio e 00); **ou**

natureza jurídica preenchida (diferente de vazio e 0000).

**PF**

Solicitação com chave, sem nenhum dos critérios de PJ no consentimento.

A PF é definida por exclusão. Se o consentimento não trouxer nenhum dado de empresa, ou não for encontrado na base de consentimentos de PJ, o pagamento será contado como PF.

Solicitações sem nenhuma chave de consentimento não entram nos funis de PF e PJ.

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

# s44\. Total de Solicitações de Pagamento

O Total de Solicitações de Pagamento representa o volume de chamadas de pagamento reportadas pela instituição iniciadora. No painel, é a soma de todas as saídas do funil com os pagamentos liquidados.

A unidade de contagem muda ao longo do funil:

-   **Solicitações com erro:** cada chamada conta uma vez, pelo fapiInteractionId.
    
-   **Solicitações com sucesso:** cada pagamento conta uma vez, pela chave do produto (seção 3.3). No Pix Automático, a chave é o ciclo: consentimento + referência do pagamento.
    

Em **Transferência Inteligente**, a chave é o consentimento recorrente. Vários pagamentos do mesmo consentimento na mesma semana, com POST de sucesso, contam **uma vez**. Já os POSTs com erro contam todos. Por isso, o volume cai bastante da etapa 01 para a 02 quando há muitas tentativas com erro.

# s55\. Cálculo da Taxa de Efetivação de Pagamento

**TAXA DE EFETIVAÇÃO DE PAGAMENTO = (QTD DE PAGAMENTOS LIQUIDADOS) / (QTD DE SOLICITAÇÕES DE PAGAMENTO VÁLIDAS)**

A taxa também pode ser obtida pelo funil do painel (seção 9.3). As etapas do cálculo estão marcadas com **N** (numerador) e **D** (denominador).

**TAXA DE EFETIVAÇÃO = Etapa 07 (Pagamento Liquidado) / Etapa 05 (Solicitações válidas)**

## s5\_15.1. Período de apuração

O período segue a regra do painel \[BSC\] Produtos, descrita em "Período de apuração" na [documentação de Efetivação de Pagamento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406). A referência **novembro/2026**, usada nos exemplos deste documento, vai de **31/10/2026 a 27/11/2026**.

O status do pagamento é buscado até **7 dias** depois do fim da semana da solicitação, para captar liquidações que não ocorrem no mesmo dia.

No **Pix Automático recorrente**, a semana é definida pela data final do ciclo, e não pela data da solicitação. Por isso são lidas solicitações de até 6 meses antes.

## s5\_25.2. Denominador: Quantidade de solicitações de pagamento válidas

O denominador parte do total de solicitações e aplica os critérios de exclusão abaixo, nesta ordem.

▾ **Critérios de Exclusão do Denominador (Solicitações Válidas)**

**Regra**

**Descrição**

**1\. StatusCode diferente de 2xx**

Somente são computadas as solicitações com _statuscode HTTP_ da família 2xx. Respostas 4xx, 5xx e demais são excluídas.

No Pix Automático, o ciclo só é excluído se **nenhuma** das suas tentativas teve retorno 2xx.

**2\. Identificadores nulos**

São removidos os registros sem identificação de consentimento, conforme a chave de cada produto (seção 3.3).

**3\. Referência de pagamento nula ou inválida**

**Exclusiva do Pix Automático.** O paymentReference deve conter zero (cobrança avulsa) ou a estrutura YYYY-MM-DDP{N}{T}, como 2026-05-01P1M para cobrança mensal, em que a data é o início do ciclo, {N} a quantidade e {T} a unidade de tempo (D, W, M ou Y).

**4\. Sem status do pagamento**

A solicitação teve sucesso, mas o pagamento não tem status em nenhuma das duas fontes: nem na Base de Status de Pagamentos, nem nas consultas (GET e PATCH) da Base de Pagamentos.

**5\. Saldo insuficiente ou limite excedido**

O pagamento não foi liquidado e o motivo é SALDO\_INSUFICIENTE ou VALOR\_ACIMA\_LIMITE.

**6\. Pagamentos cancelados**

O status consolidado do pagamento é CANC.

São válidas, portanto, as solicitações classificadas como **Pagamento Rejeitado**, **Pagamento Pendente** ou **Pagamento Liquidado**.

## s5\_35.3. Numerador: Quantidade de pagamentos liquidados

O numerador conta as solicitações válidas cujo **status consolidado** é **"ACSC"**. O status consolidado é obtido a partir de duas fontes:

-   **Base de Status de Pagamentos:** campo PAYMENTSTATUS, reportado pela instituição detentora (server).
    
-   **Base de Pagamentos:** campo ADDITIONALINFO\_STATUS, obtido nas consultas (GET) e alterações (PATCH) da instituição iniciadora (client).
    

As duas fontes são combinadas com a seguinte regra:

**Base de Status de Pagamentos**

**Base de Pagamentos**

**Status consolidado**

Com registro

Qualquer

Base de Status de Pagamentos

Sem registro

Com registro

Base de Pagamentos

Sem registro

Sem registro

Sem status (excluída pela regra 4)

O motivo de rejeição segue a mesma base escolhida para o status.

Quando um mesmo pagamento tem mais de um registro, o status é escolhido assim:

**Produto**

**Regra**

**Pagamento com e sem Redirecionamento**

Em cada base, o **primeiro status final** (ACSC, RJCT ou CANC). Sem status final, o **último intermediário**.

**Transferência Inteligente**

Como o consentimento pode ter vários pagamentos, vale o **primeiro ACSC**. Sem ACSC, o **status mais recente**.

**Pix Automático**

Em cada tentativa, o primeiro status final ou, sem ele, o último intermediário.

O ciclo é liquidado quando **qualquer uma** das tentativas tem "ACSC". Sem ACSC, é cancelado se houver "CANC". Nos demais casos, vale a última rejeição ou, sem rejeição, o último status.

A Base de Status de Pagamentos passou a ser usada a partir do fechamento de **novembro/2026**. Até outubro/2026, o status vem somente da Base de Pagamentos e a etapa sem status aparece no painel com o nome "Não Solicitou a API no GET".

## s5\_45.4. Exemplo de cálculo para PF e PJ

O exemplo usa os dados de **novembro/2026** para **Transferência Inteligente**, com todas as instituições:

**PF**

**PJ**

Total de solicitações (etapa 01)

44,5 mi

61,5 mil

**Denominador** (etapa 05)

**8,1 mi**

**50,1 mil**

**Numerador** (etapa 07)

**7,9 mi**

**47,6 mil**

**Taxa de efetivação**

**97,4%**

**95,1%**

Percentual de solicitações válidas

18,2%

81,5%

**TAXA DE EFETIVAÇÃO PJ = 47,6 mil / 50,1 mil = 95,1%**

As taxas são calculadas com os volumes exatos. Com os valores arredondados da tela, o resultado pode variar na última casa.

# s66\. Interpretação dos Resultados

O resultado é comparado com três referências: a **Meta (ou Top 3)**, a **Taxa de Tolerância** e a **Taxa de Diagnóstico**. O cálculo de cada uma e os limiares dos estados Conforme, Desconforme e Diagnóstico estão em "Interpretação dos Resultados" na [documentação de Efetivação de Pagamento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406).

Nesta aba:

-   os valores são os mesmos do painel \[BSC\] Produtos para o produto e o mês selecionados;
    
-   a meta é do produto como um todo, **sem separar PF e PJ**. Os dois públicos são comparados com a mesma régua;
    
-   no **Pix Automático**, as cobranças avulsas e recorrentes têm metas próprias. A aba usa a **maior** das duas em cada referência, qualquer que seja a opção do filtro "Modalidade";
    
-   os estados servem para **comparar PF e PJ**. O resultado da instituição considera o total do produto, apresentado no painel \[BSC\] Produtos.
    

# s77\. Cálculo das Notas

A nota vai de 0 a 10. A fórmula, as faixas e os exemplos estão em "Cálculo das Notas" na [documentação de Efetivação de Pagamento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406).

Nesta aba, a nota é calculada depois da soma dos volumes do recorte escolhido. Ela muda conforme os filtros, e a nota de um grupo **não** é a média das notas das instituições. Sem solicitações válidas, a nota aparece como um traço.

**Novembro/2026, Transferência Inteligente**

**PF**

**PJ**

Taxa de efetivação

97,4%

95,1%

Nota

**9,6**

**9,3**

# s88\. Outras métricas do painel

## s8\_18.1. Percentual de solicitações válidas

Mede a proporção de solicitações válidas em relação ao total recebido. Indica a qualidade das chamadas antes da análise de liquidação.

**% DE SOLICITAÇÕES VÁLIDAS = (QTD DE SOLICITAÇÕES VÁLIDAS) / (TOTAL DE SOLICITAÇÕES DE PAGAMENTO)**

Exemplo da PJ em novembro/2026: 50,1 mil / 61,5 mil = **81,5%**.

## s8\_28.2. Diferença entre PJ e PF

Mede a distância entre os dois públicos. A diferença de nota é dada em pontos e a de taxa, em pontos percentuais (p.p.). O valor aparece em verde quando a PJ está acima, em vermelho quando está abaixo e como um traço quando falta o denominador de um dos públicos.

**DIFERENÇA = RESULTADO DA PJ - RESULTADO DA PF**

## s8\_38.3. Participação da PJ

Mostra o peso da PJ no total de solicitações, no denominador e no numerador. O valor aparece em verde a partir de 30% e em vermelho abaixo disso.

**PARTICIPAÇÃO DA PJ = VOLUME DA PJ / (VOLUME DA PF + VOLUME DA PJ)**

## s8\_48.4. Queda justificada e queda natural

Queda é o volume que não passou para a etapa seguinte. Ela se divide em dois tipos:

-   **Queda justificada:** tem código de erro ou motivo de rejeição informado. Aparece em amarelo no funil.
    
-   **Queda natural:** não tem motivo informado.
    

**QUEDA = ETAPA DE ORIGEM - PRÓXIMA ETAPA = QUEDA JUSTIFICADA + QUEDA NATURAL**

Exemplo da PJ em novembro/2026, da etapa 01 para a 02: 61,5 mil - 52,9 mil = **8,6 mil**, ou 14,0% da etapa 01.

Diferente do Funil de Conversão, aqui não há **gargalo de reporte**. Cada etapa é calculada a partir da anterior, então nunca tem volume maior que ela.

# s99\. Interpretação dos Dados no Painel

## s9\_19.1. Controles

O painel responde aos filtros selecionados em **Controles**. Para retornar à visão sem filtros, basta selecionar "Redefinir para original".

![Topo do painel com a opção Redefinir para original destacada](images/att_0_for_2300215406.png)

Desta forma, têm-se em "**Controles**":

![Controles da aba Funil de Efetivação](images/att_1_for_2300215406.png)

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem de acordo com os dados mais recentes ou **Redefinir** o filtro.

**Campos**

**Descrição**

**Visão**

Define o papel da instituição analisada: _Server_ (detentora) ou _Client_ (iniciadora).

**Natureza Jurídica**

Filtra a PJ por natureza jurídica (seção 3.4). Não altera os números da PF.

**Porte de Empresa**

Filtra a PJ por porte (seção 3.4). Não altera os números da PF.

**Modalidade**

Quando o produto é **Pix Automático**, seleciona Avulso ou Recorrente. Para os demais produtos não há abertura: mantenha em "Todas".

**Referência** (\_str\_dt\_month)

Seleciona o mês de referência, no formato YYYY-MM-01, conforme o período de apuração (seção 5.1).

**Conglomerado** (\_nm\_instituicao\_cong)

Seleciona o conglomerado analisado, no papel definido em "Visão".

**Produto** (ds\_product)

Seleciona um dos quatro produtos (seção 3.2).

Os filtros **Visão**, **Natureza Jurídica** e **Porte de Empresa** são compartilhados entre as abas. Uma seleção feita aqui continua valendo nas abas Funil de Conversão e Uso de Consentimento.

## s9\_29.2. Visão macro

A aba inicia com o **resultado consolidado do mês** para PF (azul) e PJ (laranja), conforme os filtros selecionados.

![Visão macro da aba Funil de Efetivação](images/att_2_for_2300215406.png)

A visão apresentada considera o papel selecionado em "Visão": se for server, o resultado é o das instituições como detentoras. Se for client, é o das instituições como iniciadoras.

**Elemento**

**O que mostra**

**Legenda**

Metas do produto no mês e as cores usadas nas diferenças e participações.

**Nota**

Nota do recorte, de 0 a 10 (seção 7).

**Taxa de efetivação**

Numerador dividido pelo denominador (seção 5).

**Total de solicitações**

Volume de entrada do funil, etapa 01 (seção 4).

**D e N**

Denominador (etapa 05) e numerador (etapa 07). As setas mostram o percentual de solicitações válidas (seção 8.1) e de pagamentos liquidados.

**Linha de baixo**

Diferença entre PJ e PF na nota e na taxa (seção 8.2) e participação da PJ no total, no denominador e no numerador (seção 8.3).

## s9\_39.3. Funil de efetivação

Esta seção apresenta a jornada de efetivação em formato de funil, com um gráfico para PF e outro para PJ. Cada linha mostra o volume que **passou** por aquela verificação. Em amarelo, continuando a barra, está a queda justificada no caminho até a etapa.

![Legenda do capítulo e Funil PF](images/att_3_for_2300215406.png)

A seguir, são detalhadas as etapas do funil e a saída (etapa "b") que leva a cada uma:

**Etapa**

**O que passou**

**Saída no caminho (etapa b)**

**01.** Total de solicitações

Todas as solicitações de pagamento (seção 4).

Não há

**02.** POST de pagamento com sucesso (2xx)

Solicitações com retorno de sucesso.

**02b.** StatusCode sem Sucesso

**03.** Com status do pagamento

Pagamentos com status em pelo menos uma das bases.

**03b.** Sem Status (sem GET/PATCH e sem BSP)

**04.** Com saldo e dentro do limite

Pagamentos que não pararam por saldo ou limite.

**04b.** Saldo insuficiente/valor acima do limite

**05.** Solicitações válidas **(D)**

Pagamentos não cancelados. É o denominador.

**05b.** Pagamento Cancelado

**06.** Não rejeitado (liquidado ou pendente)

Pagamentos liquidados ou ainda em processamento.

**06b.** Pagamento Rejeitado

**07.** Pagamento Liquidado **(N)**

Pagamentos com status "ACSC". É o numerador.

**07b.** Pagamento Pendente

O denominador e o numerador da taxa ficam nas etapas destacadas abaixo:

![Funil da PJ com a etapa do denominador e a do numerador destacadas](images/att_4_for_2300215406.png)

Ao passar o mouse sobre uma etapa, o painel mostra o volume reportado e a passagem para a etapa seguinte, com a queda separada em justificada e natural.

![Detalhe exibido ao passar o mouse sobre a etapa 03](images/att_5_for_2300215406.png)

As linhas do funil são montadas a partir dos dados. Se houver solicitação com sucesso e sem consentId, aparece a linha **"Com consentimento (consentId)"** logo depois da 02, e as seguintes avançam um número.

No **Pix Automático**, as solicitações sem consentimento, sem referência de pagamento ou com referência sem data não chegam a ser exibidas no funil, nem no total.

## s9\_49.4. Maiores quedas

Abaixo de cada funil, dois cartões destacam as maiores quedas. Cada cartão traz a passagem, o volume total, o percentual sobre a etapa de origem e as três instituições com maior participação na queda, no papel selecionado em "Visão".

![Cartões de maiores quedas da PJ](images/att_6_for_2300215406.png)

Os cartões consideram a queda total, justificada e natural.

## s9\_59.5. Taxa de efetivação por contraparte

Esta visão mostra o denominador, o numerador e a taxa de efetivação de cada contraparte, com PF e PJ lado a lado. São listadas **todas** as contrapartes, da maior para a menor no denominador da PF e, em caso de empate, da PJ.

A contraparte depende do filtro "Visão": se for server, são listados os clients. Se for client, são listados os servers. Para analisar uma instituição específica, selecione o conglomerado em "Controles".

![Taxa de efetivação por contraparte](images/att_7_for_2300215406.png)

Um traço indica que a contraparte não teve solicitações válidas naquele público. Na PJ, muitas contrapartes têm volume baixo: observe o denominador antes de comparar as taxas.

## s9\_69.6. Quedas em todas as etapas

Esta visão abre o funil por contraparte, com uma tabela para PF e outra, de mesma estrutura, para PJ. A primeira coluna traz o total de solicitações, a última traz os pagamentos liquidados e cada coluna intermediária traz a queda em uma passagem.

![Quedas por contraparte em todas as etapas, Funil PF](images/att_8_for_2300215406.png)

**Célula**

**Como ler**

**Amarela, valor negativo**

Volume que não passou para a etapa seguinte. Quanto maior o percentual sobre a etapa de origem, mais forte é a cor.

**Sem cor**

Queda abaixo de 1%.

As contrapartes são ordenadas da maior para a menor na coluna 01.

## s9\_79.7. Motivos de drops

Mostra por que os pagamentos saem do funil nas três etapas que têm motivo. Para cada motivo, são apresentados o volume e o percentual sobre a queda da etapa, com PF e PJ lado a lado.

![Motivos de drops nas etapas 02b, 04b e 06b](images/att_9_for_2300215406.png)

**Etapa**

**Campo de origem**

**02b** StatusCode sem Sucesso

additionalinfo\_errorcodes do POST de pagamento

**04b** Saldo insuficiente/valor acima do limite

Motivo de rejeição da base que forneceu o status: statusReasonCode (Base de Status de Pagamentos) ou additionalinfo\_rejectionreasoncode (Base de Pagamentos)

**06b** Pagamento Rejeitado

O mesmo da etapa 04b

São exibidos os 10 maiores motivos. Os demais são somados em **Outros motivos**, e as saídas sem motivo aparecem em **Sem motivo informado**.

Saldo insuficiente pode aparecer em duas etapas. Na **02b**, o pagamento foi recusado já no POST, com erro. Na **04b**, o POST teve sucesso e a recusa veio depois, no status do pagamento.

Para verificar os requisitos de obrigatoriedade dos campos para cada produto, acesse: Regras de Obrigatoriedade (additionalInfo).

# s1010\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026
    
-   Manual de Monitoramento do Open Finance, versão 3.0
    
-   Resolução Conjunta nº 1, de 4 de maio de 2020: disposições gerais sobre implementação do Open Finance
    
-   Resolução BCB nº 32, de 29 de outubro de 2020: requisitos técnicos e procedimentos operacionais do Open Finance
    
-   [Documentação de Efetivação de Pagamento (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406)
