# Tempo de Experiência de Autorização

none

# 1\. Controle de Versão

**Versão**

**Data**

**Resumo das Alterações**

1 

25/09/2026 

Versão inicial – compilação das 5 métricas (Cobertura, Percentual de Liquidados, Acurácia, Tempo de Experiência de Efetivação e Tempo de Experiência de Autorização), fontes informacionais (Base de Status de Pagamentos e Base de Pagamentos) e análise dos resultados. 

# 2\. Introdução e Objetivos

A métrica de Tempo de Experiência de Autorização verifica se o tempo entre etapas da jornada de autorização de um pagamento está dentro dos limites esperados, com foco na experiência do usuário durante a autorização, e não na efetivação do pagamento. Para isso, ela mede dois intervalos: o tempo até o usuário ser redirecionado para a autorização e, após a autorização, o tempo entre o redirecionamento do usuário de e a solicitação do pagamento. Diferentemente de outras métricas, esta não verifica se o pagamento existe nas duas bases nem se os status coincidem, medindo apenas o intervalo de tempo entre eventos de um mesmo consentimento.

# 3\. Sobre a Métrica

Esta métrica abrange as duas jornadas de autorização suportadas: Fido e Hybrid.

## 3.1. Fontes informacionais

A apuração do Tempo de Experiência da Autorização é feita integralmente via Plataforma de Coleta de Métricas (PCM), entretanto as bases de dados utilizadas dependem da jornada:

_**Jornada Fido**_

-   **Base de Pagamentos (BP-f):** Não há uma base de autorização separada, e os dois eventos de cada etapa (início e fim) são reportados pela Instituição Iniciadora (Client).
    

_**Jornada Hybrid**_

-   **Base de Hybridflow (BH):** Registra o redirecionamento do Server para o Client ao final da autorização. Essa informação é reportada pela Instituição Detentora (Server).
    
-   **Base de Pagamentos (BP-h):** Registra a etapa final da autorização. Essa informação é reportada pela Instituição Iniciadora (Client).
    

## 3.2. Critérios de tempo de experiência de autorização

_**Envio para a autorização - aplicado somente na Jornada Fido**_

-   **ts1:** Momento de solicitação do consentimento de pagamento.
    
-   **ts2:** Momento de envio da biometria para autorização.
    

_**Retorno da autorização**_

-   **ts1:** Momento de retorno após autorização realizada com sucesso
    
-   **ts2:** Momento do envio da solicitação de pagamento
    

A métrica mede justamente ts2 − ts1, de acordo com a imagem abaixo:

![image-20260923-145205.png](images/image-20260923-145205.png)

Nem todas as solicitações de pagamentos entram no cálculo. Uma solicitação é considerada inválida, ficando fora do cálculo do percentil, em três situações:

-   **(a) ts2 não foi encontrado a partir de ts1:** a BSP nunca reportou um status final para aquele pagamento dentro da janela de apuração.
    
-   **(b) ts2 possui registro anterior a ts1:** o status final foi reportado antes da própria solicitação, uma diferença negativa (indício de problema de relógio ou de dado, não de SLA).
    

wide1540

Tanto ts1 quanto ts2 são reportados originalmente em GMT (UTC) pelas instituições, na origem, e convertidos para horário de Brasília (BRT, UTC-3) antes de entrarem no cálculo. Essa conversão não altera a duração observada (ts2 − ts1) — o mesmo deslocamento é aplicado aos dois timestamps —, mas é imprescindível para a correta atribuição do pagamento ao dia e ao mês de referência ([Seção](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.1.-Per%C3%ADodo-de-apura%C3%A7%C3%A3o) 4.1), sobretudo para eventos próximos à virada da meia-noite.

## 3.3. Regra de deduplicação

Quando há mais de um evento para a mesma solicitação, considera-se apenas um para fins de apuração do ts2. Como o primeiro reporte já aponta que houve sucesso, considera-se o primeiro momento ocorrido em todas as jornada.

Regra de deduplicação1800sqltrue

## 3.4. Jornada Fido

