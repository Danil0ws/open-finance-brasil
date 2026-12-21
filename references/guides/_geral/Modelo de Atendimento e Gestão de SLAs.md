# Modelo de Atendimento e Gestão de SLAs

none

# **1\. Categorias e classificação dos chamados**

Todo chamado registrado no Service Desk recebe uma classificação que identifica a natureza da solicitação e determina as regras aplicáveis ao seu atendimento.

Essa classificação é organizada em uma estrutura hierárquica de três níveis: categoria, subcategoria e terceiro nível. A combinação desses níveis permite identificar com maior precisão o tipo de demanda e direcioná-la corretamente.

Além de organizar os chamados, a classificação define parâmetros importantes para o atendimento, como:

-   Fila responsável: equipe que receberá o chamado para análise e tratativa.
    
-   SLA: prazo aplicável ao atendimento, conforme o tipo de solicitação.
    
-   Formulário de abertura: campos e informações necessários para registrar a demanda.
    

## **1.1. Principais categorias**

As categorias representam os principais tipos de necessidade que podem ser registrados no Service Desk. Cada uma reúne solicitações com características semelhantes e possui finalidades específicas.

**Categoria**

**Finalidade**

Solicitação de Informações

Registro de dúvidas sobre Diretório, APIs e Service Desk, incluindo solicitações de Visão de Supervisor e esclarecimentos sobre processos, como Monitoramento de Desconformidade.

Solicitação de Melhorias

Registro de sugestões de aprimoramento relacionadas ao Diretório, às APIs e ao Service Desk.

Incidentes

Registro de problemas relacionados a lentidão, degradação, erros ou indisponibilidade de serviços.

Solicitação de Acesso

Solicitação de cadastro ou exclusão de usuários e empresas nas plataformas do Ecossistema Open Finance.

Emissão de Certificado Funcional

Solicitação de emissão de certificado após a execução bem-sucedida dos testes e o preenchimento da documentação necessária.

Registros de Indisponibilidade Programada e Não Programada

Registro de indisponibilidades de APIs das instituições participantes, conforme a natureza da ocorrência.

Notificações

Comunicados abertos pela Estrutura para fins informativos. Esses chamados são encerrados automaticamente após 5 dias úteis.

Processo de Onboarding

Registro de solicitações relacionadas às etapas de entrada de novas instituições participantes no ecossistema.

Monitoramento e Gestão de Consequências

Chamados abertos pela Estrutura para tratamento de apontamentos de não conformidade identificados nos processos de monitoramento, conforme a Instrução Normativa BCB nº 706.

FAQ

Consulta aos artigos de ajuda e orientações disponibilizados no Service Desk.

## **1.2. Como funciona a classificação**

No Portal do Usuário Final, o requisitante acessa os formulários de abertura por meio dos cards disponíveis no Catálogo de Serviços. Cada card representa um tipo de necessidade e direciona o usuário ao formulário correspondente.

![image-20261118-175138.png](images/image-20261118-175138.png)

Após selecionar o card e preencher as informações solicitadas, o sistema atribui automaticamente os três níveis de classificação ao chamado, conforme a configuração previamente definida para aquele formulário.

Assim, o requisitante não precisa selecionar manualmente a categoria, a subcategoria ou o terceiro nível. A classificação é realizada automaticamente pelo sistema, de acordo com a opção escolhida no Catálogo de Serviços.

A relação completa das categorias, subcategorias, classificações de terceiro nível e respectivos SLAs está disponível na Listagem de Categorias e SLAs.

## **1.3. Prazos de atendimento (SLA)**

O SLA (Service Level Agreement ou Acordo de Nível de Serviço) estabelece o prazo esperado para o atendimento de cada chamado, considerando sua classificação e as regras aplicáveis ao processo.

No Service Desk do Open Finance Brasil, os prazos são contabilizados em dias úteis e variam conforme a categoria e a subcategoria selecionadas pelo sistema. Atualmente, podem variar de 1 dia útil, para registros de indisponibilidade, a 65 dias úteis, para o diagnóstico de taxa de conversão no processo de Monitoramento de Desconformidade.

Algumas categorias não possuem SLA definido, como Notificações e determinadas solicitações do Processo de Onboarding.

**Como funciona a contagem do SLA**

-   **Início da contagem: p**ara a maioria das categorias, o SLA começa a ser contabilizado na data de abertura do chamado. A exceção é o processo de Monitoramento de Desconformidade, cujo prazo tem início a partir da reclassificação do chamado.
    
-   **Atualização do prazo:** o sistema atualiza automaticamente a contagem do SLA por meio de uma rotina executada à meia-noite, considerando os dias úteis e o status em que o chamado se encontra.
    
-   **Pausa do SLA:** quando o chamado permanece em um dos status configurados para pausa, a contagem do prazo é interrompida durante o período correspondente, conforme as regras da ferramenta. Os status que pausam o SLA estão identificados na Listagem de Status.
    
-   **Ajustes excepcionais:** em situações previstas na Instrução Normativa BCB nº 588, o prazo pode receber acréscimos manuais, como nos casos de pleitos concedidos pelo Banco Central, prazos estabelecidos em Planos de Adequação ou correções de inconsistências sistêmicas que tenham impactado a contabilização. Esses ajustes são realizados exclusivamente pela equipe de Governança Operacional e Monitoramento Regulatório da Associação Open Finance Brasil.
    

## **1.3. SLA Dinâmicos**

