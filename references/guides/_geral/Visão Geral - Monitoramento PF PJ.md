# Visão Geral - Monitoramento PF PJ

# Visão Geral

1\. Controle de Versão

2\. Introdução e Objetivos

3\. Sobre a Métrica

3.1. De onde vem cada nota

3.2. Produtos

3.3. Instituição de referência

3.4. Período de apuração

4\. Notas de Origem

4.1. Conversão

4.2. Efetivação

4.3. Completude

5\. Cálculo da Nota do Produto e da Média Geral

5.1. Nota do produto

5.2. Média Geral

5.3. Casas decimais e notas ausentes

5.4. Exemplo de cálculo

6\. Interpretação dos Resultados

6.1. As médias não consideram o volume

6.2. Nota da PJ sem volume de PJ

6.3. Completude na visão do server

6.4. Uso das notas

7\. Outras métricas do painel

7.1. Diferença entre PJ e PF

7.2. Volumes

8\. Interpretação dos Dados no Painel

8.1. Controles

8.2. Notas Gerais

8.3. Notas por métrica e produtos

8.4. Notas por conglomerado e produtos

9\. Referências Normativas

# s11\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

18/12/2026

Versão inicial da documentação da aba **Visão Geral** do painel \[BSC\] Monitoramento PJ.

# s22\. Introdução e Objetivos

Esta aba é o resumo do painel. Ela reúne em uma única nota por produto o que as outras abas mostram em detalhe, e compara pessoa física (PF) e pessoa jurídica (PJ). O objetivo é responder rapidamente três perguntas:

-   Quanto a PJ está distante da PF em cada produto?
    
-   Qual indicador explica essa distância?
    
-   Quais conglomerados têm as menores notas?
    

A Visão Geral não cria uma regra nova para os indicadores. Ela usa as notas calculadas nas abas **Funil de Conversão**, **Funil de Efetivação** e **Completude PJ** e faz a média delas. Este documento explica somente essa combinação. A regra de cada nota está na documentação da aba de origem.

Nenhuma métrica apresentada neste painel utiliza os dados de instituições marcadas como ambiente de teste (FVP). As instituições desconsideradas correspondem aos seguintes orgid:

-   d7384bd0-842f-43c5-be02-9d2b2d5efc2c
    
-   1dbfe32a-5f1e-4841-a30c-9f1b5f24ad36
    
-   b2a8233c-eda6-4c46-8263-813d71508f1b
    

Instituições inativas no cadastro também não são exibidas.

# s33\. Sobre a Métrica

## s3\_13.1. De onde vem cada nota

A nota de cada produto combina até três notas, todas de 0 a 10:

**Nota**

**O que mede**

**Aba de origem**

**Conversão**

Quantos consentimentos solicitados foram autorizados.

Funil de Conversão

**Efetivação**

Quantos pagamentos solicitados foram liquidados. Só existe nos produtos de pagamento.

Funil de Efetivação

**Completude**

Quantos consentimentos têm os campos de identificação preenchidos corretamente.

Completude PJ

A aba **Uso de Consentimento** não tem nota. Dela vem somente o volume de chamadas de dados, exibido como contexto (seção 7.2).

## s3\_23.2. Produtos

**Produto**

**Conversão**

**Efetivação**

**Completude**

**Dados de Clientes**

Sim

Não se aplica

Sim

**Pagamento com Redirecionamento**

Sim

Sim

Sim

**Pagamento sem Redirecionamento**

Sim (vínculo)

Sim

Sim

**Pix Automático**

Sim

Sim

Sim

**Transferência Inteligente**

Sim

Sim

Sim

A identificação de cada produto, pelo endpoint e pelo additionalInfo, é a mesma das abas de origem.

## s3\_33.3. Instituição de referência

Nesta aba, o conglomerado é sempre analisado no papel de **server** (instituição transmissora de dados ou detentora de conta). As notas consideram tudo o que ele recebeu, de todos os clients.

Quando nenhum conglomerado é selecionado, as notas são calculadas com os dados de todos eles juntos. Esse resultado é chamado de **Sistema**.

## s3\_43.4. Período de apuração