A Jornada Fido é apurada inteiramente a partir da Base de Pagamentos e possui duas etapas independentes, cada uma com sua própria Métrica SLA: Envio para a Autorização e Retorno da Autorização.

Nessa jornada, a chave de cruzamento entre as bases é sempre o ID de consentimento.

_**Envio para a autorização**_

Mede o intervalo entre o consentimento inicial e o envio para a verificação biométrica, ambos reportados pela Instituição Iniciadora (Client).

Filtros para ts1 - Início1800sqltrueFiltros para ts2 - Fim1800sqltrue

_**Retorno da autorização**_

Mede o intervalo entre a conclusão da autorização do consentimento e o envio do pagamento propriamente dito, novamente, os dois momentos são reportados pela instituição Iniciadora (Client).

Filtros para ts1 - Início1800sqltrueFiltros para ts2 - Fim1800sqltrue

## 3.5. Jornada Hybrid

A Jornada Hybrid só tem uma etapa medida: Retorno da Autorização. O retorno da autorização na Jornada Hybrid é o retorno do redirecionamento da Instituição Detentora (Server) para a Instituição Iniciadora (Client), feito ao final da autorização no aplicativo da Instituição Detentora.

Nessa jornada, a chave de cruzamento entre as bases é sempre o ID de consentimento.

_**Retorno da autorização**_

Mede o intervalo entre a conclusão da autorização do consentimento e o envio do pagamento propriamente dito, novamente, os dois momentos são reportados pela instituição Iniciadora (Client).

Filtros para ts1 - Início1800sqltrueFiltros para ts2 - Fim1800sqltrue

# 4\. Cálculo do Tempo de Experiência de Autorização

## 4.1. Período de apuração

O Tempo de Experiência de Efetivação é apurado mensalmente, com base em ciclos semanais que se iniciam aos sábados e encerram-se às sextas-feiras. Uma semana pertence ao mês de referência quando a sua respectiva sexta-feira estiver contida dentro daquele mês.

Para esta métrica, não há necessidade de um período de extensão, visto que o fluxo não depende do status, mas sim do reporte da informação.

Exemplo ilustrativo1800

EXEMPLO ILUSTRATIVO

![ChatGPT Image 3 de ago. de 2026, 17\_44\_32-20260803-204608.png](images/ChatGPT%20Image%203%20de%20ago.%20de%202026,%2017_44_32-20260803-204608.png)

Definição das semanas de um mês de referência:

-   **Maio**: semana 1 (25/04 a 01/05), semana 2 (02/05 a 08/05), semana 3 (09/05 a 15/05), semana 4 (16/05 a 22/05) e semana 5 (23/05 a 29/05).
    
-   **Junho**: semana 1 (30/05 a 05/06), semana 2 (06/06 a 12/06), semana 3 (13/06 a 19/06) e semana 4 (20/06 a 26/06).
    
-   Demais dias de Junho (27-30) entram para a referência de **Julho**
    

## 4.2. Regra de fuso horário (BRT)

As instituições enviam os timestamps de ts1 (POST na BP) e ts2 (evento de status na BSP) em UTC. Antes de qualquer cálculo, ambos são convertidos para o horário de Brasília (UTC-3).

Essa conversão não altera a duração medida (ts2 − ts1), já que os dois timestamps recebem o mesmo ajuste. O que ela altera é a data atribuída a cada evento, e por isso é indispensável: garante que a apuração por dia (seção 6.6) e por mês de referência ([Seção 4.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.1.-Per%C3%ADodo-de-apura%C3%A7%C3%A3o)) siga o horário local em que o pagamento ocorreu.

![image-20260922-214507.png](images/image-20260922-214507.png)

## 4.3. Chave de cruzamento entre Jornadas

Para esta métrica, a chave é sempre o ID de consentimento — em todas as jornadas e etapas. Não há conceito de ID de pagamento associado ao consentimento nesta métrica.

**Produto**

**chave\_server (BSP)**

**chave\_client (BP)**

Fido

\-

additionalinfo\_consentid