Desde 11/02/2025, o Service Desk aplica as metas de atendimento da IN BCB nº 588. Os incidentes que não causam indisponibilidade dos serviços são classificados em três tipos, cada um com seu prazo:

Tipo de incidente

Prazo de atendimento

I — Degradação da qualidade do serviço

Até 2 dias úteis

II — Erro de desconformidade

Até 10 dias úteis

III — Demais erros

Até 30 dias úteis

**Classificação inicial e reclassificação.** Chamados classificados como Erro ou Erro na Jornada ou Dados são registrados como **Erro de desconformidade**, com SLA inicial de 10 dias úteis. Durante a análise, a equipe de atendimento pode pedir a reclassificação para **Demais erros**, quando essa for a classificação mais adequada. O processo está descrito em _06\. Reclassificação e Alteração do prazo de SLA_, na Área do Desenvolvedor do Open Finance Brasil. O efeito da reclassificação sobre a contagem do prazo está no item 4.3.

# 2\. Fluxo de atendimento e níveis de suporte

Após a abertura e a classificação do chamado, inicia-se o fluxo de atendimento, que pode envolver diferentes equipes e níveis de suporte, conforme a natureza e a complexidade da demanda.

O Service Desk possui até três níveis de atendimento: **N1, N2 e N3**. Cada nível possui atribuições específicas e atua conforme a necessidade identificada durante a tratativa. Nem todos os chamados percorrem os três níveis, pois o encaminhamento depende do tipo de solicitação e das ações necessárias para sua resolução.

O diagrama abaixo apresenta o fluxo geral dos chamados, incluindo as etapas de atendimento, os possíveis encaminhamentos entre as equipes e as interações com o requisitante.

**Fluxograma de atendimento e reabertura de chamados**

![Fluxograma de atendimento e reabertura de chamados-20261015-210535.png](images/Fluxograma%20de%20atendimento%20e%20reabertura%20de%20chamados-20261015-210535.png)

## 2.1. Níveis de suporte

Os níveis de suporte são organizados conforme as responsabilidades de cada equipe:

-   **N1 — Triagem e atendimento inicial:** realiza a primeira análise dos chamados sujeitos à triagem, verifica a adequação da classificação e a completude das informações e executa as tratativas operacionais sob sua responsabilidade. Quando necessário, encaminha o chamado ao N2.
    
-   **N2 — Análise e solução técnica:** recebe os chamados encaminhados pelo N1 ou direcionados diretamente à sua fila. Realiza a análise e conduz a tratativa técnica, podendo solucionar a demanda ou identificar a necessidade de atuação especializada.
    
-   **N3 — Atuação especializada:** atua exclusivamente nos chamados relacionados aos processos atendidos pela Estrutura do Open Finance Brasil que exigem análise ou intervenção especializada. Acompanha as demandas conforme as etapas de análise, atendimento e implementação da solução.
    

## 2.2. Encaminhamento e encerramento

Durante o atendimento, o chamado pode ser encaminhado entre os níveis de suporte, conforme a necessidade de atuação identificada pela equipe responsável. Quando a tratativa é concluída, a equipe registra a solução e encaminha o chamado para encerramento, conforme o fluxo aplicável.

Caso sejam necessárias informações complementares ou validação da solução, o chamado poderá permanecer em um status que aguarda a manifestação do requisitante.

O requisitante também pode interagir com o chamado por meio da inclusão de notas e anexos e, conforme as permissões disponíveis, realizar seu encerramento ou reabertura.

**Importante:** o requisitante pode reabrir um chamado encerrado em até 3 dias úteis após o encerramento. Após esse prazo, o chamado é arquivado e, caso seja necessário dar continuidade ao atendimento, deverá ser aberto um novo ticket.

# 3\. Modalidades de atendimento

As modalidades de atendimento identificam a origem e o destino dos chamados, permitindo compreender quem está solicitando o atendimento e a quem a demanda é direcionada.

Para entender essa organização, é importante conhecer os perfis envolvidos no Service Desk:

-   **Estrutura:** corresponde à Associação Open Finance Brasil, responsável pela gestão e condução dos processos operacionais do ecossistema.
    
-   **Bilateral:** corresponde às instituições participantes do Open Finance, que utilizam o Service Desk para tratar demandas relacionadas ao ecossistema, inclusive solicitações direcionadas à Associação ou a outras instituições.
    
-   **Cidadão:** corresponde às pessoas físicas externas ao ecossistema, que utilizam o Service Desk para esclarecer dúvidas relacionadas ao Open Finance Brasil.
    

## 3.1. Tipos de modalidade

Os chamados são organizados conforme as seguintes combinações de origem e destino:

Modalidade

Característica

**Estrutura > Bilateral**

Chamados abertos pela Associação e direcionados às instituições participantes, incluindo notificações e demandas relacionadas aos processos operacionais do ecossistema.

**Bilateral > Estrutura**

Chamados abertos pelas instituições participantes e direcionados à Associação para esclarecimento de dúvidas, solicitações ou contestações relacionadas aos processos operacionais, produtos e especificações do Open Finance.

**Bilateral > Bilateral**

Chamados que envolvem tratativas entre instituições participantes, caracterizando demandas bilaterais.

**Estrutura > Estrutura**

Chamados relacionados a demandas internas da Associação, incluindo solicitações direcionadas aos fornecedores e registros de falhas operacionais.

**Cidadão > Estrutura**

Chamados abertos por pessoas físicas externas ao ecossistema para esclarecimento de dúvidas relacionadas ao Open Finance Brasil.

