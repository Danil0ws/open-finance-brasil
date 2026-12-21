# Funil de Conversão

# Funil de Conversão

1.  Controle de Versão
    

2.  Introdução e Objetivos
    

3.  Sobre a Métrica
    

3.1. Fontes informacionais

3.2. Identificação dos produtos

3.3. Identificação de PF e PJ

3.4. Porte da empresa e natureza jurídica

4.  Total de Solicitações de Criação de Consentimentos
    

5.  Cálculo da Taxa de Conversão
    

5.1. Período de apuração

5.2. Denominador: Quantidade de solicitações válidas

5.3. Numerador: Quantidade de consentimentos autorizados

5.4. Exemplo de cálculo para PF e PJ

6.  Interpretação dos Resultados (Meta)
    

7.  Cálculo das Notas
    

8.  Outras métricas do painel
    

8.1. Percentual que chega à instituição transmissora ou detentora

8.2. Diferença entre PJ e PF

8.3. Participação da PJ

8.4. Queda justificada e queda natural

8.5. Gargalo de reporte

9.  Interpretação dos Dados no Painel
    

9.1. Controles

9.2. Visão macro

9.3. Funil de conversão

9.4. Maiores gargalos e quedas

9.5. Taxa de conversão por contraparte

9.6. Quedas e gargalos em todas as etapas

9.7. Motivos de drops

10\. Referências Normativas

# s11\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

15/12/2026

Versão inicial da documentação da aba **Funil de Conversão** do painel \[BSC\] Monitoramento PJ.

# s22\. Introdução e Objetivos

Esta aba compara a jornada de criação de consentimento de clientes pessoa física (PF) e pessoa jurídica (PJ) no Open Finance. O objetivo é mostrar quanto a PJ converte em relação à PF, em que etapa da jornada ela perde volume e quais instituições concentram essa perda.

A regra de cálculo é a da [Taxa de Conversão, item monitorado 2.6.2](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334). O que esta aba acrescenta é a abertura por tipo de pessoa, porte da empresa e natureza jurídica, e um funil com mais etapas, que mostra quem reporta cada uma.

Período de apuração, metas e notas seguem a metodologia do painel \[BSC\] Produtos. Para evitar duas versões da mesma regra, este documento direciona para a documentação daquele painel, em que vale a versão marcada como **VIGENTE**.

Nenhuma métrica apresentada neste painel utiliza os dados de instituições marcadas como ambiente de teste (FVP). As instituições desconsideradas correspondem aos seguintes orgid:

-   d7384bd0-842f-43c5-be02-9d2b2d5efc2c
    
-   1dbfe32a-5f1e-4841-a30c-9f1b5f24ad36
    
-   b2a8233c-eda6-4c46-8263-813d71508f1b
    

Instituições inativas no cadastro também não são exibidas. Por isso, pequenas diferenças em relação ao painel \[BSC\] Produtos podem ocorrer.

# s33\. Sobre a Métrica

A métrica acompanha cinco produtos, cada um com uma jornada própria. O painel mostra um produto por vez, conforme o filtro.

**I. Dados de Clientes:** proporção de consentimentos autorizados em relação às solicitações válidas, direcionadas para a instituição transmissora de dados.

**II. Pagamento com Redirecionamento:** proporção de consentimentos autorizados em relação às solicitações válidas, direcionadas para a instituição detentora de conta.

**III. Pix Automático:** mesma metodologia do item **II**, para consentimentos recorrentes do tipo automático.

**IV. Transferência Inteligente:** mesma metodologia do item **II**, para os demais consentimentos recorrentes.

**V. Pagamento sem Redirecionamento (Vínculo):** proporção de vínculos com registro FIDO concluído em relação às solicitações válidas de vínculo.

## s3\_13.1. Fontes informacionais

A apuração usa como fonte a **Plataforma de Coleta de Métricas (PCM)**. Cada etapa do funil vem de uma das bases abaixo.

**Base**

**O que fornece**

**Clientes** (PCM)

Criação do consentimento de dados e uso do consentimento na API de recursos.

**Pagamentos** (PCM)

Criação do consentimento de pagamento e do vínculo, uso em API de pagamento, sinais de risco e registro FIDO.

**Hybrid Flow** (PCM)

Direcionamento, início e conclusão da autenticação, e retorno do cliente.

**Segurança** (PCM)

Emissão do token (POST /token), que confirma a autorização.

**Cadastro de instituições**