Hybrid

consentid

additionalinfo\_consentid

## 4.4. Limites de SLA

Cada referência de jornada tem seu próprio limite de referência, expresso em milissegundos. Diferente do Tempo de Experiência de Efetivação, não há aqui uma referência de tipo recorrente (P100): todas as referências de jornada usam P50 e P99, porque a experiência de autorização — em qualquer uma das duas jornadas — deve ser concluída em poucos segundos, sem o conceito de agendamento aplicável a Pagamento Recorrente.

### 4.4.1. Tabela de valores

**Referência de Pagamento**

**P50**

**P99**

Fido — Envio para a Biometria

1.250 ms (1,25 s)

4.500 ms (4,5 s)

Fido — Retorno da Autorização

1.250 ms (1,25 s)

4.500 ms (4,5 s)

Hybrid — Retorno da Autorização

10.000 ms (10 s)

50.000 ms (50 s)

## 4.5. Fórmulas

### 4.5.1. Solicitações válidas

Antes de aplicar as fórmulas de SLA, é preciso definir o que é uma solicitação válida: o resultado do cruzamento entre ts1 e ts2 pela chave de cruzamento ([Seção 4.3](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.3.-Chave-de-cruzamento-entre-Jornadas)), descartando as duas situações de invalidação da [Seção 3.2](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#3.2.-Crit%C3%A9rios-de-tempo-de-experi%C3%AAncia-de-autoriza%C3%A7%C3%A3o):

#F4F5F7wide1800

**% SOLICITAÇÕES VÁLIDAS = SOLICITAÇÕES VÁLIDAS / TOTAL DE SOLICITAÇÕES DE PAGAMENTOS**

Solicitações válidas1800sqltrue = evento\_fim. -- seção 4.3 ) select \* from base\_pareada where 1=1 and ts2 is not null -- exclui (a): evento de fim não encontrado and vl\_tempo\_autorizacao >= 0 -- exclui (b): diferença negativa (ts2 < ts1)\]\]>

### 4.5.2. Atendimento do SLA

Para cada percentil apurado sobre a base de Solicitações Válidas ([Subseção 4.5.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.1.-Solicita%C3%A7%C3%B5es-v%C3%A1lidas)), calcula-se o quanto o valor observado representa em relação ao limite de SLA daquela referência de jornada. O numerador é o valor observado do percentil (P50 ou P99) e o denominador é o limite de SLA correspondente, definido na tabela da [Subseção 4.4.1.](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.4.1.-Tabela-de-valores)

#F4F5F7wide1800

**ATENDIMENTO SLA (Px) = VALOR OBSERVADO (Px) / LIMITE DE SLA (Px)**

Atendimento ao SLA1800sqltruewide1540

Um resultado de 100% significa que o valor observado bateu exatamente no limite; acima de 100%, o limite foi ultrapassado.

### 4.5.3. Métrica SLA

#F4F5F7wide1800

**MÉTRICA SLA = MAIOR( ATENDIMENTO SLA P50, ATENDIMENTO SLA P99)**

Métrica SLA1800sqltrue

### 4.5.4. Métrica ponderada

A Jornada Fido tem duas referências (Envio e Retorno da Autorização); a Métrica SLA consolidada da jornada é a média entre as duas, ponderada pelo volume de Solicitações Válidas de cada uma:

#F4F5F7wide1800