A modalidade de atendimento complementa a classificação apresentada no capítulo 5, pois identifica o fluxo de relacionamento entre os envolvidos na solicitação. Essa definição também influencia o direcionamento do chamado e a aplicação das regras de triagem, conforme apresentado no próximo capítulo.

# 4\. Triagem de Chamados

A triagem é a etapa inicial de validação realizada pelo Nível 1 (N1) nos fluxos configurados para essa finalidade.

Atualmente, **58% das categorias do Service Desk estão sujeitas à triagem N1**. Nesses casos, os chamados são direcionados inicialmente à fila de atendimento do N1, que verifica as informações registradas antes de encaminhá-los à equipe responsável pela tratativa.

A triagem não se aplica a todas as modalidades de atendimento. Os chamados **Bilateral > Bilateral**, que correspondem às demandas entre instituições participantes, são direcionados automaticamente à fila da instituição destinatária, sem passar pelo N1.

O mesmo ocorre com os chamados **Estrutura > Bilateral**, abertos pela Associação Open Finance Brasil e direcionados às instituições participantes, cujo encaminhamento também é realizado diretamente à fila responsável.

Nos demais fluxos abrangidos pelas categorias configuradas para triagem, o N1 realiza a validação inicial considerando os seguintes aspectos:

-   **Adequação da categoria:** verifica se a classificação atribuída ao chamado corresponde à natureza da solicitação e às informações preenchidas no formulário.
    
-   **Completude das informações:** verifica se o chamado contém os dados e elementos necessários para o correto entendimento e tratamento da demanda.
    
-   **Necessidade de atuação do N1:** identifica se há ações operacionais sob responsabilidade da equipe, como cadastros, reexecução de fluxos ou ajustes operacionais.
    

## 4.1. Encaminhamento após a triagem

Após a validação, o chamado poderá seguir dois caminhos:

-   **Encaminhamento à equipe responsável:** quando as informações estiverem adequadas e a demanda exigir atuação de outra equipe, o N1 direciona o chamado à fila correspondente para continuidade do atendimento.
    
-   **Retorno ao requisitante:** quando forem identificadas informações insuficientes ou inconsistências que impeçam o prosseguimento da análise, o chamado poderá ser direcionado ao requisitante para complementação.
    

# 5\. Filas de atendimento

As filas de atendimento organizam os chamados no Service Desk e determinam quais equipes são responsáveis por sua análise e tratativa.

Cada fila está associada a um grupo de usuários com atribuições específicas, de acordo com a natureza das demandas sob sua responsabilidade. O direcionamento considera a classificação do chamado, a modalidade de atendimento e as regras de encaminhamento configuradas na ferramenta.

Dessa forma, dependendo do fluxo aplicável, o chamado pode ser direcionado diretamente à equipe responsável ou passar inicialmente pela triagem N1, antes de chegar à fila de atendimento.

A correta distribuição dos chamados entre as filas contribui para:

-   Direcionar as demandas às equipes responsáveis por sua tratativa.
    
-   Organizar a distribuição e o acompanhamento dos chamados.
    
-   Assegurar a rastreabilidade das movimentações e ações realizadas.
    
-   Apoiar o cumprimento dos prazos de atendimento estabelecidos.
    

### 5.1. Relação de filas e responsabilidades

A tabela a seguir apresenta as filas disponíveis no Service Desk, as respectivas equipes responsáveis e suas atribuições no fluxo de atendimento.

**Responsável**

**Nome da equipe de atendimento**

**Descrição**

AOF

N1 Service Desk

Equipe nível 1 responsável pela triagem de categorias selecionadas, gestão de acessos ao Service Desk e suporte da ferramenta

AOF

N1 FVP

Equipe nível 1 responsável pelos tickets do fluxo da FVP

Participantes

N2\_INSTITUIÇÃO

Equipes das instituições participantes do Open Finance Brasil

AOF

N2\_AC FVP

Equipe de aceleração da Ferramenta de Validação em Produção

AOF

N3\_FO Chicago FVP

Fornecedor responsável pelos testes da Ferramenta de Validação em Produção

AOF

N3\_FO Teros FVP

Fornecedor responsável pelos testes da Ferramenta de Validação em Produção

AOF

N2\_GT UX

Grupo de Trabalho de UX

AOF

N2\_Monitoramento UX

Monitoramento de UX

AOF

N2\_AC PCM

Equipe de aceleração da Plataforma de Coleta de Métricas

AOF

N2\_Motor de Qualidade de Dados

Equipe responsável pelo Motor de Qualidade de Dados (MQD)

AOF

N2\_AC Certificação

Equipe de aceleração de certificações

AOF

N2\_AC Diretorio

Equipe de aceleração do diretório de participantes

AOF

N2\_AC Motor

Equipe de aceleração do motor de conformidade

AOF

N2\_Cadastro

Equipe responsável pelo Cadastro no Open Finance Brasil (Compliance)

AOF

N2\_Conformance Suite Group

Fornecedor responsável pelo Diretório, motor de conformidade e FVP

AOF

N2\_GP Dados Abertos

Grupo de produtos de dados abertos

AOF

N2\_GP Dados do cliente

Grupo de produtos de dados do cliente

AOF

N2\_GP Portabilidade

Grupo de produtos de portabilidade

AOF

N2\_GP Serviços

Grupo de produtos de serviços

AOF

N2\_Onboarding Iniciadoras

Equipe responsável pelo onboarding das instituições participantes

AOF

N2\_GS Incidentes

Equipe de segurança responsável pelos incidentes

AOF

N2\_Observabilidade

Equipe responsável pela Plataforma de coleta de métricas

