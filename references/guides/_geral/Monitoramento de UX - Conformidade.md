# Monitoramento de UX - Conformidade

## Dashboard de Monitoramento - Conformidade de UX

O dashboard de **Conformidade** ao Guia de Experiência apresenta os resultados da avaliação das jornadas monitoradas em relação aos requisitos definidos no Guia de Experiência do Open Finance Brasil.

A visão permite acompanhar o percentual de itens avaliados que estão conformes ou não conformes ao Guia, possibilitando a análise dos resultados de forma consolidada e detalhada por marca, jornada, papel e segmento.

Além da visão consolidada da conformidade, o dashboard permite acompanhar os tickets relacionados às não conformidades identificadas, bem como o resultado das avaliações após a implementação das correções.

### **Filtros disponíveis**

Os resultados apresentados no dashboard podem ser filtrados por:

-   Ciclo: ciclo de monitoramento a ser analisado;
    
-   Produto: produto ao qual a jornada está associada;
    
-   Marca: instituição/marca participante;
    
-   Jornada: jornada avaliada;
    
-   Etapa: etapa específica da jornada;
    
-   Segmento: PF ou PJ;
    
-   Papel: Detentora, Iniciador, Receptora e Transmissora.
    

Os filtros selecionados são aplicados às informações apresentadas nos indicadores, gráficos e detalhamento dos itens avaliados.

![image-20260915-144803.png](images/image-20260915-144803.png)

### **Indicadores Gerais**

![image-20260908-164046.png](images/image-20260908-164046.png)

**Qtd. Marcas:** Quantidade de marcas consideradas no monitoramento, de acordo com os filtros selecionados.

**Qtd. Itens**: Quantidade total de itens/requisitos avaliados no monitoramento.

**Conforme:** Percentual de itens avaliados que estão em conformidade com os requisitos estabelecidos no Guia de Experiência.

Fórmula: % Conforme = Quantidade de itens conformes ÷ (Quantidade de itens conformes + Quantidade de itens não conformes) × 100

No exemplo apresentado: 2.231 itens avaliados como conforme ou não conforme, 94% conformes e 6% não conformes

**Não Conforme:** Percentual de itens avaliados que apresentaram não conformidade em relação aos requisitos estabelecidos no Guia.

Fórmula: % Não Conforme = Quantidade de itens não conformes ÷ (Quantidade de itens conformes + Quantidade de itens não conformes) × 100

Os percentuais de Conforme + Não Conforme totalizam 100%, considerando o universo de itens avaliados para a Marca.

**Transmissoras:** Quantidade de instituições monitoradas como Transmissoras no universo selecionado.

**Receptoras:** Quantidade de instituições monitoradas como Receptoras no universo selecionado.

**Iniciadoras:** Quantidade de instituições que desempenham o papel de Iniciadora no universo selecionado.

**Detentoras:** Quantidade de instituições que desempenham o papel de Detentora no universo selecionado.

**PF:** Quantidade de Marcas avaliadas no segmento Pessoa Física.

**PJ:** Quantidade de Marcas avaliadas associados ao segmento Pessoa Jurídica.

### **Indicadores de Conformidade por Marca**

![image-20260908-164634.png](images/image-20260908-164634.png)

O gráfico **Conformidade por Marca** apresenta o percentual de itens avaliados que estão conformes e não conformes para cada marca monitorada.

A visualização permite comparar o nível de aderência das diferentes marcas aos requisitos estabelecidos no Guia e identificar aquelas que apresentam maior concentração de conformidades e de não conformidades.

**Cálculo:**

**% Conforme** = Itens conformes da marca ÷ (Quantidade de itens conformes da marca + Quantidade de itens não conformes da marca) × 100

**% Não Conforme** = Itens não conformes da marca ÷ (Quantidade de itens conformes da marca + Quantidade de itens não conformes da marca) × 100

### **Conformidade atualizada da Marca (As notas são dados on-line, baseado na atualização do ticket)**

