# Monitoramento de UX - Sucesso na Jornada

## Dashboard de Monitoramento do Sucesso na Jornada

O Dashboard de Sucesso na Jornada apresenta os resultados obtidos nos ciclos de monitoramento da jornada do cliente no Open Finance, permitindo acompanhar a efetividade das jornadas monitoradas e identificar os resultados de sucesso ou insucesso na execução dos testes.

A visão apresenta os resultados de forma consolidada e detalhada, possibilitando a análise por marca, jornada, papel e segmento, além do acompanhamento do número de tentativas necessárias para a efetivação da jornada.

O dashboard é composto por indicadores e gráficos que permitem avaliar o desempenho geral do ciclo e identificar jornadas, marcas ou perfis que apresentam maior ocorrência de insucesso.

### **Filtros disponíveis**

Os resultados apresentados no dashboard podem ser filtrados por:

-   Ciclo: ciclo de monitoramento selecionado;
    
-   Produto: produto monitorado;
    
-   Marca: instituição/marca participante;
    
-   Jornada: jornada avaliada;
    
-   Etapa: etapa da jornada;
    
-   Segmento: PF ou PJ;
    
-   Papel: Detentora, Iniciador, Receptora e Transmissora.
    

Os filtros selecionados são aplicados aos indicadores e gráficos apresentados na página.

![image-20260915-142000.png](images/image-20260915-142000.png)

### **Indicadores Gerais**

![image-20260908-130220.png](images/image-20260908-130220.png)

**Qtd. Marcas:** Quantidade de marcas avaliadas no monitoramento do ciclo, de acordo com os filtros selecionados.

**Jornadas Monitoradas:** Quantidade total de jornadas previstas e executadas no escopo do monitoramento.

Esse indicador representa o universo utilizado como base para o cálculo do sucesso da jornada.

**Efetivadas:** Quantidade de jornadas monitoradas que foram concluídas com sucesso, considerando as tentativas realizadas.

**Efetivadas na 1ª Tentativa:** Quantidade de jornadas que foram concluídas com sucesso já na primeira tentativa de execução.

**% SIM:** Percentual de jornadas efetivadas com sucesso em relação ao total de jornadas monitoradas.

Fórmula: % SIM = Jornadas Efetivadas ÷ Jornadas Monitoradas × 100. No exemplo apresentado no dashboard: 62 jornadas efetivadas ÷ 69 jornadas monitoradas = 89,86% ≈ 90%

**% NÃO:** Percentual de jornadas que não foram efetivadas em relação ao total de jornadas monitoradas.

Fórmula: % NÃO = Jornadas Não Efetivadas ÷ Jornadas Monitoradas × 100. No exemplo, 7 jornadas não efetivadas ÷ 69 jornadas monitoradas = 10,14% ≈ 10%

Assim, % SIM + % NÃO = 100%, considerando o universo de jornadas monitoradas.

**Transmissoras:** Quantidade de Marcas avaliadas no papel de Transmissoras.

**Receptoras:** Quantidade de Marcas avaliadas no papel de Receptoras.

**Iniciadoras:** Quantidade de Marcas avaliadas no papel de Iniciadoras.

**Detentoras:** Quantidade de Marcas avaliadas no papel de Detentoras.

**PF:** Quantidade de Marcas avaliadas no segmento Pessoa Física.

**PJ:** Quantidade de Marcas avaliadas no segmento Pessoa Jurídica.

### **Indicadores de Sucesso por Marca**

Sucesso por Marca

O gráfico **Sucesso por Marca** apresenta o percentual de jornadas efetivadas e não efetivadas para cada marca participante do ciclo.

Para cada marca são consideradas as jornadas pertencentes ao seu respectivo escopo de monitoramento.

**Cálculo:**

**% SIM da Marca:** Jornadas efetivadas da marca ÷ Jornadas monitoradas da marca × 100

**% NÃO da Marca:** Jornadas não efetivadas da marca ÷ Jornadas monitoradas da marca × 100

A visualização permite identificar rapidamente as marcas com maior ou menor percentual de sucesso.