O período segue a regra do painel \[BSC\] Produtos, descrita em "Período de apuração" na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334), na versão marcada como **VIGENTE**. A referência **novembro/2026**, usada nos exemplos deste documento, vai de **31/10/2026 a 27/11/2026**.

# s44\. Notas de Origem

Cada nota é calculada na sua aba, depois da soma dos volumes. As metas e as notas são as mesmas nas duas telas.

## s4\_14.1. Conversão

Nota da taxa de conversão do produto, uma para PF e outra para PJ. A meta e a fórmula da nota estão na [documentação da Taxa de Conversão](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334). A abertura por tipo de pessoa está na documentação da aba Funil de Conversão.

## s4\_24.2. Efetivação

Nota da taxa de efetivação do produto, uma para PF e outra para PJ. A meta e a fórmula da nota estão na [documentação de Efetivação de Pagamento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406). A abertura por tipo de pessoa está na documentação da aba Funil de Efetivação.

## s4\_34.3. Completude

Cada campo tem a sua própria nota, conforme a documentação da aba Completude PJ. A nota de Completude combina os campos que existem em cada público:

**Público**

**Nota de Completude**

**PF**

Nota do **Tipo de pessoa**.

**PJ**

Média simples das notas de **Tipo de pessoa**, **Porte** e **Natureza jurídica**.

O Tipo de pessoa tem **uma única nota para PF e PJ**, porque é medido sobre todos os consentimentos juntos. Porte e Natureza jurídica só existem para a PJ.

# s55\. Cálculo da Nota do Produto e da Média Geral

## s5\_15.1. Nota do produto

É a média simples das notas que o produto tem. PF e PJ são calculadas separadamente.

**NOTA DO PRODUTO = (CONVERSÃO + EFETIVAÇÃO + COMPLETUDE) / 3**

Em **Dados de Clientes**, que não tem efetivação, a conta é:

**NOTA DO PRODUTO = (CONVERSÃO + COMPLETUDE) / 2**

## s5\_25.2. Média Geral

É a média simples das notas dos cinco produtos, uma para PF e outra para PJ.

**MÉDIA GERAL = (SOMA DAS NOTAS DOS PRODUTOS) / (QUANTIDADE DE PRODUTOS COM NOTA)**

## s5\_35.3. Casas decimais e notas ausentes

-   **Casas decimais:** toda nota e toda média são exibidas com uma casa decimal, **sem arredondar para cima**. Uma média de 4,86 aparece como 4,8.
    
-   **Ordem do cálculo:** cada média usa as notas já exibidas, e não os valores exatos. Por isso, é possível refazer qualquer conta da aba com os números da tela.
    
-   **Notas ausentes:** quando uma nota não existe (sem volume ou não se aplica), ela aparece como um traço e **fica fora da média**. Não é contada como zero.
    

## s5\_45.4. Exemplo de cálculo

O exemplo usa os dados de **novembro/2026** para a **PJ**, com todos os conglomerados. Primeiro, a Completude de cada produto:

**Produto**

**Tipo de pessoa**

**Porte**

**Natureza jurídica**

**Completude**

Dados de Clientes

10,0

0,0

0,0

**3,3**

Pagamento com Redirecionamento

10,0

0,0

0,0

**3,3**

Pagamento sem Redirecionamento

9,9

10,0

0,0

**6,6**

Pix Automático

10,0

0,0

0,0

**3,3**

Transferência Inteligente

9,9

2,2

0,0

**4,0**

Depois, a nota de cada produto:

**Produto**

**Conversão**

**Efetivação**

**Completude**

**Nota do produto**

Dados de Clientes

2,9

\-

3,3

**3,1**

Pagamento com Redirecionamento

0,0

8,6

3,3

**3,9**

Pagamento sem Redirecionamento

7,6

9,8

6,6

**8,0**

Pix Automático

0,0

5,8

3,3

**3,0**

Transferência Inteligente

5,8

9,3

4,0

**6,3**

**Média Geral**

**4,8**

**NOTA PJ DE DADOS DE CLIENTES = (2,9 + 3,3) / 2 = 3,1**

