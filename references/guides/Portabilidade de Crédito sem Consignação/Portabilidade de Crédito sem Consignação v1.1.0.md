# Portabilidade de Crédito sem Consignação v1.1.0

## **Objetivo** 

Este documento estabelece os critérios para participação das instituições financeiras na funcionalidade de **Portabilidade de Crédito Pessoal sem Consignação v1.1.0**, **conforme divulgado no Informa nº 930 e observadas as disposições da Instrução Normativa BCB nº 759/2026**. 

O objetivo destas diretrizes é assegurar que as instituições participantes demonstrem capacidade operacional, aderência técnica e conformidade com os requisitos necessários para atuação no ecossistema de Portabilidade de Crédito no Open Finance Brasil. 

## **Escopo** 

A presente diretriz aplica-se às instituições participantes que ofertem ou possuam carteira ativa de operações classificadas como Crédito Pessoal sem Consignação (CADOC 3040 – Domínio 02, Subdomínio 03), cujos dados são compartilhados por meio do Open Finance. 

**Critérios que se aplicam ao escopo da versão 1.1.0** 

**Validação em FVP Manual** 

As credoras participantes deverão obter sucesso nos testes relacionados à Ferramenta de Validação em Produção (FVP Manual). 

-   Período para instituições credoras obterem sucesso nos módulos: **09/11/2026** a **13/11/2026** 
    
-   Notificações em caso de não cumprimento: **A partir de 16/11/2026**
    

A responsabilidade pela execução e obtenção de sucesso nos testes varia de acordo com a classificação de cada marca participante, conforme definido nos grupos de validação abaixo. As **Credoras Originais** participantes permanecerão divididas em dois grupos, sendo: 

**Grupo 1:** Marcas para as quais o fornecedor possui conta aberta e possui o produto contratado para realização das validações com a instituição. 

-   **FVP Manual:** Sucesso completo esperado nos cenários de curta duração e longa duração previstos para a funcionalidade, **incluindo os novos cenários obrigatórios previstos para a versão v1.1.0**, sob responsabilidade de execução do fornecedor. 
    

**Grupo 2:** Demais marcas para as quais o fornecedor não possui conta aberta ou não possui o produto contratado para realização das validações com a instituição. 

-   **FVP Manual:** Sucesso completo esperado nos cenários de curta duração previstos para a funcionalidade, **incluindo os novos cenários obrigatórios previstos para a versão v1.1.0**, sob responsabilidade de execução da própria instituição. 
    

Os testes abaixo serão disponibilizados na ferramenta Wiki na data do Go Live (03/11/2026):

**FVP Aberta (Curta Duração)**

-   Teste 1: Rejeição de portabilidade com prazo maior que o contrato original;
    
-   Teste 2: Portabilidade de contrato **sem garantia** criada com status RECEIVED;
    
-   Teste 3: Validação da obrigatoriedade do x-fapi-interaction-id;
    
-   Teste 4: Portabilidade de contrato **com garantia** criada com status RECEIVED.
    

**FVP Restrita (Longa Duração)**

-   Teste 1: comprovar que contrato **sem garantia** volta a ficar elegível após cancelamento.
    
-   Teste 2: comprovar que contrato **com garantia** volta a ficar elegível após cancelamento.
    

**Como solicitar**

Com o objetivo de viabilizar a execução dos testes previstos para a versão v.1.1.0, as instituições participantes deverão solicitar diretamente ao fornecedor a abertura de conta e a contratação das operações de Crédito Pessoal sem Consignação, contemplando cenários com e sem garantia.

As solicitações deverão ser encaminhadas para o e-mail [**fabio.cohen@chicagoadvisory.com.br**](mailto:fabio.cohen@chicagoadvisory.com.br), informando obrigatoriamente:

-   **Marca** participante;
    
-   Código da organização (**organisationId**);
    
-   Segmento **Pessoa Física**;
    
-   Escopo de testes: **Portabilidade de Crédito Pessoal sem Consignação v.1.1.0**
    

Reforçamos que as solicitações sejam realizadas **impreterivelmente até 09/10/2026**, a fim de viabilizar o planejamento e a realização dos acionamentos ao fornecedor **até 16/10/2026**.

Esclarecemos que o prazo de **16/10/2026 se refere ao acionamento do fornecedor**, não sendo necessário que os contratos já estejam gerados e disponíveis nessa data. Após esse prazo, **as instituições que não tiverem realizado o acionamento poderão ser notificadas para ciência e adoção das providências necessárias**.

Os contratos (com e sem garantia) deverão estar disponíveis para a execução dos testes no período de **09/11/2026 a 13/11/2026**, de modo a permitir que as instituições credoras obtenham êxito nos módulos aplicáveis da FVP.

As instituições credoras que não viabilizarem a abertura de operações de crédito com e sem garantia, com as características necessárias à realização dos testes, deverão solicitar a alteração de enquadramento para o Grupo 2 por meio de ticket direcionado ao GT de Portabilidade, conforme procedimento descrito na seção _Solicitações de dispensa e alteração de grupo de validação_.