AOF

N2\_Squad Jornada sem Redirecionamento

Equipe responsável pelo produto JSR

AOF

N2\_Squad Sandbox

Equipe responsável pelos processos de conformidade

AOF

N3\_FO Raidiam Certificação

Fornecedor responsável pelos pedidos de certificação funcional

AOF

N3\_GT Especificações Dados cliente

Grupo de trabalho de dados do cliente

AOF

N3\_GT Especificações Serviços

Grupo de trabalho de serviços

AOF

N2\_GP DIG UX

Grupo de produtos digitais de UX

AOF

N2\_SP UX

Grupo de sucesos do participante de UX

AOF

N2\_GS Acessos

Equipe de segurança responsável pelos acessos

AOF

N2\_Inst Pendentes

Instituições que ainda não possuem equipe N2

AOF

N2\_Aprovação de Acessos

Equipe responsável por solicitações de acesso que demandam aprovações

AOF

N2\_GS Atendimentos

Equipe responsável pela governança operacional do Service Desk

AOF

N2\_Monitoramento Desconformidade

Equipe responsável pelo monitoramento regulatório

AOF

N2\_FO Chicago Jornada UX

Fornecedor responsável pelos testes de UX

AOF

N2\_GT Infraestrutura

Grupo de trabalho Infraestrutura

AOF

N2\_GT Segurança

Grupo de trabalho de segurança

AOF

N2\_Telemetria

Equipe responsável por telemetria e dados analíticos

AOF

N2\_Indicadores

Equipe responsável pelo painel de indicadores

AOF

N2\_Governança GT

Equipe responsável pela governança dos Grupos de trabalhos

AOF

N2\_Monitoramento Técnico

Equipe responsável pela análise técnica do monitoramento regulatório

# 6\. Mecanismo de Cálculo do SLA

O prazo de cada chamado é a soma do prazo da categoria com as extensões acumuladas ao longo da vida do chamado. O mecanismo foi customizado para o ecossistema Open Finance e considera seis fatores: a categoria, a reclassificação, a inclusão de dias úteis, a inclusão de dias corridos, as pausas e a reabertura.

O cálculo é o mesmo para todos os chamados, com uma exceção: o fluxo de **Desconformidade** trata a reclassificação de forma diferente do fluxo **Geral** (item 4.3).

As regras valem para todas as equipes que atendem os chamados e para quem acompanha os indicadores de prazo. Só a Governança Operacional do Service Desk e o Monitoramento de Desconformidade podem incluir dias no prazo.

## 6.1 Visão geral do cálculo

O sistema parte do prazo da categoria e passa por cinco verificações, sempre na mesma ordem. Cada resposta "sim" ajusta o prazo antes da verificação seguinte.

## 6.2 Prazo e data de início

O prazo nasce da classificação do chamado, e a contagem começa no dia seguinte ao da abertura.

1.  O requisitante escolhe o card, preenche o formulário e envia.
    
2.  O chamado é criado no Service Desk com a categoria, a subcategoria e o terceiro nível do card.
    
3.  O sistema aplica as regras de prazo do SysAid para essa classificação e obtém o prazo em horas.
    
4.  Converte o prazo em **dias inteiros**, descartando a sobra: 36 horas viram 1 dia e 12 horas viram 0 dia.
    
5.  Fixa o início do SLA em **23:59:59 do dia da abertura**. O dia da abertura não conta, e a contagem começa no dia seguinte.
    

Um chamado aberto às 08h e outro aberto às 22h do mesmo dia têm, portanto, o mesmo vencimento.

O prazo da categoria é sempre configurado em dias úteis. Se a categoria não tem SLA, como Notificações, ou se o prazo fica em 0 dia, o chamado fica **sem vencimento**.

## 6.3 Reclassificação de categoria

Quando a classificação do chamado muda, o prazo passa a ser sempre o da nova categoria. O que acontece com a contagem já feita depende do fluxo.

Item

Fluxo Geral

Fluxo de Desconformidade

Prazo de SLA

Atualizado para o da nova categoria

Atualizado para o da nova categoria

Data de início do SLA

Mantida (23:59:59 da abertura)

Reiniciada (23:59:59 da data da reclassificação)

Dias de pausa acumulados

Mantidos

Zerados

Dias úteis incluídos

Mantidos

Zerados

Dias corridos incluídos

Mantidos

Zerados

Dias encerrados (reaberturas)

Mantidos

Mantidos

Progresso do prazo

Conta desde a abertura

Conta desde a reclassificação

**Fluxo Geral.** A cada gravação, o sistema recalcula o prazo com a categoria atual. A reclassificação só troca o prazo da categoria: o chamado ganha ou perde a diferença entre os dois prazos, e o tempo decorrido desde a abertura continua contando contra o novo prazo.

**Fluxo de Desconformidade.** Vale para chamados da subcategoria **Desconformidades** quando o terceiro nível muda. O sistema:

1.  grava a data da reclassificação;
    
2.  zera os dias incluídos e a pausa acumulada;
    
3.  registra a reclassificação no histórico de SLA;
    
4.  move o início do SLA para 23:59:59 da data da reclassificação;
    
5.  aplica o prazo da nova categoria.
    

Sem mudança de categoria, o cálculo segue direto para a verificação de dias incluídos.

**Diagnóstico de taxa de conversão (IN BCB nº 706)**

Quando o terceiro nível é _Diagnóstico de taxa de conversão_, o prazo segue a IN 706 em vez da regra da categoria e conta a partir da reclassificação:

Abertura do chamado

Prazo

Unidade

Como o sistema registra

Antes de 29/01/2026

90 dias

Corridos

Como inclusão no campo customizado “BcS”

A partir de 29/01/2026

65 dias

Úteis

Como inclusão no campo customizado “BCa”

## 6.4 Inclusão de dias úteis e dias corridos

O prazo pode ser estendido com a inclusão manual de dias. O tipo de dia incluído define a unidade de contagem de todo o SLA.

**Quem inclui e quando**

Equipe

Quando inclui dias

Governança Operacional do Service Desk

Quando a instituição informa que obteve autorização do Banco Central

Governança Operacional do Service Desk

Quando houve falha operacional na triagem ou no direcionamento do chamado

Monitoramento de Desconformidade

Quando o plano de adequação é aprovado

**Campos de inclusão**

Os dias são informados em três campos customizados, gravados juntos no formato **N1;BcA;BcS** (por exemplo, "2;3;0"):

Campo

Posição

Tipo de dia

Efeito no SLA

SLA N1

1ª

Dias úteis

Soma os dias informados; o prazo continua em dias úteis

SLA Banco Central Análise

2ª (BcA)

Dias úteis

Soma os dias informados; o prazo continua em dias úteis

SLA Banco Central Solução

3ª (BcS)

Dias corridos

Converte todo o SLA para dias corridos e soma os dias informados

![image-20261110-213633.png](images/image-20261110-213633.png)

Exemplos: informar 1 no SLA N1 soma +1 dia útil; informar 3 no SLA Banco Central Análise soma +3 dias úteis; informar 3 no SLA Banco Central Solução converte o SLA para dias corridos e soma +3 dias corridos.

**Plano de adequação.** O Monitoramento de Desconformidade usa principalmente N1 e BcA, que somam dias úteis. O BcS só é usado quando o prazo definido no plano ou pelo Banco Central cai em fim de semana ou feriado.

**Formato do campo.** O campo precisa ter exatamente 3 posições separadas por ponto e vírgula. Fora desse formato, o sistema zera as três posições sem emitir aviso.

**Conversão para dias corridos**

Basta uma inclusão em BcS para que **todo o SLA** passe a ser contado em dias corridos: o prazo da categoria, os dias úteis já incluídos, as pausas e os dias encerrados. O prazo é recalculado assim:

wide1800true

A conversão pode **antecipar o vencimento**, porque fins de semana e feriados do período passam a contar como dias normais. Esse é o comportamento desejado. O exemplo do item 5.6 mostra um prazo de 13 dias úteis que, com 1 dia corrido a mais, vence 6 dias antes.

## 6.5 Pausas de SLA

Quando o chamado está em um status com pausa, o tempo pausado é devolvido ao prazo. Em qualquer outro status, o SLA segue contando normalmente.

**Status com pausa**

ID

Status

Observação

5

AGUARDANDO REQUISITANTE

15

AGUARDANDO IMPLEMENTAÇÃO N2

Pausa **somente** na categoria Solicitação de Melhorias

16

AGUARDANDO REQUISITANTE - ESSENCIAL

17

AGUARDANDO REQUISITANTE - VALIDAÇÃO DA IMPLEMENTAÇÃO

22

ENCAMINHADO PARA OPERAÇÃO DE MONITORAMENTO

Gera prazo interno de 3 dias úteis

24

CORREÇÃO IMPLEMENTADA

25

AGUARDANDO VALIDAÇÃO DA NÃO CONFORMIDADE

Gera prazo interno de 5 dias úteis

26

AGUARDANDO REEXECUÇÃO/CONTESTAÇÃO

27

AGUARDANDO VALIDAÇÃO DA ESTRUTURA

28

ENCAMINHADO PARA N3 OPERAÇÃO DE MONITORAMENTO

29

ENCAMINHADO PARA N3 ANÁLISE TÉCNICA

32

AGUARDANDO DADOS N3

33

EM CONTESTAÇÃO

34

EM VALIDAÇÃO DE EVIDÊNCIA

**Status sem pausa**

-   **Classe Ativo** (o SLA conta normalmente): 1 NOVO, 2 EM ANÁLISE N1, 3 EM ATENDIMENTO N1, 6 ENCAMINHADO N2 ATENDIMENTO, 7 EM ANÁLISE N2, 8 EM ATENDIMENTO N2, 9 ENCAMINHADO N1 ANÁLISE, 10 ENCAMINHADO N1 ENCERRAMENTO, 12 ATUALIZADO PELO REQUISITANTE, 13 REABERTO PELO REQUISITANTE, 18 ENCAMINHADO N3 ATENDIMENTO, 19 EM ANÁLISE N3, 20 EM ATENDIMENTO N3, 21 AGUARDANDO IMPLEMENTAÇÃO N3, 23 IMPLEMENTADA SOLUÇÃO PARCIAL, 31 APROVAÇÃO CONCLUÍDA.
    
-   **Classe fechada** (o chamado não está ativo e não é processado pela rotina diária): 4 ATENDIMENTO ENCERRADO, 11 ENCERRADO PELO REQUISITANTE, 14 CANCELADO EMAIL RULES, 30 CANCELADO, 35 MIGRADO PARA PLANO DE ADEQUAÇÃO.
    

**Como a pausa é medida**

O cronômetro **System SLA Timer** mede a pausa em horas, pelo relógio do servidor, inclusive em fins de semana e feriados. A rotina da meia-noite converte esse tempo em dias, na razão de **24 horas para 1 dia**, sempre na unidade do SLA do chamado:

Unidade do SLA

Como a pausa entra no prazo

Dias úteis

+1 dia útil por dia útil em pausa; fins de semana e feriados não contam

Dias corridos

+1 dia corrido por dia em pausa, inclusive fins de semana e feriados

O timer e o prazo são, portanto, coisas diferentes: uma pausa de sexta 18h a segunda 9h soma cerca de 63 horas no timer, mas, num SLA em dias úteis, só estende o prazo pelos dias úteis encerrados. O passo a passo está nos itens 5.2 e 5.3.

**Prazos internos**

Nos status 22 e 25, o SLA principal fica pausado e um prazo interno passa a medir a equipe que recebeu o chamado:

Status

Prazo interno

Equipe medida

22 · ENCAMINHADO PARA OPERAÇÃO DE MONITORAMENTO

72 horas (3 dias úteis)

Operação de Monitoramento

25 · AGUARDANDO VALIDAÇÃO DA NÃO CONFORMIDADE

120 horas (5 dias úteis)

Jornada UX

Os prazos internos contam a partir de 23:59:59 do dia da mudança de status.

## 6.6 Encerramento e reabertura

Se um chamado encerrado é reaberto, o período em que ficou fechado não conta contra o SLA.

1.  O sistema identifica a reabertura: o status anterior era 4 (ATENDIMENTO ENCERRADO), 11 (ENCERRADO PELO REQUISITANTE), 14 (CANCELADO EMAIL RULES), 30 (CANCELADO) ou 35 (MIGRADO PARA PLANO DE ADEQUAÇÃO), e o status atual é outro.
    
2.  Percorre o histórico do chamado e soma todos os períodos em que ele esteve em status de classe fechada.
    
3.  Adiciona esses dias ao prazo, na mesma unidade do SLA: dias úteis ou dias corridos.
    

Essa é a última verificação do cálculo. Depois dela, o sistema chega ao SLA final.

**Atenção:** hoje o código soma esses dias sempre em dias úteis e não considera a reabertura a partir do status 30 (CANCELADO). Ver item 5.7.

## 6.7 Fórmula do SLA final

O SLA final é a data de início somada ao prazo da categoria e a todas as extensões acumuladas na vida do chamado:

wide1800true

-   **Data de início:** 23:59:59 do dia da abertura; no fluxo de Desconformidade, 23:59:59 do dia da última reclassificação.
    
-   **Prazo da categoria:** o da categoria atual do chamado, conforme a IN BCB nº 588, em dias inteiros.
    
-   **Dias incluídos:** N1, BcA e BcS (item 4.4).
    
-   **Tempo em pausa:** dias acumulados no cronômetro System Use SLA Timer
    
-   **Dias entre encerramento e reabertura:** soma dos períodos em que o chamado esteve fechado (item 4.6).
    

Todas as parcelas são contadas na unidade do SLA: dias úteis, excluindo fins de semana e feriados nacionais, ou dias corridos, se houver BcS. O vencimento cai sempre às **23:59:59.990** do último dia do prazo.

O **atraso** é o quanto os dias já decorridos ultrapassaram o prazo total. Se o chamado ainda está dentro do prazo, o atraso é zero.

## 6.8 Rotina diária de atualização do SLA

Este item descreve o que o sistema faz todos os dias, à meia-noite, para manter o prazo de cada chamado correto. Ele complementa o item 4 onde estão as regras que compõem o prazo; aqui está como elas são aplicadas no dia a dia.

A rotina segue sempre as mesmas validações. O resultado depende de o dia que a meia-noite encerra ser **dia útil** ou **dia não útil** (fim de semana ou feriado), e por isso o passo a passo está dividido entre os itens 5.2 e 5.3.

**A execução da meia-noite**

A rotina é uma regra automatizada e customizada do Service Desk. Ela roda à meia-noite de **todos os dias**, inclusive fins de semana e feriados, sem ação manual da equipe. Em cada execução, o sistema faz três validações antes de decidir se incrementa o prazo: a classe do chamado, o status e, no caso do status 15, a categoria.

![image-20261110-212019.png](images/image-20261110-212019.png)

O único caso em pausa que não incrementa é o SLA em dias úteis quando o dia encerrado é fim de semana ou feriado.

**A meia-noite fecha o dia anterior**

O tipo de dia considerado é o do dia que acabou de terminar, e não o do dia que começa:

-   A meia-noite de sábado (00:00 de sábado) encerra a **sexta-feira**, que é dia útil: um chamado em pausa com SLA em dias úteis recebe +1 dia útil.
    
-   As meias-noites de domingo e de segunda encerram o **sábado** e o **domingo**: o SLA em dias úteis não é incrementado.
    
-   A meia-noite seguinte a um feriado encerra o **feriado**: o SLA em dias úteis não é incrementado.
    

**Quando o dia em pausa é adicionado**

O que vale é o **status do chamado no momento da execução**, à meia-noite. Se ele estiver em um status com pausa (item 4.5), a rotina soma o dia conforme o tipo de dia encerrado e a unidade do SLA. Se estiver em um status sem pausa, o chamado é atualizado, mas o prazo não muda.

Por isso, uma pausa que começa e termina no mesmo dia, sem passar por uma meia-noite, **não acrescenta prazo**. O sistema só soma +1 se, na meia-noite seguinte, o chamado ainda estiver em um status com pausa.

**Feriados considerados**