**MÉDIA GERAL PJ = (3,1 + 3,9 + 8,0 + 3,0 + 6,3) / 5 = 24,3 / 5 = 4,8**

**Leitura:** a PF tem Média Geral 8,5 e a PJ tem 4,8. A efetivação é próxima nos dois públicos (8,9 e 8,3). A distância vem da conversão (6,9 e 3,2) e da completude, em que Porte (2,4) e Natureza jurídica (0,0) são avaliados somente na PJ.

# s66\. Interpretação dos Resultados

## s6\_16.1. As médias não consideram o volume

Nas médias, todos os produtos têm o mesmo peso, com muito ou pouco volume. Em novembro/2026, a PJ teve 648,4 mil solicitações de consentimento em Dados de Clientes, 189 em Pagamento sem Redirecionamento e 26 em Pix Automático. Os três pesam igual na Média Geral.

Antes de priorizar um produto pela nota, confira o volume exibido abaixo dela (seção 7.2). Com poucas solicitações, a nota muda muito de um mês para o outro.

## s6\_26.2. Nota da PJ sem volume de PJ

A nota do Tipo de pessoa vale para PF e PJ. Por isso, um conglomerado que **não recebeu nenhuma solicitação de PJ** em um produto também tem nota de PJ nele. Como as demais notas não existem, a nota do produto fica igual à do Tipo de pessoa, que costuma ser 10,0.

Exemplo real de um conglomerado em novembro/2026, no Pix Automático:

**Solicitações de consentimento**

**Conversão**

**Efetivação**

**Completude**

**Nota do produto**

**PF**

16

0,0

\-

10,0

**5,0**

**PJ**

0

\-

\-

10,0

**10,0**

**Uma nota 10,0 na PJ pede atenção.** Ela pode indicar falta de volume, e não um bom resultado, e também aumenta a Média Geral da PJ do conglomerado. Para confirmar, selecione o conglomerado em "Controles" e veja as solicitações de PJ no capítulo 1 do painel.

## s6\_36.3. Completude na visão do server

Os campos da Completude são reportados pelo **client**, mas nesta aba o conglomerado é analisado como **server**. A nota de Completude de um conglomerado mostra a qualidade do que ele **recebeu**, e não do que ele reportou. Uma nota baixa deve ser tratada com os clients.

Para ver quem precisa corrigir o reporte, use a tabela "Por client" da aba Completude PJ.

## s6\_46.4. Uso das notas

As notas desta aba servem para **comparar PF e PJ** e orientar a análise. O enquadramento da instituição nos itens monitorados considera o resultado total do produto, apresentado no painel \[BSC\] Produtos.

# s77\. Outras métricas do painel

## s7\_17.1. Diferença entre PJ e PF

Mostra a distância entre os dois públicos, em pontos. Aparece em verde quando a PJ está acima da PF, em vermelho quando está abaixo e em cinza quando as notas são iguais.

**DIFERENÇA = NOTA DA PJ - NOTA DA PF**

Exemplo da Média Geral em novembro/2026: 4,8 - 8,5 = **\-3,7**.

## s7\_27.2. Volumes

Abaixo da nota de cada produto, a aba mostra dois volumes do mês. Eles são contexto e **não entram na nota**.

**Volume**

**Onde aparece**

**Origem**

**Solicitações de consentimentos**

Todos os produtos

Etapa 01 da aba Funil de Conversão. No Pagamento sem Redirecionamento, são as solicitações de vínculo.

**Solicitações de pagamentos**

Produtos de pagamento

Total de solicitações da aba Funil de Efetivação.

**Chamadas de dados**

Dados de Clientes

Chamadas com sucesso da aba Uso de Consentimento.

# s88\. Interpretação dos Dados no Painel

## s8\_18.1. Controles

O painel responde aos filtros selecionados em **Controles**. Para retornar à visão sem filtros, basta selecionar "Redefinir para original".

![Topo do painel com a opção Redefinir para original destacada](images/att_0_for_2311553037.png)

Desta forma, têm-se em "**Controles**":

![Controles da aba Visão Geral](images/att_1_for_2311553037.png)

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem de acordo com os dados mais recentes ou **Redefinir** o filtro.

**Campos**

**Descrição**