Nome, conglomerado, situação e marcação de FVP.

**Notas do painel \[BSC\] Produtos**

Top 3, Taxa de Tolerância e Taxa de Diagnóstico de cada produto no mês.

## s3\_23.2. Identificação dos produtos

A separação dos produtos é feita pelo método HTTP POST, pelo endpoint e, quando necessário, por um filtro de additionalInfo.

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

O tipo de pessoa é definido na criação do consentimento, pelo que o client reporta em chamadas com retorno de sucesso. Basta **um** dos critérios da PJ para o consentimento ser classificado como PJ.

**Classificação**

**Critério**

**PJ**

personType igual a PJ ou PESSOA\_JURIDICA; **ou**

porte da empresa preenchido (diferente de vazio e 00); **ou**

natureza jurídica preenchida (diferente de vazio e 0000).

**PF**

Consentimento criado com sucesso, sem nenhum dos critérios de PJ.

**Sem tipo de pessoa**

Solicitação com erro (StatusCode diferente de 2xx) ou sem identificador do consentimento. Fica fora dos funis de PF e PJ e aparece no capítulo 6 do painel (seção 9.8).

A PF é definida por exclusão. Se o client não informar o tipo de pessoa, o porte nem a natureza jurídica de uma empresa, esse consentimento será contado como “Sem tipo de pessoa”.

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

# s44\. Total de Solicitações de Criação de Consentimentos

O Total de Solicitações representa as intenções de consentimento registradas pelo client antes de qualquer ação do cliente no ambiente da instituição transmissora ou detentora.

Quando um mesmo consentimento tem mais de uma solicitação no mês, é considerada **somente a mais recente**. Solicitações sem identificador são todas mantidas, porque não há como agrupá-las.

Solicitações com erro não têm tipo de pessoa. Por isso, nos funis de PF e de PJ, as etapas **01\. Solicitação** e **02\. Solicitação com sucesso** têm sempre o mesmo volume.

# s55\. Cálculo da Taxa de Conversão

**TAXA DE CONVERSÃO = (QTD DE CONSENTIMENTOS AUTORIZADOS) / (QTD DE SOLICITAÇÕES DE CONSENTIMENTO VÁLIDAS)**

A taxa também pode ser obtida pelo funil do painel (seção 9.3). As etapas do cálculo estão marcadas com **N** (numerador) e **D** (denominador).

**Consentimentos:** Etapa 10 / (Etapa 05 + inferidos na 05)

**Vínculo:** Etapa 13 / (Etapa 06 + inferidos na 06)

## s5\_15.1. Período de apuração

O período segue a regra do painel \[BSC\] Produtos, descrita em "Período de apuração" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334). A referência **novembro/2026**, usada nos exemplos deste documento, vai de **31/10/2026 a 27/11/2026**.

As etapas posteriores à solicitação (direcionamento, autenticação, token e uso) são buscadas até **7 dias** depois do fim do período. Assim, uma jornada iniciada nos últimos dias do mês não é tratada como perda.

## s5\_25.2. Denominador: Quantidade de solicitações válidas

O denominador aplica os critérios de exclusão abaixo, nesta ordem. Só permanecem as solicitações válidas e direcionadas para a instituição transmissora ou detentora.

▾ **Critérios de Exclusão do Denominador (Solicitações Válidas)**

**Regra**

**Descrição**

**1\. StatusCode diferente de 2xx**

Somente são computadas as solicitações com _statuscode HTTP_ da família 2xx. Respostas 4xx, 5xx e demais são excluídas, pois não representam uma jornada efetiva do cliente.

**2\. Chamadas não pareadas (client e server)**

A mesma chamada precisa ser reportada pelas duas pontas. Quando só o client reporta, a solicitação não entra no cálculo. O pareamento é feito pelo fapiInteractionId.

**3\. Exclusão de não clientes (DropReason)**

Considera o DropReason reportado pelo server. São excluídas apenas as ocorrências com NO\_CREDENTIAL. Regra vigente desde 10/10/2026.

**4\. Identificador nulo**

São desconsiderados os registros sem consentId (ou enrollmentId, no caso do vínculo) nas duas pontas.

**5\. Sem sinais de risco**

**Exclusiva do Vínculo.** São desconsideradas as solicitações sem chamada de sinais de risco (risk-signals) com sucesso.

**6\. Não direcionado para a transmissora ou detentora**