A rotina considera apenas os **feriados nacionais** do [calendário da ANBIMA](https://www.anbima.com.br/feriados/fer_nacionais/2026.asp). Feriados estaduais e municipais contam como dias úteis. A cada ano, vale a lista publicada pela ANBIMA para o ano vigente. Em 2026:

Data

Dia da semana

Feriado

01/01/2026

quinta-feira

Confraternização Universal

16/02/2026

segunda-feira

Carnaval

17/02/2026

terça-feira

Carnaval

03/04/2026

sexta-feira

Paixão de Cristo

21/04/2026

terça-feira

Tiradentes

01/05/2026

sexta-feira

Dia do Trabalho

04/06/2026

quinta-feira

Corpus Christi

07/09/2026

segunda-feira

Independência do Brasil

12/10/2026

segunda-feira

Nossa Senhora Aparecida

02/11/2026

segunda-feira

Finados

15/11/2026

domingo

Proclamação da República

20/11/2026

sexta-feira

Dia Nacional de Zumbi e da Consciência Negra

25/12/2026

sexta-feira

Natal

## 6.9 Rotina após um dia útil

Na meia-noite que encerra um dia útil (as meias-noites de terça a sábado, exceto quando o dia encerrado é feriado), todo chamado ativo em pausa recebe +1 dia na unidade do seu SLA. Para cada chamado, o sistema:

1.  **Inicia a execução.** Identifica que o dia encerrado (o dia anterior) é **útil**.
    
2.  **Seleciona os chamados.** Considera só os de classe **Ativo**.
    
    -   Classe fechada (4, 11, 14 e 30) → ignorado, **não incrementa**.
        
3.  **Atualiza o chamado**, esteja ou não em pausa.
    
4.  **Valida o status** contra a lista de status com pausa (item 4.5).
    
    -   Status sem pausa → **não incrementa**; passa ao próximo chamado.
        
    -   Status com pausa → segue para o passo 5.
        
5.  **Valida a categoria**, só para o status 15 (AGUARDANDO IMPLEMENTAÇÃO N2).
    
    -   Categoria Solicitação de Melhorias → segue para o passo 6.
        
    -   Outra categoria → **não incrementa**.
        
    -   Demais status com pausa seguem direto para o passo 6.
        
6.  **Valida a unidade do SLA.** O SLA está em dias corridos se houver valor em BcS (item 4.4).
    
    -   Dias úteis → **incrementa +1 dia útil**.
        
    -   Dias corridos → **incrementa +1 dia corrido**.
        
7.  **Grava o novo prazo** e passa ao próximo chamado.
    

Situação do chamado

SLA em dias úteis

SLA em dias corridos

Classe fechada

Não incrementa

Não incrementa

Ativo, status sem pausa

Não incrementa

Não incrementa

Status 15 fora de Solicitação de Melhorias

Não incrementa

Não incrementa

Ativo, status com pausa

**+1 dia útil**

**+1 dia corrido**

## 6.10 Rotina após um dia não útil

Na meia-noite que encerra um sábado, um domingo ou um feriado, **só os chamados em pausa com SLA em dias corridos** recebem +1 dia. Na prática, são as meias-noites de domingo e de segunda-feira e a meia-noite seguinte a um feriado. A meia-noite de sábado encerra a sexta-feira e segue o item 5.2.

Os passos 1 a 5 são os mesmos do item 5.2, com uma diferença no passo 1: o sistema identifica que o dia encerrado é **não útil**. O que muda de fato é o passo 6:

1.  **Inicia a execução.** Identifica que o dia encerrado (o dia anterior) é **útil**.
    
2.  **Seleciona os chamados.** Considera só os de classe **Ativo**.
    
    -   Classe fechada (4, 11, 14 e 30) → ignorado, **não incrementa**.
        
3.  **Atualiza o chamado**, esteja ou não em pausa.
    
4.  **Valida o status** contra a lista de status com pausa (item 4.5).
    
    -   Status sem pausa → **não incrementa**; passa ao próximo chamado.
        
    -   Status com pausa → segue para o passo 5.
        
5.  **Valida a categoria**, só para o status 15 (AGUARDANDO IMPLEMENTAÇÃO N2).
    
    -   Categoria Solicitação de Melhorias → segue para o passo 6.
        
    -   Outra categoria → **não incrementa**.
        
    -   Demais status com pausa seguem direto para o passo 6.
        

6.  **Valida a unidade do SLA.**
    
    -   Dias úteis → **não incrementa**. Fins de semana e feriados já não contam no prazo em dias úteis, então não há tempo a devolver.
        
    -   Dias corridos → **incrementa +1 dia corrido**.
        
7.  **Grava o novo prazo**, quando houve incremento, e passa ao próximo chamado.
    

Situação do chamado

SLA em dias úteis

SLA em dias corridos

Classe fechada

Não incrementa

Não incrementa

Ativo, status sem pausa

Não incrementa

Não incrementa

Status 15 fora de Solicitação de Melhorias

Não incrementa

Não incrementa

Ativo, status com pausa

**Não incrementa**

**+1 dia corrido**

## 5.4 Exemplo de uma semana de pausa

Dois chamados entram em AGUARDANDO REQUISITANTE na quinta-feira e saem da pausa na terça-feira seguinte. O chamado A tem SLA em dias úteis. O chamado B recebeu dias em BcS, então seu SLA está em dias corridos.

Meia-noite de

Dia encerrado

Chamado A (dias úteis)

Chamado B (dias corridos)

Sexta-feira

Quinta-feira (dia útil)

+1 dia útil

+1 dia corrido

Sábado

Sexta-feira (dia útil)

+1 dia útil

+1 dia corrido

Domingo

Sábado (dia não útil)

Não incrementa

+1 dia corrido

Segunda-feira

Domingo (dia não útil)

Não incrementa

+1 dia corrido

Terça-feira

Segunda-feira (dia útil)

+1 dia útil

+1 dia corrido

**Total**

**+3 dias úteis**

**+5 dias corridos**

Na terça-feira, os dois chamados saem da pausa, e a partir da meia-noite seguinte o prazo deixa de ser incrementado. Se algum dia encerrado fosse feriado, a meia-noite seguinte seria tratada como as de domingo e segunda do exemplo.

**Resumo dos cenários de adição de SLA**

Além da pausa, outros eventos mudam o prazo. A tabela reúne todos eles; o detalhe de cada um está no item indicado.

Cenário

Gatilho

Quanto muda no prazo

Unidade

Detalhe

Abertura

Criação do chamado

Prazo da categoria, em dias inteiros

Dias úteis

4.2

Reclassificação, fluxo Geral

Mudança de categoria

Troca o prazo da categoria; o resto é mantido

Unidade do SLA

4.3

Reclassificação, fluxo de Desconformidade

Mudança do terceiro nível em Desconformidades

Troca o prazo, zera pausa e dias incluídos e reinicia a contagem

Unidade do SLA

4.3

Diagnóstico de taxa de conversão

Reclassificação para esse terceiro nível

+65 dias úteis (ou +90 corridos, se aberto antes de 05/03/2026)

Conforme a data

4.3

SLA N1

Inclusão manual

+N dias

Dias úteis

4.4

SLA Banco Central Análise

Inclusão manual

+N dias

Dias úteis

4.4

SLA Banco Central Solução

Inclusão manual

+N dias e conversão de todo o SLA

Dias corridos

4.4

Pausa

Rotina da meia-noite

+1 dia por meia-noite em pausa, conforme o dia encerrado

Unidade do SLA

5.2 e 5.3

Reabertura

Saída dos status 4, 11 ou 14

\+ dias em que o chamado ficou fechado

Unidade do SLA

4.6

Prazos internos

Entrada nos status 22 ou 25

Nada no SLA principal; cria prazo interno de 3 ou 5 dias úteis

Dias úteis

4.5

## 6.11 Cálculo diário completo

Todo dia, o prazo de cada chamado ativo é refeito a partir das seis parcelas do item 4.7, e o vencimento é recalculado na unidade do SLA.

**A. Rotina da meia-noite** (00:00, todos os dias)

1.  Seleciona os chamados de classe Ativo.
    
2.  Para cada chamado em pausa, soma +1 dia conforme o dia encerrado e a unidade do SLA (itens 5.2 e 5.3).
    
3.  Recalcula o progresso do chamado: os dias decorridos desde o início, em dias úteis ou corridos.
    
4.  Atualiza o chamado, o que dispara o recálculo do prazo.
    

**B. Recálculo do prazo** (a cada gravação do chamado)

1.  **Leitura.** Lê o status atual e o anterior, os dias incluídos e as parcelas já acumuladas.
    
2.  **Reabertura.** Se o chamado saiu dos status 4, 11 ou 14, recalcula os dias encerrados (4.6).
    
3.  **Dias incluídos.** Lê N1, BcA e BcS (4.4).
    
4.  **Prazo da categoria.** Aplica a regra da categoria atual, em dias inteiros (4.2 e 4.3).
    
5.  **Início.** Fixa o início em 23:59:59 do dia da abertura.
    
6.  **Prazos internos.** Se o chamado entrou nos status 15, 22 ou 25, grava a data de fim da análise ou o prazo interno (4.5).
    
7.  **Desconformidade.** Se o terceiro nível mudou, zera pausa e dias incluídos e move o início para a reclassificação; no Diagnóstico, aplica a IN 706 (4.3).
    
8.  **Unidade.** Se houver BcS, passa todo o SLA para dias corridos (4.4).
    
9.  **Total e vencimento.** Soma as parcelas e calcula o vencimento, às 23:59:59.990 do último dia. Sem prazo de categoria, não há vencimento.
    
10.  **Gravação.** Grava o prazo, o vencimento, o atraso e um registro no histórico de SLA.
     
11.  **Pós-processamento.** Monta o Plano de Ação das categorias do Plano de Adequação e envia o chamado ao data lake.
     

**Exemplo com datas**

Um chamado é aberto em 04/11/2026 (quarta-feira) às 10:15, numa categoria de 10 dias. Fica 1 dia em pausa e recebe "2;0;0" nos dias incluídos.

Parcela

Valor

Origem

Parcela

Valor

Origem

Início do SLA

04/11/2026 23:59:59

Fim do dia da abertura

Prazo da categoria

10 dias

Regra da categoria

Pausa

1 dia

Rotina da meia-noite

N1

2 dias

Campo "2;0;0"

Dias encerrados

0

Sem reabertura

**Total**

**13 dias**

10 + 1 + 2 + 0

Cenário

Contagem a partir de 05/11

Vencimento

Dias úteis

05, 06, 09, 10, 11, 12, 13, 16, 17, 18, 19, 23 e 24/11 (20/11 é feriado)

**24/11/2026 23:59:59**

Mesmo chamado com BcS = 1 ("2;0;1", total de 14)

14 dias corridos

**18/11/2026 23:59:59**

A inclusão de 1 dia corrido antecipou o vencimento em 6 dias, porque o SLA inteiro passou a contar fins de semana e o feriado. Esse é o comportamento desejado.