**Exemplo do dashboard:** algumas marcas apresentam 100% de sucesso, enquanto outras apresentam resultados inferiores, permitindo direcionar a análise para os casos com ocorrência de insucesso.

Na tabela do gráfico é possível verificar para cada Marca:  
**Jornada**: As jornadas que foram monitoradas

**Nº da tentativa**: Em qual tentativa a jornada foi ou não efetivada

**Total de Jornadas:** Quantas vezes a jornada foi avaliada. No exemplo do dashboard, a jornada de Gestão de Pagamentos - Pix foi testada 2 vezes para o Banco A, considerando o papel de Iniciadora e de Detentora.

**% SIM da Marca:** % de Sim da Jornada para a Marca

**% NÃO da Marca:** % de Não da Jornada para a Marca

### **Indicadores de Sucesso por Jornada**

![image-20260908-135849.png](images/image-20260908-135849.png)

O gráfico **Resultados Gerais - Sucesso nas Jornadas** apresenta uma visão consolidada do ciclo, permitindo comparar:

-   Jornadas monitoradas;
    
-   Jornadas efetivadas;
    
-   Jornadas com sucesso na 1ª tentativa;
    
-   Jornadas não efetivadas.
    

O gráfico **Jornadas Efetivadas** apresenta a quantidade de jornadas monitoradas por marca e o número de tentativas necessárias para sua efetivação.

São consideradas as seguintes situações:

-   Sucesso na 1ª tentativa;
    
-   Sucesso na 2ª tentativa;
    
-   Sucesso na 3ª tentativa;
    
-   Jornadas monitoradas, utilizada como referência do universo analisado.
    

Essa visualização permite identificar não apenas se a jornada foi efetivada, mas também quantas tentativas foram necessárias para alcançar o sucesso.

Importante: a quantidade de tentativas representa as execuções realizadas até que a jornada fosse efetivada ou até que o limite definido para o monitoramento fosse atingido.

### **Indicadores de Sucesso por Jornada, Papel e Segmento**

![image-20260908-140710.png](images/image-20260908-140710.png)

O gráfico **Sucesso na Jornada** apresenta o percentual de sucesso e insucesso para cada jornada monitorada.

No exemplo apresentado:

-   Pix – Jornada Básica de Iniciação: 93% de sucesso;
    
-   Gestão de Pagamentos: 76% de sucesso;
    
-   Gestão de Pagamentos – Pix: 68% de sucesso.
    

**Cálculo**

Para cada jornada:

-   % de Sucesso = Jornadas efetivadas da jornada ÷ Jornadas monitoradas da jornada × 100
    
-   % de Insucesso = Jornadas não efetivadas da jornada ÷ Jornadas monitoradas da jornada × 100
    

O gráfico permite comparar o desempenho entre as diferentes jornadas e identificar aquelas que concentram maior percentual de insucesso.

**Sucesso por Papel**

O gráfico Sucesso por Papel apresenta o resultado das jornadas considerando o papel desempenhado pela Marca no fluxo do Open Finance: Detentora, Iniciadora, Transmissora, Receptora

No exemplo do ciclo apresentado:

**Papel Sucesso Insucesso**  
Detentora 85% 15%  
Iniciadora 78% 22%

**Cálculo:** % de Sucesso = Jornadas efetivadas do papel ÷ Jornadas monitoradas do papel × 100

Essa visão permite identificar **diferenças de desempenho** entre os papéis exercidos pelas instituições nas jornadas monitoradas.

**Sucesso por Segmento**

O gráfico Sucesso por Segmento apresenta o resultado das jornadas de acordo com o segmento do cliente:

-   PF — Pessoa Física
    
-   PJ — Pessoa Jurídica
    

O percentual é calculado considerando exclusivamente as jornadas pertencentes ao segmento selecionado.

**Cálculo:** % de Sucesso = Jornadas efetivadas do segmento ÷ Jornadas monitoradas do segmento × 100

No exemplo apresentado, o resultado consolidado para PF é de 82% de sucesso e 18% de insucesso.

**Detalhamento por Marca e Jornada**

![image-20260908-141555.png](images/image-20260908-141555.png)

A tabela apresenta o detalhamento dos resultados utilizados na consolidação dos gráficos.