São desconsideradas as solicitações em que o cliente não foi redirecionado para se autenticar, pela ausência do reporte de direcionamento na base Hybrid Flow. Essa regra **não** se aplica a quem foi autorizado, como explicado a seguir.

**DropReason**

**Descrição**

**Inclui no denominador?**

NO\_CREDENTIAL

Não cliente

**Não**

Nulo

Informação não reportada (tratada como cliente válido)

**Sim**

Outro valor

Cliente

**Sim**

**O que são os inferidos?** Se o consentimento foi autorizado, o cliente necessariamente passou pela transmissora ou detentora. Quando falta o reporte do direcionamento, mas existe a autorização, o painel infere o direcionamento e soma esse volume ao denominador. No funil, os inferidos aparecem em cor mais clara na etapa do denominador.

## s5\_35.3. Numerador: Quantidade de consentimentos autorizados

O numerador conta os consentimentos do denominador que foram autorizados. Para os consentimentos, a autorização é identificada por **qualquer uma** das duas fontes:

-   **a) Endpoint** /token **(base de Segurança):** emissão do token com grantType = AUTHORIZATION\_CODE, reportada pelo client com sucesso.
    
-   **b) APIs de negócio:** evidência de que o consentimento foi usado, o que só é possível depois da autorização.
    

O Vínculo usa apenas a conclusão do registro FIDO.

**Produto**

**Evidência na API de negócio (retorno 2xx, reportada pelo client)**

**Dados de Clientes**

GET /open-banking/resources/v3/resources

**Pagamento com Redirecionamento**

POST /open-banking/payments/v5/pix/payments; **ou**

GET ou PATCH de pagamento da v5 com status AUTHORISED.

**Pix Automático** e **Transferência Inteligente**

POST /open-banking/automatic-payments/v2/pix/...; **ou**

GET ou PATCH de recurring-consents com status AUTHORISED.

**Pagamento sem Redirecionamento (Vínculo)**

POST /open-banking/enrollments/v2/enrollments/{enrollmentId}/fido-registration

## s5\_45.4. Exemplo de cálculo para PF e PJ

O exemplo usa os dados de **novembro/2026** para **Dados de Clientes**, com todas as instituições:

**PF**

**PJ**

Total de solicitações (etapa 01)

33,0 mi

648,4 mil

Direcionamento reportado (etapa 05)

25,5 mi

466,3 mil

Inferidos na 05

3,3 mi

30,6 mil

**Denominador** (etapa 05 + inferidos)

**28,8 mi**

**496,9 mil**

**Numerador** (etapa 10)

**19,2 mi**

**229,2 mil**

**Taxa de conversão**

**66,7%**

**46,1%**

**TAXA DE CONVERSÃO PJ = 229,2 mil / (466,3 mil + 30,6 mil) = 229,2 mil / 496,9 mil = 46,1%**

# s66\. Interpretação dos Resultados (Meta)

O resultado é comparado com três referências: a **Meta (ou Top 3)**, a **Taxa de Tolerância** e a **Taxa de Diagnóstico**. O cálculo de cada uma e os limiares dos estados Conforme, Desconforme e Diagnóstico estão em "Interpretação dos Resultados (Meta)" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334).

Nesta aba:

-   os valores são os mesmos do painel \[BSC\] Produtos para o produto e o mês selecionados;
    
-   a meta é do produto como um todo, **sem separar PF e PJ**. Os dois públicos são comparados com a mesma régua;
    
-   os estados servem para **comparar PF e PJ**. O enquadramento da instituição no item monitorado 2.6.2 considera o resultado total do produto, apresentado no painel \[BSC\] Produtos.
    

# s77\. Cálculo das Notas

A nota vai de 0 a 10. A fórmula, as faixas e os exemplos estão em "Cálculo das Notas" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334).

Nesta aba, a nota é calculada depois da soma dos volumes do recorte escolhido. Ela muda conforme os filtros, e a nota de um grupo **não** é a média das notas das instituições. Sem denominador, a nota aparece como um traço.

**Novembro/2026, Dados de Clientes**

**PF**

**PJ**

Taxa de conversão

66,7%

46,1%

Nota

**7,5**

**2,9**

# s88\. Outras métricas do painel

## s8\_18.1. Percentual que chega à instituição transmissora ou detentora

Mostra quanto do total de solicitações teve o direcionamento reportado. Os inferidos não entram nesta conta. No painel, aparece na seta "chegam à Transmissora".