A relação de segmentação de cada marca pode ser acompanhada através do [Painel Integrado - Portabilidade](https://sa-east-1.quicksight.aws.amazon.com/sn/account/openfinance-brasil/dashboards/e47c20c3-aaf2-49ac-a065-9d8db31bc05b/views/52b347e5-5e81-424a-b248-79675e6a1a65). 

**Solicitações de dispensa e alteração de grupo de validação**

1.  **Dispensa concedida pelo Banco Central do Brasil (BCB)**
    

Nos casos em que a instituição possua dispensa expressamente concedida pelo BCB, deverá abrir um ticket direcionado ao GT de Portabilidade, anexando a cópia da interação com o regulador que comprove a concessão da dispensa.

A evidência apresentada deverá estar legível e permitir a identificação do conteúdo, da data, do horário e da ferramenta utilizada na interação. Caso a interação tenha ocorrido por e-mail, deverá ser apresentada evidência que permita confirmar que a mensagem foi enviada a partir de uma caixa de e-mail do BCB.

2.  **Solicitações de alteração para o Grupo 2**
    

As instituições que solicitarem alteração de enquadramento para o Grupo 2 deverão abrir um ticket direcionado ao GT de Portabilidade, detalhando os impedimentos que inviabilizam a realização dos testes por meio do fornecedor.

O ticket será avaliado pelo GT de Portabilidade, que comunicará o parecer após a análise.

**Importante:** a abertura do ticket não garante a realocação da instituição para o Grupo 2. A alteração de enquadramento dependerá da avaliação dos impedimentos apresentados.

**Critérios que não se aplicam ao escopo da versão 1.1.0** 

**4.1 Validação de UX** 

Não será necessária a submissão ou aprovação de jornadas de experiência do usuário (UX) para participação neste escopo. Entretanto, visando à adequada transparência ao cliente, as instituições credoras e proponentes deverão garantir que os usuários sejam devidamente informados, ao longo da jornada de portabilidade e na área de gestão da operação, de que as garantias eventualmente associadas ao contrato de origem não são transferidas no processo de portabilidade de crédito.  

**4.2 Comprovação de Engajamento por Conclusão de Portabilidades**  

Não será exigida nova comprovação de engajamento por meio da realização de portabilidades concluídas. 

**Tratamento das Instituições Entrantes pós Go Live da versão inicial v1.0.0** 

As instituições que passaram a integrar o escopo do produto após o início do piloto da versão v1.0.0 deverão promover sua adequação integral até o marco regulatório de implementação previsto para a versão v1.1.0 (03/11/2026). 

Conforme orientação regulatória, o fato de a instituição não ter participado das etapas iniciais do piloto não a exime do atendimento aos requisitos estabelecidos para participação na funcionalidade. Dessa forma, deverá cumprir com todos os critérios previstos nas diretrizes originalmente definidas para o produto, incluindo a disponibilização da API no Diretório de Participantes, a conclusão da certificação técnica, a aprovação nos testes de FVP conforme sua classificação, atingir a taxa de pareamento igual ou superior a 95%, a validação de UX, tickets bilaterais e o atingimento do volume mínimo estabelecido para engajamento. 

Adicionalmente, essas instituições deverão obter sucesso em todos os cenários de testes de FVP Manual aplicáveis à versão v1.1.0 e ao respectivo grupo de validação. 

Ressalta-se que: 

-   As instituições ingressantes deverão cumprir integralmente os critérios estabelecidos para participação na funcionalidade, independentemente da data de ingresso no piloto. Assim, além dos requisitos originalmente definidos para o produto, será obrigatória a aprovação em todos os testes de FVP Manual aplicáveis à versão v1.1.0; 
    

-   Todas as instituições enquadradas no escopo definido pela Instrução Normativa BCB nº 759/2026 deverão estar adequadas até o marco regulatório de **03/11/2026**, observando, quando aplicável, os procedimentos de plano de adequação junto ao Banco Central do Brasil. A adequação tempestiva é fundamental para garantir a interoperabilidade do ecossistema, a isonomia entre participantes e a plena oferta da funcionalidade aos clientes elegíveis no âmbito do Open Finance Brasil. 
    

**Documentação de referência** 

-   [Informe #939 – Cronograma de implementação](https://us5.campaign-archive.com/?u=49f5ff8910ce85bdb1d9a7864&id=55d74d07fa) 
    

-   [Instrução Normativa BCB n° 759 de 9/7/2026](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Instru%C3%A7%C3%A3o%20Normativa%20BCB&numero=759) 
    

-   [Instrução Normativa BCB nº 770 de 22/08/2026](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Instru%C3%A7%C3%A3o%20Normativa%20BCB&numero=770) 
    

-   Documentação do Produto 
    

-   Swagger - Crédito Pessoal sem Consignação - v1.1.0 
    

-   Swagger - API Empréstimos - v2.7.0 
    
-   Página de diretrizes originais
    
-   [Painel Integrado de Portabilidade de Crédito](https://sa-east-1.quicksight.aws.amazon.com/sn/account/openfinance-brasil/dashboards/e47c20c3-aaf2-49ac-a065-9d8db31bc05b/views/52b347e5-5e81-424a-b248-79675e6a1a65)