A tabela apresenta o detalhamento dos resultados de conformidade por marca, considerando a atualização da situação dos itens não conformes a partir do tratamento dos respectivos tickets.

A atualização da conformidade segue as seguintes regras:

1.  Cada item identificado como não conforme possui um ticket associado para tratamento da não conformidade;
    
2.  Quando o ticket é atualizado para um dos seguintes status — Cancelado, Encaminhado para N3 – Análise Técnica, Correção Implementada, Aguardando Validação da Não Conformidade, Em Validação de Evidência ou Atendimento Encerrado — o item associado é considerado resolvido;
    
3.  Os itens associados a tickets considerados resolvidos passam a ser contabilizados como Conforme para fins de atualização do resultado da Marca.
    

Essa visão permite acompanhar a evolução da conformidade da Marca, relacionando o resultado da avaliação realizada ao final do ciclo com o tratamento das não conformidades identificadas.

A tabela exibe as seguintes informações:

-   **Marca** \- Marca participante do monitoramento;
    
-   **Conforme** \- total de itens da Marca em conformidade com o Guia ao final do Ciclo de Monitoramento;
    
-   **%** - % de conformidade da Marca ao final do Ciclo de Monitoramento;
    
-   **Não Conforme** - total de itens da Marca em desconformidade com o Guia ao final do Ciclo de Monitoramento;
    
-   **%** - % de desconformidade da Marca ao final do Ciclo de Monitoramento;
    
-   **Total de tickets** - Total de tickets abertos para correção de não conformidade da Marca;
    
-   **Tickets encerrados** - Total de tickets classificados com resolvidos, de acordo com as regras descritas acima;
    
-   **Novo Conforme** - soma do quantitativo de Conforme e Tickets encerrados da Marca;
    
-   **% Novo Conforme** - Novo Conforme ÷ (Conforme + Não Conforme) × 100 da Marca;
    
-   **Dentro do SLA -** verifica se todos os tickets abertos para a Marca no Ciclo foram resolvidos “Dentro do SLA”;
    
-   **Nota -** a nota é definida considerando o % Novo Conforme e se todos os tickets estão Dentro do SLA, conforme a escala abaixo:
    

![image-20260908-170544.png](images/image-20260908-170544.png)

### **Indicadores por Jornada, Papel e Segmento**

![image-20260908-171104.png](images/image-20260908-171104.png)

O gráfico **Conformidade por Jornada** apresenta o percentual de itens conformes e não conformes para cada jornada monitorada.

Essa visão permite identificar quais jornadas apresentam maior aderência ao Guia e quais concentram maior volume de não conformidades.

No exemplo, Gestão Open Finance apresenta uma concentração significativamente maior de não conformidades e, portanto, constitui um ponto de atenção para análise.

**Conformidade por Papel**

O gráfico Conformidade por Papel apresenta os resultados de acordo com o papel desempenhado pela instituição na jornada.

No exemplo:

Papel Conforme Não Conforme  
Transmissora 94% 6%  
Receptora 90% 10%  
Essa visão permite avaliar se existem diferenças relevantes na aderência ao Guia de acordo com o papel exercido no fluxo.

**Conformidade por Segmento**

O gráfico Conformidade por Segmento apresenta os resultados de conformidade considerando o segmento da jornada:

PF — Pessoa Física  
PJ — Pessoa Jurídica

No exemplo apresentado:

Segmento Conforme Não Conforme  
PF 92% 8%  
PJ 88% 12%  
Essa visão possibilita identificar diferenças de aderência ao Guia entre os segmentos monitorados.

**Detalhamento por Marca e Jornada**

![image-20260908-172451.png](images/image-20260908-172451.png)

A tabela de detalhamento apresenta os itens utilizados na avaliação da conformidade das jornadas.

Cada registro corresponde a um requisito avaliado, permitindo identificar exatamente o contexto em que a medição foi realizada.