**% QUE CHEGA = (DIRECIONAMENTO REPORTADO, ETAPA D) / (TOTAL DE SOLICITAÇÕES)**

Exemplo da PJ em novembro/2026: 466,3 mil / 648,4 mil = **71,9%**.

## s8\_28.2. Diferença entre PJ e PF

Mede a distância entre os dois públicos. A diferença de nota é dada em pontos e a de taxa, em pontos percentuais (p.p.). O valor aparece em verde quando a PJ está acima, em vermelho quando está abaixo e como um traço quando falta o denominador de um dos públicos.

**DIFERENÇA = RESULTADO DA PJ - RESULTADO DA PF**

## s8\_38.3. Participação da PJ

Mostra o peso da PJ no total de solicitações, no denominador e no numerador. O valor aparece em verde a partir de 30% e em vermelho abaixo disso.

**PARTICIPAÇÃO DA PJ = VOLUME DA PJ / (VOLUME DA PF + VOLUME DA PJ)**

Se a participação da PJ cai ao longo do funil, ela está perdendo mais volume que a PF no caminho.

## s8\_48.4. Queda justificada e queda natural

Queda é o volume que não chegou à etapa seguinte. Ela se divide em dois tipos:

-   **Queda justificada (drop):** saída com motivo reportado. Corresponde às etapas "b" do funil: exclusão de não clientes (04b) e direcionamento com erro (09b, ou 10b no Vínculo).
    
-   **Queda natural:** saída sem motivo reportado, como a desistência do cliente no meio da jornada.
    

**QUEDA NATURAL = ETAPA DE ORIGEM - (PRÓXIMA ETAPA + DROP DO CAMINHO)**

Exemplo da PJ em novembro/2026, da etapa 05 para a 06: 466,3 mil - 325,0 mil = **141,3 mil**, ou 30,3% da etapa 05.

## s8\_58.5. Gargalo de reporte

Em um funil, uma etapa não pode ter menos volume que a seguinte. Quando isso acontece, **faltou reporte na etapa de origem**. Esse volume faltante é o gargalo, e o responsável é quem deveria ter reportado a etapa de origem.

**GARGALO = (PRÓXIMA ETAPA + DROP DO CAMINHO) - ETAPA DE ORIGEM, quando o resultado é positivo**

**% DO ESPERADO = GARGALO / (PRÓXIMA ETAPA + DROP DO CAMINHO)**

Exemplo da PJ em novembro/2026: a etapa 09a tem 190,7 mil reportes e a etapa 10 tem 229,2 mil. Faltam **38,5 mil** reportes na 09a, ou 16,8% do esperado. A responsabilidade é do client.

Gargalo é problema de **reporte**. Queda é perda de **jornada**. Um gargalo não significa que o cliente desistiu, e sim que a etapa aconteceu e não foi informada.

# s99\. Interpretação dos Dados no Painel

## s9\_19.1. Controles

O painel responde aos filtros selecionados em **Controles**. Para retornar à visão sem filtros, basta selecionar "Redefinir para original".

![Topo do painel com a opção Redefinir para original destacada](images/att_0_for_2300215301.png)

Desta forma, têm-se em "**Controles**":

![Controles da aba Funil de Conversão](images/att_1_for_2300215301.png)

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem de acordo com os dados mais recentes ou **Redefinir** o filtro.

**Campos**

**Descrição**

**Visão**

Define o papel da instituição analisada: _Server_ (transmissora ou detentora) ou _Client_ (receptora ou iniciadora).

**Natureza Jurídica**

Filtra a PJ por natureza jurídica (seção 3.4). Não altera os números da PF.

**Porte de Empresa**

Filtra a PJ por porte (seção 3.4). Não altera os números da PF.

**Modalidade**

Separa o Pix Automático em avulso e recorrente. Só tem efeito na aba **Funil de Efetivação**.

**Referência** (\_str\_dt\_month)

Seleciona o mês de referência, no formato YYYY-MM-01, conforme o período de apuração (seção 5.1).

**Conglomerado** (\_nm\_instituicao\_cong)

Seleciona o conglomerado analisado, no papel definido em "Visão".

**Produto** (ds\_product)

Seleciona um dos cinco produtos (seção 3.2).

Os filtros **Visão**, **Natureza Jurídica** e **Porte de Empresa** são compartilhados entre as abas. Uma seleção feita aqui continua valendo nas abas Funil de Efetivação e Uso de Consentimento.

## s9\_29.2. Visão macro

