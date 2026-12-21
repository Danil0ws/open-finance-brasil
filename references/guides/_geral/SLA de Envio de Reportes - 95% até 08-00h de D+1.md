# SLA de Envio de Reportes - 95% até 08:00h de D+1

v 1.0.5

## **Objetivo**   

Apontar os casos em que o envio dos reportes pelas organizações não ocorreu dentro do SLA de no mínimo 95% em D+1 até às 08:00 (horário de Brasília, equivalente a 11:00 UTC).

Para melhor visualização dos dados, é possível consultar os detalhes no Dashboard de Monitoramento Operacional - Aba Reporte de Informações.

## **Escopo**   

São analisados envios dos reportes de Dados Cadastrais e Transacionais (Fases 2 e 4b), Dados de Pagamentos (Fase 3) e Estoque de Consentimentos.

## **Terminologia**   

Os termos abaixo estão no contexto da Plataforma de Coleta de Métricas, que por sua vez está no contexto do Open Finance Brasil.  

**Client e Server**  

Em uma interação, a parte que solicita os dados é chamada de _client_, ao passo que a parte que devolve os dados é _server_. Portanto, supondo que A faça uma consulta em B pelos dados de uma conta, esses dados serão transmitidos por quem recebeu a solicitação, e recebidos por quem a fez. Neste caso, A é o _client_ e B é o _server_.  

**Faltante**

Quando uma organização envia um reporte contra uma outra organização, caso esta última não envie sua contraparte ela será considerada _faltante_ no processo de pareamento.

## **Forma de avaliação do percentual de SLA**

Diariamente são apurados os reportes que não cumpriram o SLA de envio da seguinte forma:

1.  Contam-se todos os reportes enviados pela organização que foram recebidos pela PCM até D+1 às 08:00 (horário de Brasília, equivalente a 11:00 UTC) por endpoint e método
    
2.  Contam-se todos os reportes enviados contra a organização e que não foram pareados (faltantes) por endpoint e método; este número representa o total de reportes não enviados
    
3.  Calcula-se o total de reportes esperados: não enviados + recebidos até D+1 às 08:00 (horário de Brasília, equivalente a 11:00 UTC)
    
4.  O quociente entre os faltantes pelos esperados representa o percentual de não cumprimento, e o SLA do dia para a organização é calculado por **\[1-(faltantes/esperados)\]\*100**
    

Em um exemplo prático:

-   Apuração em 03/08/2025 para o Banco X
    
-   Quantidade de reportes de 01/08/2025 enviados pelo Banco X até 02/08/2025 às 08:00 (horário de Brasília, equivalente a 11:00 UTC) para o endpoint /payments, método POST = 18
    
-   Quantidade de reportes de 01/08/2025 enviados contra o Banco X, endpoint /payments, método POST e que não foram pareados (Banco X faltante) = 2
    
-   Quantidade de reportes esperados em 01/08/2025= = 18 + 2 = 20
    
-   SLA do Banco X de 01/08/2025 para o endpoint /payments e método POST = \[1 - (2/20)\] \* 100 = 90%
    
-   Neste exemplo, o Banco X receberá um ticket de não cumprimento do SLA
    

## **Pontos importantes**

-   Todos os prazos de SLA usam o horário de Brasília (UTC-3). 08:00 em Brasília equivale a 11:00 UTC.
    
-   O envio do ticket ocorre se qualquer os endpoints reportados pela organização e contra a organização estiver abaixo de 95%, independente do total de envios realizados pela organização no dia.
    
-   Neste caso, se uma organização enviar reportes de 10 endpoints diferentes mas 1 deles estiver com SLA abaixo de 95%, o ticket será enviado independente do percentual dos outros endpoints.
    

## **Arquivo de evidências**

Todo ticket aberto possui anexado um arquivo de evidências, onde são listados até 5 fapiInteractionId para cada caso encontrado por dia, para facilitar a investigação das causas pelas organizações.

 **Campos do arquivo de evidências (Dados Cadastrais, Transacionais e Pagamentos)**

-   org\_faltante: id da organização notificada, que não enviou o reporte esperado
    
-   nome\_faltante: nome da organização notificada
    
-   parent\_orgid: id da organização-mãe (conglomerado) da organização notificada, quando existir
    
-   data\_referencia: data da transação dos reportes avaliados (formato AAAA-MM-DD, fuso de Brasília)
    
-   endpoint: endpoint que não cumpriu o SLA
    
-   httpmethod: método HTTP do endpoint que não cumpriu o SLA
    
-   clientorgid: id da organização identificada como client nos reportes encontrados contra a organização notificada
    
-   serverorgid: id da organização identificada como server nos reportes encontrados contra a organização notificada
    
-   perc\_sla: percentual de SLA calculado para o endpoint e método na data de referência
    
-   evidencias\_de\_xfapi: até 5 fapiInteractionId (xfapi) de exemplo dos reportes que não cumpriram o SLA, separados por `|`
    

**Estoque de Consentimentos**

Nome do arquivo: `[estoque-de-consentimentos]-sla-envio - <organização> - <dd-mm-aaaa>.csv`

-   id\_org: id da organização notificada
    
-   organisationname: nome da organização notificada
    
-   parent\_orgid: id da organização-mãe (conglomerado)
    
-   dt\_consent: data de criação do consentimento
    
-   data\_recebido: data em que o reporte do consentimento foi recebido pela PCM
    

**Estoque de Consentimentos - organizações que nunca reportaram**

Nome do arquivo: `[estoque-de-consentimentos]-nunca-reportam - <organização> - <dd-mm-aaaa>.csv`

-   orgid: id da organização que nunca reportou o estoque de consentimentos
    
-   name: nome da organização