**Data de Referência**

Seleciona o mês de referência, no formato YYYY-MM-01, conforme o período de apuração (seção 3.4).

**Referência**

Seleciona o conglomerado analisado, sempre no papel de server (seção 3.3).

Os demais filtros das outras abas (Visão, Contraparte, Produtos, Natureza Jurídica, Porte de Empresa e Modalidade) **não alteram** a Visão Geral. Ao comparar uma nota daqui com a da aba de origem, deixe esses filtros sem seleção e use Visão = Server.

## s8\_28.2. Notas Gerais

A aba inicia com a Média Geral e a nota de cada produto, em azul para PF e em laranja para PJ.

![Notas Gerais de PF e PJ por produto](images/att_2_for_2311553037.png)

**Elemento**

**O que mostra**

**Legenda**

Como a nota do produto é formada e de qual aba vem cada parte.

**Média Geral**

Média das notas dos cinco produtos (seção 5.2).

**Nota do produto**

Média de Conversão, Efetivação e Completude (seção 5.1).

**Solicitações e chamadas**

Volumes do mês (seção 7.2).

**Diferença PJ x PF na nota**

Distância entre os dois públicos (seção 7.1).

## s8\_38.3. Notas por métrica e produtos

Esta tabela abre a nota de cada produto nos indicadores que a formam. O objetivo é mostrar **qual indicador** puxa a nota para baixo.

![Notas por métrica e produtos](images/att_3_for_2311553037.png)

**Linha**

**O que mostra**

**Média Geral**

Nota de cada produto, igual à do capítulo 1 do painel.

**Conversão de consentimento**

Nota de Conversão (seção 4.1).

**Efetivação de pagamento**

Nota de Efetivação (seção 4.2).

**Tipo de pessoa**

Uma nota única para PF e PJ, em célula unida (seção 4.3).

**Porte** e **Natureza jurídica**

Notas dos campos, somente para PJ (seção 4.3).

A **coluna Média Geral** traz a média de cada indicador entre os produtos. As cores seguem a nota:

**Cor**

**Nota**

Verde

7 ou mais

Amarelo

De 5 a menos de 7

Vermelho

Menos de 5

Traço

Não se aplica ou sem dados

**Exemplo de leitura:** em novembro/2026, o Pagamento com Redirecionamento tem nota 9,1 na PF e 3,9 na PJ. A efetivação é alta nos dois (9,8 e 8,6). O que separa os públicos é a conversão (7,6 e 0,0) e o preenchimento de porte e natureza jurídica.

## s8\_48.4. Notas por conglomerado e produtos

Esta tabela mostra as notas de cada conglomerado, com PF e PJ lado a lado. A primeira linha é o **Sistema**, calculado com os dados de todos os conglomerados juntos. As demais usam somente os dados do próprio conglomerado.

![Notas por conglomerado e produtos](images/att_4_for_2311553037.png)

-   São listados **todos** os conglomerados que atuam como server, da menor para a maior Média Geral, considerando PF e PJ juntas.
    
-   A coluna **Média Geral** considera somente os produtos em que o conglomerado tem nota.
    
-   O traço indica que não há dados do produto para o conglomerado.
    
-   As cores são as mesmas da tabela anterior (seção 8.3).
    

A linha Sistema **não** é a média das linhas dos conglomerados. Ela é calculada com a soma dos volumes, e os conglomerados com mais volume têm mais influência nela.

Antes de comparar conglomerados pela Média Geral, confira em quantos produtos cada um tem nota e se há volume de PJ (seção 6.2). Um conglomerado com um único produto não é comparável a outro com cinco.

# s99\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026
    
-   Manual de Monitoramento do Open Finance, versão 3.0
    
-   Resolução Conjunta nº 1, de 4 de maio de 2020: disposições gerais sobre implementação do Open Finance
    
-   Resolução BCB nº 32, de 29 de outubro de 2020: requisitos técnicos e procedimentos operacionais do Open Finance
    
-   [Documentação da Taxa de Conversão, item monitorado 2.6.2 (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2173338334)
    
-   [Documentação de Efetivação de Pagamento (versão vigente)](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/folder/2291597406)