O painel inicia com o **resultado consolidado do mês** para PF (azul) e PJ (laranja), conforme os filtros selecionados.

![Visão macro da aba Funil de Conversão](images/att_2_for_2300215301.png)

A visão apresentada considera o papel selecionado em "Visão": se for server, o resultado é o das instituições como transmissoras ou detentoras. Se for client, é o das instituições como receptoras ou iniciadoras.

**Elemento**

**O que mostra**

**Legenda**

Metas do produto no mês e as cores usadas nas diferenças e participações.

**Nota**

Nota do recorte, de 0 a 10 (seção 7).

**Taxa de conversão**

Numerador dividido pelo denominador (seção 5).

**Total de solicitações**

Volume de entrada do funil, etapa 01 (seção 4).

**D e N**

Denominador (etapa 05 + inferidos) e numerador (etapa 10). As setas mostram o percentual de passagem.

**Linha de baixo**

Diferença entre PJ e PF na nota e na taxa (seção 8.2) e participação da PJ no total, no denominador e no numerador (seção 8.3).

## s9\_39.3. Funil de conversão

Esta seção apresenta a jornada em formato de funil, com uma tabela para PF e outra para PJ. O objetivo é mostrar em qual etapa o volume se perde e quem é responsável por reportá-la.

![Legenda do capítulo e Funil PF](images/att_3_for_2300215301.png)

**Coluna**

**Descrição**

**Etapa**

Nome da etapa. As marcas **D** e **N** indicam o denominador e o numerador da taxa.

**Quem reporta**

Client, Server ou Ambos. É o responsável em caso de gargalo.

**Base**

Base da PCM que fornece o dado (seção 3.1).

**Volume reportado**

Barra e quantidade da etapa. Em cor mais clara, os inferidos. Em amarelo, a queda justificada (drop) no caminho até a etapa.

A seguir, são detalhadas as etapas do funil de consentimento, usado em Dados de Clientes, Pagamento com Redirecionamento, Pix Automático e Transferência Inteligente. Em Dados de Clientes, o painel usa os termos **Receptor** e **Transmissor**. Nos pagamentos, **Iniciador** e **Detentor**.

**Etapa**

**Quem reporta**

**Descrição**

**01.** Solicitação pelo Receptor ou Iniciador

Client

Total de solicitações de consentimento (seção 4).

**02.** Solicitação com sucesso

Client

Solicitações com StatusCode 2xx.

**03.** Requisições pareadas

Ambos

Solicitações reportadas pelas duas pontas.

**04a.** Criação pelo Transmissor ou Detentor

Server

Solicitações de clientes, com identificador.

**04b.** Não clientes (drop)

Server

Solicitações excluídas pelo DropReason (seção 5.2).

**05.** Direcionamento ao Transmissor ou Detentor **(D)**

Client

Redirecionado para se autenticar. É o denominador, somada aos inferidos.

**06.** Início da autenticação

Server

Cliente começou a se autenticar.

**07.** Conclusão da autenticação

Server

Cliente concluiu a autenticação.

**08.** Direcionamento ao Receptor ou Iniciador

Server

Cliente enviado de volta.

**09a.** Redirecionamento ao Receptor ou Iniciador

Client

Cliente retornou com sucesso.

**09b.** Direcionamento com erro (drop)

Client

Cliente retornou com erro.

**10.** Autorizados com sucesso **(N)**

Client

É o numerador (seção 5.3).

O denominador e o numerador da taxa ficam nas etapas destacadas abaixo:

![Funil PJ com a etapa do denominador e a do numerador destacadas](images/att_4_for_2300215301.png)

Ao passar o mouse sobre uma etapa, o painel mostra o volume reportado e a passagem para a etapa seguinte, com a queda separada em justificada e natural.

![Detalhe exibido ao passar o mouse sobre a etapa 05](images/att_5_for_2300215301.png)

O **Pagamento sem Redirecionamento (Vínculo)** tem um funil próprio, com 13 etapas:

![Funil de Vínculo com 13 etapas](images/att_6_for_2300215301.png)

**Etapa**

**Quem reporta**

**Descrição**

**01 a 03**

Client e ambos

Solicitação, solicitação com sucesso e pareamento, como no funil de consentimento.

**04a.** Criação pelo Detentor

Server

Vínculos de clientes da instituição. A etapa **04b** (drop) reúne os recusados pelo detentor e os sem identificador.

**05.** Sinais de risco

Client

Envio dos sinais de risco com sucesso.

