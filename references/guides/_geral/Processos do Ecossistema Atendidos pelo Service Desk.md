# Processos do Ecossistema Atendidos pelo Service Desk

none

# **1.  Panorama dos Principais Processos do Service Desk**

O Catálogo de Serviços do Service Desk contempla 8 frentes de processo que apoiam a operação da Estrutura de Governança do Open Finance Brasil. Esta seção apresenta uma visão geral dessas frentes, suas finalidades e os principais tipos de demanda associados a cada uma.

## 1.1 Registros de Incidentes, Requisições e Notificações

Esta frente reúne os processos de registro e tratamento de incidentes, requisições e notificações no Service Desk, conforme a natureza da demanda e os públicos envolvidos.

As modalidades de atendimento, os fluxos de direcionamento e as características de cada tipo de interação estão descritos no capítulo [Fluxo de atendimento e seus níves](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2187198465#6.-Fluxo-de-atendimento-e-seus-n%C3%ADveis) e [Modalidades de atendimento](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/edit-v2/2187198465#7.-Modalidades-de-atendimento).

## 1.2 Processo de Onboarding

O Processo de Onboarding reúne as etapas necessárias para o ingresso e a evolução da participação de uma instituição no ecossistema Open Finance. As demandas correspondentes estão disponíveis no Catálogo de Serviços, na categoria **Processo de Onboarding**, e incluem as seguintes frentes:

-   **Interesse em Participação:** manifestação inicial de interesse e cadastro da instituição no Diretório de Participantes, nos ambientes de Produção e Sandbox, mediante comprovação de autorização de funcionamento pelo Banco Central do Brasil.
    
-   **Jornada UX:** etapas de preparação e validação da experiência do usuário previstas antes da entrada em produção de novas funcionalidades ou fases.
    
-   **Portabilidade de Crédito:** etapas específicas para habilitação da instituição no serviço de portabilidade de operações de crédito no âmbito do Open Finance.
    

## 1.3 Gestão de Acessos

A Gestão de Acessos contempla solicitações de concessão, alteração ou revogação de acesso aos sistemas e recursos do ecossistema. Essas demandas são registradas na categoria **Requisições > Gestão de Cadastro**.

Os principais sistemas e recursos contemplados são:

**Sistema ou recurso**

**Descrição**

Nova Instituição Participante (Nova IP)

Cadastro de novas instituições participantes e de seus respectivos usuários e contatos técnicos no ecossistema.

Service Desk

Concessão de perfis de acesso à ferramenta SysAid, como Requisitante, Requisitante Supervisor, N2 e N2 Supervisor.

SharePoint dos Grupos Técnicos (GTs)

Acesso aos repositórios colaborativos dos Grupos Técnicos da Estrutura de Governança.

Painéis de Indicadores

Acesso aos painéis de métricas e desempenho do ecossistema, incluindo os relacionados à Plataforma de Coleta de Métricas.

Diretório de Participantes

Acesso aos ambientes de cadastro e gerenciamento de instituições, marcas, servidores e credenciais, em Produção e Sandbox.

MISP

Acesso à plataforma de inteligência de ameaças mantida pelo Escritório de Segurança da Estrutura de Governança, utilizada para o compartilhamento estruturado de indicadores de comprometimento e eventos de segurança entre os participantes.

## 1.4 Solicitação de Certificação Funcional

Este processo contempla a solicitação de emissão do Certificado de Conformidade Funcional, registrada na categoria **Requisições > Enviar pedido de certificado**.

A solicitação deve ser realizada após a instituição concluir com sucesso os testes no Motor de Conformidade Funcional e preencher a documentação exigida. Quando aplicável, também devem ser realizados os testes no Motor de Conformidade de Segurança da OpenID Foundation, relativos aos padrões FAPI e DCR.

A aprovação das certificações funcional e de segurança aplicáveis é necessária para que a implementação de uma versão de API possa ser registrada no ambiente produtivo do Diretório.

Para obter mais informações, consulte o Guia de Certificação de Conformidade.

## 1.5 Monitoramento e Gestão de Consequências (IN BCB nº 706)

Este processo é fundamentado na [Instrução Normativa BCB nº 706/2026](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Instru%C3%A7%C3%A3o%20Normativa%20BCB&numero=706), que divulga a versão 3.0 do Manual de Monitoramento do Open Finance. Abrange o acompanhamento dos itens monitorados, das métricas de desempenho, disponibilidade e qualidade dos dados das instituições participantes, bem como os procedimentos para tratamento de indícios de desconformidade e apuração de consequências em caso de descumprimento.

O processo compreende as seguintes frentes:

-   **Itens Monitorados e Métricas:** acompanhamento de indicadores de desempenho de APIs, disponibilidade, qualidade de dados e taxa de conversão das jornadas de compartilhamento de dados e iniciação de pagamentos.
    
-   **Indícios de Desconformidade:** chamados abertos automaticamente ou pela equipe de monitoramento quando são identificados desvios nos itens monitorados.
    
-   **Jornada UX — Descumprimento de Ditame Regulatório:** tratamento de apontamentos relacionados ao descumprimento de requisitos regulatórios na jornada de experiência do usuário.
    
-   **Gestão de Consequências:** aplicação dos procedimentos previstos para situações de reincidência ou ausência de regularização dos apontamentos, conforme a Política de Monitoramento e Gestão de Consequências da Estrutura de Governança.
    

Os detalhes do processo estão disponíveis na Diretriz Técnica — Monitoramento e Gestão de Consequências e [Gestão dos tickets de Não Conformidade - UX](https://openfinancebrasil.atlassian.net/wiki/x/AQASKQ)

## 1.6 Testes de Conformidade

Além do processo de certificação funcional, a Estrutura mantém testes de conformidade contínuos, executados por diferentes ferramentas e conforme periodicidades específicas:

**Modalidade**

**Periodicidade**

**Escopo e responsabilidade**

FVP Automática

Diária

Execução de testes de DCR/DCM e testes funcionais que não exigem interação do usuário. A execução e as notificações ocorrem automaticamente por meio do Service Desk.

FVP Manual — Testes Abertos

Periódica, conforme ciclo definido pela Estrutura

Abrange a jornada completa de compartilhamento de dados e iniciação de pagamentos, com interação do usuário. A execução fica sob responsabilidade da própria instituição quando o fornecedor contratado pela Estrutura não possui conta aberta na marca.

FVP Manual — Testes Restritos

Periódica, conforme ciclo definido pela Estrutura

Abrange módulos de teste exclusivos da Estrutura, como a validação de limites do usuário. A execução fica sob responsabilidade do fornecedor contratado pela Estrutura quando este possui conta aberta na marca.

Testes Agendados

Conforme cronograma de execuções de acompanhamento

Execuções assíncronas programadas para validar etapas que ocorrem em datas posteriores à execução inicial, como liquidações em D+2 ou D+3, sem necessidade de nova intervenção do usuário.

Os detalhes do processo no Service Desk estão disponíveis em [FVP Manual - Tratamento de Tickets e Falhas](https://openfinancebrasil.atlassian.net/wiki/x/7BAaew).

## 1.7 Notificação de Indisponibilidade

Este processo contempla a comunicação de indisponibilidades dos ambientes e serviços das instituições participantes. Os registros são classificados em duas modalidades:

-   **Indisponibilidade Programada:** manutenção planejada previamente pela instituição, que deve ser comunicada no Service Desk com pelo menos 12 horas de antecedência. O registro permite divulgar a indisponibilidade aos demais participantes e evitar a abertura indevida de incidentes durante a janela informada.
    
-   **Indisponibilidade Não Programada:** interrupção não planejada, identificada pelo monitoramento da Estrutura ou reportada por outra instituição. A ocorrência é tratada como incidente e está sujeita ao SLA aplicável.
    

Apenas usuários Administradores (N2) podem fazer a abertura deste tipo de solicitação.

No Portal do Usuário final, deve-se escolher a opção **"Registro de Indisponibilidade"** e em seguida "**Indisponibilidade Programada" ou “Indisponibilidade Não Programada**.”

![indisponibilidade.png](images/indisponibilidade.png)

É necessário informar um período de início e fim da indisponibilidade caso aplicável, juntamente com as APIs e nível de impacto sobre elas.

![image-20261111-180115.png](images/image-20261111-180115.png)

Caso o período da indisponibilidade seja alterado, se faz necessária a atualização do ticket informando que a indisponibilidade foi resolvida antes do previsto ou que ela irá atrasar, informando o novo término previsto e justificando o motivo.

 O registro da indisponibilidade é exibido no Service Desk através de notificação para os usuários logados.

![noticia.png](images/noticia.png)

Para mais detalhes, consulte a página Indisponibilidade Programada.

## 1.8 Atendimento de chamados

O atendimento dos chamados deve ser realizado por um usuário **Administrador N2 ou N3**, com acesso ao Service Desk por meio de login local ou via Diretório, conforme o perfil habilitado.

Após acessar a fila de chamados, o analista N2 deve selecionar o ticket, atualizar seu status para iniciar a tratativa e analisar as informações do formulário, a descrição da solicitação e o histórico de interações.

Durante o atendimento, todas as interações devem ser registradas no chamado por meio de notas, quando destinadas ao requisitante, ou de atividades, quando direcionadas exclusivamente à equipe N1. Conforme o resultado da análise, o analista deverá registrar a solução, solicitar informações adicionais ou indicar as providências necessárias para a continuidade da tratativa.

O status do chamado deve ser atualizado conforme o andamento do atendimento. Quando a demanda estiver resolvida, o ticket poderá ser encerrado. Quando houver necessidade de informações adicionais, ajustes na categorização ou no tipo de erro, o chamado deverá ser encaminhado ao N1 para análise ou aguardando requisitante. Caso a correção dependa de desenvolvimento, o analista N2 deverá utilizar o status **AGUARDANDO IMPLEMENTAÇÃO N2** e informar a previsão de conclusão no campo **Data Prevista para Implementação**. Nessa situação, o chamado deverá permanecer ativo nesse status até a conclusão da correção, quando a equipe N2 retomará a tratativa para o encerramento.

**Importante:** Todas as alterações devem ser salvas para garantir o registro no histórico do ticket. As notas devem ser revisadas antes do salvamento, pois não podem ser excluídas posteriormente.

Para consultar as orientações detalhadas de utilização do sistema, acesse o **Guia de Atendimento de Chamados no Service Desk**.
