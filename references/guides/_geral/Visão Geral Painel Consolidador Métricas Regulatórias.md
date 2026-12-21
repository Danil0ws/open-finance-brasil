# Visão Geral Painel Consolidador Métricas Regulatórias

none

# 1\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1

10 de nov. de 2026

Versão inicial da documentação

# 2\. Introdução e Objetivos

Essa aba Visão Geral tem como finalidade oferecer uma visão consolidada da conformidade de todos os conglomerados participantes. Ela permite acompanhar a evolução do ecossistema mês a mês, identificar os itens monitorados com maior concentração de desconformidades e comparar a situação entre conglomerados e cadeiras.

É destinada à equipe de monitoramento do Open Finance, apoiando a priorização das ações de acompanhamento e a identificação de tendências. A leitura segue a mesma lógica da aba Visão Instituição: parte dos números consolidados do ecossistema e chega ao detalhe por conglomerado e item monitorado.

panel\_c1

**Atenção:** esta aba é destinada ao monitoramento consolidado do Open Finance. Quando acessada por uma instituição, exibe apenas os seus próprios dados. Para o acompanhamento individual, utilize a aba **Visão Instituição**.

# 3\. Interpretação dos Dados no Painel

As informações contidas nesse item têm como objetivo ajudar o usuário a compreender cada um dos visuais e campos exibidos no painel.

## 3.1. Controles

panel\_c1

O painel é **interativo.** Seleções realizadas sobre linhas de tabelas interferem nos filtros aplicados nas visões posteriores. Para retornar a visão sem filtros basta selecionar “Redefinir para original”.

![image-20261110-193927.png](images/image-20261110-193927.png)panel\_c1

Ao clicar nos três pontos ao lado de um filtro, é possível **Atualizar** as opções de filtragem disponíveis de acordo com os dados mais recentes ou **Redefinir** o filtro, retornando às opções originalmente carregadas.

**Especificação dos filtros:**

**Campos**

**Descrição**

**Conglomerado**

Seleciona o Conglomerado desejado.

**Métrica**

Seleciona a métrica desejada.

**Mês de Referência**

Seleciona o mês de referência para filtrar o Mapa de Conformidade Regulatória por Conglomerado

**19 Conglomerados**

Seleciona os 19 principais conglomerados.

## **3.2. Visão Geral**

Os gráficos abaixo apresentam a evolução mensal da conformidade do ecossistema e devem ser lidos em conjunto. O gráfico de barras empilhadas **Distribuição das Instituições por Quantidade de Itens em Desconformidade** distribui os conglomerados conforme a quantidade de itens não conformes no mês. O total no topo de cada barra é a quantidade de conglomerados avaliados. O gráfico de linhas **Evolução da Conformidade: Conglomerado e Itens Monitorados** compara dois indicadores: o **% Conglomerado**, percentual de conglomerados sem nenhum item não conforme (a faixa Conforme do gráfico de barras dividida pelo total da barra), e o **% Itens**, percentual de itens conformes em relação ao total de itens avaliados no mês.

![image-20261113-231343.png](images/image-20261113-231343.png)

## **3.3. Linha do tempo**

A linha do tempo abaixo, representada por um mapa de calor, apresenta, mês a mês, o percentual de conglomerados conformes em cada item monitorado, agrupado por escopo. O percentual considera apenas os conglomerados avaliados naquele item e mês. Ao passar o mouse sobre um valor, são exibidas as quantidades de conglomerados avaliados e conformes.

As cores indicam o nível de conformidade do item no ecossistema: abaixo de 50% (vermelho), de 50% a 79% (amarelo) e 80% ou mais (verde). A linha **Total** mostra o percentual de conglomerados em conformidade no mês (sem nenhum item não conforme), o mesmo indicador do **% Conglomerado** no gráfico de linhas da seção 3.2.

![image-20261113-231452.png](images/image-20261113-231452.png)

## **3.4. Tabela de Detalhamento**

A tabela abaixo detalha os visuais anteriores, apresentando, por conglomerado, o resultado de conformidade e a situação de cada item monitorado. Cada conglomerado pode ser expandido (ícone “+”) para consultar os status dos itens que foram monitorados.

![image-20261110-203622.png](images/image-20261110-203622.png)panel\_c1

**Informação:** a tabela é filtrada pelas seleções feitas nos gráficos acima. Ao selecionar um mês no mapa de calor, são exibidos os conglomerados avaliados naquele mês. Ao selecionar uma faixa no gráfico de barras, são exibidos apenas os conglomerados daquela faixa. Assim, é possível identificar quais conglomerados compõem cada número dos gráficos e quais itens estão em desconformidade.

**Campo**

**Descrição**

**Conglomerado**

Conglomerado participante. Ao expandir, são exibidos os itens monitorados.

**Itens Avaliados**

Quantidade de itens avaliados.

**Itens Conformes**

Quantidade de itens com status Conforme no mês

**Itens Não Conformes**

Quantidade de itens com status Não Conforme ou Diagnóstico no mês.

**% Conformidade**

Percentual de itens conformes em relação ao total de itens avaliados no mês.

## **3.5. Mapa de Conformidade Regulatória por Conglomerado**

O Mapa de Conformidade Regulatória consolida o status de cada conglomerado nos itens monitorados, considerando o mês selecionado no controle Mês de Referência.

A visualização permite comparar a situação dos conglomerados entre os diferentes itens e evidenciar onde as desconformidades se concentram, seja por cadeira, conglomerado ou escopo. Dessa forma, oferece uma visão consolidada dos resultados do monitoramento regulatório, apoiando a análise dos indicadores e a priorização das tratativas necessárias.

![image-20261113-231139.png](images/image-20261113-231139.png)

# 4\. Referências Normativas

-   Instrução Normativa BCB nº 706, de 29 de janeiro de 2026 – Manual de Monitoramento do Open Finance, versão 3.0
    

-   Resolução Conjunta nº 1, de 4 de maio de 2020 – Disposições gerais sobre implementação do Open Finance
    

-   Resolução BCB nº 32, de 29 de outubro de 2020 – Requisitos técnicos e procedimentos operacionais do Open Finance