**06.** Direcionamento ao Detentor **(D)**

Client

Somada aos inferidos, é o denominador.

**07 a 09**

Server

Início da autenticação, conclusão e direcionamento ao iniciador.

**10a.** Redirecionamento ao Iniciador

Client

Retorno com sucesso. A etapa **10b** (drop) reúne os retornos com erro.

**11.** Autorizadas pelo token

Client

Emissão do token.

**12.** Opções de registro FIDO

Client

Requisição das opções de registro.

**13.** Registro FIDO **(N)**

Client

Registro concluído. É o numerador.

## s9\_49.4. Maiores gargalos e quedas

Abaixo de cada funil, quatro cartões resumem os pontos de maior atenção: os dois maiores gargalos e as duas maiores quedas naturais. Cada cartão traz a passagem, o volume total e as três instituições com maior participação.

![Cartões de maiores gargalos e quedas da PJ](images/att_7_for_2300215301.png)

-   **Gargalo (vermelho):** lista quem mais deixa de reportar a etapa de origem. A etiqueta indica se a responsabilidade é do client ou do server.
    
-   **Queda (amarelo):** lista as instituições com maior queda natural naquela passagem, no papel selecionado em "Visão".
    

O cartão exibe a mensagem **"Sem casos neste recorte"** quando não há um segundo gargalo ou queda para os filtros selecionados.

## s9\_59.5. Taxa de conversão por contraparte

Esta visão mostra o denominador, o numerador e a taxa de conversão de cada contraparte, com PF e PJ lado a lado. São listadas **todas** as contrapartes, da maior para a menor no denominador da PF e, em caso de empate, da PJ.

A contraparte depende do filtro "Visão": se for server, são listados os clients. Se for client, são listados os servers. Para analisar uma instituição específica, selecione o conglomerado em "Controles".

![Taxa de conversão por contraparte](images/att_8_for_2300215301.png)

**Uma taxa de 100% pede atenção.** Quando o client não reporta nenhum direcionamento, entram no denominador somente os consentimentos autorizados, como inferidos. Denominador e numerador ficam iguais e a taxa vai a 100%, sem que isso represente a conversão real. Confirme o caso na seção 9.6: ele aparece como gargalo da etapa 05 para a 06.

## s9\_69.6. Quedas e gargalos em todas as etapas

Esta visão abre o funil completo por contraparte, com uma tabela para PF e outra para PJ. A primeira coluna traz o volume de entrada, a última traz o volume que chegou ao fim e cada coluna intermediária traz uma passagem entre etapas.

![Quedas e gargalos por contraparte, Funil PF](images/att_9_for_2300215301.png)![Quedas e gargalos por contraparte, Funil PJ](images/att_10_for_2300215301.png)

**Célula**

**Como ler**

**Amarela, valor negativo**

Queda: volume que não chegou à etapa seguinte. Inclui a queda justificada e a natural.

**Vermelha, valor positivo**

Gargalo: reporte faltante na etapa de origem. O responsável está na linha abaixo do cabeçalho.

**Sem cor**

Queda ou gargalo abaixo de 1%.

Quanto maior o percentual sobre a etapa de origem (na queda) ou sobre o esperado (no gargalo), mais forte é a cor.

## s9\_79.7. Motivos de drops

Mostra por que as solicitações saem do funil nas duas etapas de drop. Para cada motivo, são apresentados o volume e o percentual sobre os drops da etapa, com PF e PJ lado a lado.

![Motivos de drops nas etapas 04b e 09b](images/att_11_for_2300215301.png)

**Etapa**

**Quem reporta**

**Campo de origem**

**04b** Exclusão de não clientes

Server

additionalinfo\_dropreason

**09b** Direcionamento com erro (10b no Vínculo)

Client

redirect\_error do último retorno com erro

São exibidos os 10 maiores motivos. Os demais são somados em **Outros motivos**.

Para verificar os requisitos de obrigatoriedade dos campos para cada produto, acesse: Regras de Obrigatoriedade (additionalInfo).

# s1010\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026
    
-   Manual de Monitoramento do Open Finance, versão 3.0
    
-   Resolução Conjunta nº 1, de 4 de maio de 2020: disposições gerais sobre implementação do Open Finance
    
-   Resolução BCB nº 32, de 29 de outubro de 2020: requisitos técnicos e procedimentos operacionais do Open Finance
    
-   [Documentação da Taxa de Conversão, item monitorado 2.6.2 (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334)