**MÉTRICA SLA PONDERADA = ((MÉTRICA SLA ENVIO \* SOLICITAÇÕES VÁLIDAS ENVIO) +**

**(MÉTRICA SLA RETORNO \* SOLICITAÇÃO VÁLIDAS RETORNO)) /**

**SOLICITAÇÕES VÁLIDAS**

wide1540

Na Jornada Hybrid, que só tem a referência Retorno, a Métrica SLA da jornada é o próprio valor de Retorno — não há o que ponderar.

### 4.5.5. Ordenação das instituições: Coeficiente de impacto

Tanto a visualização por Server (Seção 6.4) quanto o acompanhamento por contraparte (Seção 6.5) ordenam as instituições de forma decrescente por este fator, em volume absoluto. Para Tempo de Experiência de Autorização, o coeficiente de impacto é o volume de Solicitações Válidas ([Subseção 4.5](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.1.-Solicita%C3%A7%C3%B5es-v%C3%A1lidas)) — ou seja, instituições com mais solicitações dentro do escopo do cálculo aparecem primeiro, por concentrarem maior potencial de impacto na Métrica SLA apurada:

#F4F5F7wide1800

**COEFICIENTE DE IMPACTO = SOLICITAÇÕES VÁLIDAS**

## 4.6. Exemplo prático

Exemplos realizado sobre a Jornada Fido

**Referência de Pagamento**

**Solicitações válidas**

**P50 Observado**

**P99 Observado**

Envio para a Autorização

12.333.000

408 ms

2.020 ms

Retorno da Autorização

12.108.000

492 ms

1.171 ms

_**Envio para a Autorização**_

Aplicando a fórmula de Atendimento SLA ([Subseção 4.5.2](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.2.-Atendimento-do-SLA)) aos valores observados, contra os limites da tabela da [Subseção 4.4.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.4.1.-Tabela-de-valores):

#F4F5F7wide1800

\-- Envio para a Autorização

Atendimento SLA P50 = 408 / 1.250 = 0,3264 = 33%

Atendimento SLA P99 = 2.020 / 4.500 = 0,4489 = 45% 

Métrica SLA Envio = MAIOR(33%, 45%) = 45%

_**Retorno da Autorização**_

Aplicando a fórmula de Atendimento SLA ([Subseção 4.5.2](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.2.-Atendimento-do-SLA)) aos valores observados, contra os limites da tabela da [Subseção 4.4.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.4.1.-Tabela-de-valores):

#F4F5F7wide1800

\-- Retorno da Autorização

Atendimento SLA P50 = 492 / 1.250 = 0,3936 = 39%

Atendimento SLA P99 = 1.171 / 4.500 = 0,2602 = 26% 

Métrica SLA Retorno = MAIOR(39%, 26%) = 39%

_**Métrica SLA Ponderada**_

Como a Jornada Fido possui as duas referências, devemos aplicar a Métrica SLA ponderada pelo volume de Solicitações Válidas ([Subseção 4.5.4](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.4.-M%C3%A9trica-ponderada)):

#F4F5F7wide1800

\-- Jornada Fido

Métrica SLA = ((45% × 12.333.000) + (39% × 12.108.000)) / (12.333.000 + 12.108.000)

Métrica SLA = (5.549.850 + 4.722.120) / 24.441.000

Métrica SLA ≈ 42%

# 5\. Interpretação dos Resultados

**Estado**

**Condição**

**Enquadrado**

Tempo de Experiência de Autorização da Instituição ≤ 100%

**Não enquadrado, mas próximo**

100% < Tempo de Experiência de Autorização da Instituição ≤ 167%

**Não enquadrado**

Tempo de Experiência de Autorização da Instituição > 167%

# 6\. Interpretação dos Dados do Painel

## 6.1. Controle

wide1800

O painel é **interativo.** Seleções realizadas sobre linhas de tabelas interferem nos filtros aplicados nas visões posteriores. Para retornar a visão sem filtros basta selecionar “Redefinir para original”.

![image-20260925-144341.png](images/image-20260925-144341.png)

**Campos**

**Descrição**

**Data de Referência**

Mês de referência da apuração, truncado no primeiro dia do mês (AAAA-MM-01), considerando a janela de datas resultante da regra do período de apuração ([Seção 4.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2139160595#4.1.-Per%C3%ADodo-de-apura%C3%A7%C3%A3o)).

**Visão**

Perspectiva sob a qual a instituição acompanha seus reportes: Server (Detentora, de onde sai o pagamento) ou Client (Iniciadora, que solicita o pagamento).

**Server**

Instituição selecionada com o papel definido no controle "Visão".

**Contraparte**

Instituição que atua como contraparte da instituição selecionada — ex.: se a Visão selecionada é Server, a contraparte apresentada será uma instituição Client.

**Jornada**

Jornada Fido ou Jornada Hybrid.

**Referência de Jornada**

Envio Biometria ou Retorno Biometria — aplicável só à Jornada Fido; na Jornada Hybrid, a referência é sempre Retorno da Autorização.

## 6.2. Visão geral

visão apresentada considera o que estiver definido no controle “Visão”, tendo **server** como _default_, apresentando o diagnóstico das Instituições Detentoras. Da mesma forma, se o papel selecionado for **client**, todos os cards apresentarão o diagnóstico das Instituições Iniciadoras.

Apresenta a Métrica SLA consolidada da jornada ponderado entre Envio e Retorno pelo volume de Solicitações Válidas, quando aplicável ([Subseção 4.5.4](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.4.-M%C3%A9trica-ponderada)), além do Total de Solicitações, % de Solicitações Válidas e % de solicitações com diferença negativa (b).

![image-20260925-145924.png](images/image-20260925-145924.png)

## 6.3. Acompanhamento geral por métrica

Apresenta a Métrica SLA consolidada da jornada, separado por referência de jornada (Envio e Retorno da autorização), além do Total de Solicitações, % de Solicitações Válidas, P50 e P99. Ao lado, a Tabela de SLAs (seção 4.4) e a Visão Agregada com a Métrica SLA final.

![image-20260925-150233.png](images/image-20260925-150233.png)

## 6.4. Visualização por Server

Tabela consolidada por produto e Server (a depender da visão escolhida — [Subseção 6.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#6.1.-Controle)), exibindo Total de Solicitações, Solicitações Válidas, Não Encontradas (a), Diferenças Negativas (b), P50/P99 mensal, Atendimento SLA P50/P99 e métrica SLA final — esta última sinalizada por cor de acordo com [Capítulo 5](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#5.-Interpreta%C3%A7%C3%A3o-dos-Resultados). Os servers são ordenados de forma decrescente pelo Coeficiente de Impacto ([Subseção 4.5.5](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.5.-Ordena%C3%A7%C3%A3o-das-institui%C3%A7%C3%B5es%3A-Coeficiente-de-impacto)).

![image-20260925-150831.png](images/image-20260925-150831.png)

## 6.5. Acompanhamento por Contraparte

Esta visão abre o detalhamento por contraparte, com os mesmos dados da Visualização por Server ([Seção 6.4](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#6.4.-Visualiza%C3%A7%C3%A3o-por-Server)), permitindo identificar quais contrapartes têm maior impacto na Métrica SLA apurada para a Instituição selecionada. As contrapartes também são ordenadas de forma decrescente pelo Coeficiente de Impacto ([Subseção 4.5.5](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.5.5.-Ordena%C3%A7%C3%A3o-das-institui%C3%A7%C3%B5es%3A-Coeficiente-de-impacto)).

![image-20260925-172009.png](images/image-20260925-172009.png)

## 6.6. Acompanhamento diário

Os gráficos diários auxiliam no diagnóstico de instabilidade em dias específicos, através do percentual de chamadas válidas que ultrapassaram o limite de SLA naquele dia. Cada gráfico traz uma linha de referência pontilhada: 50% para P50, 1% para P99 e um valor próximo de 0%:

wide1800

Esse acompanhamento não contabiliza o atendimento à métrica, já que a consolidação é mensal ([Seção 4.1](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2140962954#4.1.-Per%C3%ADodo-de-apura%C3%A7%C3%A3o)):

![image-20260925-172141.png](images/image-20260925-172141.png)![image-20260925-172159.png](images/image-20260925-172159.png)

## 6.7. Evidências

A aba conta com uma tabela de evidências: amostras individuais de consentimentos com problema na diferença entre o momento de reporte inicial e final, classificadas por tipo de problema — Diferença Negativa (ts2 anterior a ts1) ou Ultrapassou o SLA (tempo de autorização acima do limite da referência).

![image-20260925-172446.png](images/image-20260925-172446.png)
