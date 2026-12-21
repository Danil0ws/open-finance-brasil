# Documento de Requisito do Produto (PRD) - API de Consentimento v3.4.0

none

# **1\. Introdução**

Este documento descreve os requisitos de produto para a implementação do **serviço de compartilhamento de dados** no âmbito do Open Finance Brasil (OFB).

A iniciativa tem como finalidade central **autorizar, de forma clara e delimitada, o compartilhamento de dados e serviços financeiros do cliente entre instituições participantes**, sob a regulação do Banco Central do Brasil.

A autorização deve especificar:

-   **Quais dados** serão compartilhados;
    
-   **Para qual propósito**;
    
-   **Por qual período**.
    

Isso garante que nenhuma instituição utilize as informações para finalidades distintas daquelas explicitamente aprovadas pelo titular.

## **1.1 Contexto**

Do ponto de vista regulatório e de experiência do usuário, o consentimento **materializa o princípio de que o cliente é o verdadeiro proprietário de seus dados financeiros**, conferindo-lhe controle sobre:

-   Quem pode acessá-los;
    
-   Em que condições;
    
-   Por quanto tempo.
    

O modelo brasileiro exige **transparência, revogabilidade e facilidade de gestão**, permitindo ao usuário revisar, gerenciar e cancelar consentimentos a qualquer momento, por meio de interfaces padronizadas e seguras. Isso reforça a proteção de dados, a privacidade e a confiança no ecossistema.

## **1.2 Problema**

A inexistência de compartilhamento estruturado de dados financeiros gera problemas que afetam simultaneamente consumidores, instituições e a dinâmica concorrencial do sistema financeiro.

**Para o consumidor:**

-   A informação permanece fragmentada e concentrada em poucos agentes;
    
-   O histórico financeiro não acompanha o cliente de forma padronizada;
    
-   Menor poder de barganha e ofertas pouco aderentes ao perfil real de risco e consumo;
    
-   Repetição de processos de cadastro, envio de documentos e comprovações a cada nova relação comercial, gerando fricção e experiência insatisfatória.
    

**Para novas instituições:**

-   Dificuldade de avaliar corretamente o cliente sem acesso a dados consolidados;
    
-   Resultado: crédito mais caro, limites mais baixos, exigência de garantias adicionais ou negativa de contratação.
    

**Para a concorrência:**

-   A ausência de compartilhamento reforça a vantagem competitiva das instituições incumbentes, que detêm décadas de histórico;
    
-   A assimetria informacional eleva barreiras de entrada, reduz a inovação e limita a diversidade de produtos;
    
-   O sistema tende a permanecer mais concentrado, com menor estímulo à eficiência e à redução de custos.
    

**Para a regulação e política pública:**

-   Dificulta a implementação de agendas de inclusão financeira e competição;
    
-   Sem um modelo interoperável, baseado em consentimento e governança clara, o uso de dados permanece pontual, heterogêneo e potencialmente opaco;
    
-   Fragiliza a transparência, dificulta a supervisão e reduz o controle efetivo do usuário sobre suas informações.
    

## **1.3 Solução**

No Open Finance Brasil, o consentimento resolve, de forma estruturada, o problema da utilização de informações financeiras do cliente sem base jurídica clara, transparente e granular.

Principais benefícios:

-   Segurança jurídica: elimina acessos amplos e pouco específicos, substituindo-os por autorização controlada, com escopo, prazo e finalidade definidos;
    
-   Proteção ao titular: reduz o risco de uso indevido, vinculando o tratamento estritamente às finalidades aprovadas, com possibilidade de revogação a qualquer tempo;
    
-   Concorrência: reduz barreiras de entrada, fomenta inovação e amplia a oferta de produtos aderentes ao perfil do usuário;
    
-   Conformidade: cria um ponto formal de aderência entre o ecossistema de Open Finance, a regulação do Banco Central e os princípios de privacidade e autodeterminação informativa previstos na legislação brasileira.
    

# **2\. Escopo**

## **2.1 Assuntos Contemplados**

Este PRD aborda os seguintes assuntos relacionados ao fluxo de compartilhamento de dados:

**Etapa de Solicitação:**

●      **Regras para a criação do consentimento:** Definição das informações necessárias para viabilizar o compartilhamento de dados do cliente.

●      **Notificações e alertas:** Definição das etapas e mensagens para notificar o cliente sobre o progresso da solicitação.

●      **Escopo e permissões:** Padrão de segurança adotado pelo ecossistema para a geração de um consentimento.

**Etapa de Revogação:**

●      **Regra para revogação do consentimento:** Definição das informações necessárias para viabilizar a revogação do compartilhamento de dados do cliente.

**Etapa de Renovação:**

●      **Regra para revogação do consentimento:**  Definição das informações necessárias para viabilizar a renovação do compartilhamento de dados do cliente.

# **3\. Funcionalidades**

Esta seção detalha as funcionalidades a serem implementadas em cada etapa do fluxo de compartilhamento de dados do cliente.

## **3.1 Informações sobre contas**

### **3.1.1 Regras para a criação do consentimento**

#### 3.1.1.1 Visão geral e objetivo

Esta seção define os requisitos de produto para a criação do consentimento no fluxo de compartilhamento de dados do Open Finance Brasil (OFB). O objetivo é permitir que a instituição receptora solicite, em nome do cliente, a autorização para acessar dados e serviços financeiros do titular, com escopo, prazo e finalidade definidos de forma granular e auditável.

A criação é o ponto de partida do ciclo de vida do consentimento — é nela que se materializam o controle do titular sobre os próprios dados e as regras de governança do ecossistema (SLA, alçadas, protocolos de autorização e escopo de permissões).

#### 3.1.1.2 Contexto regulatório e de produto

-   -   -   -   Resolução Conjunta nº 1/2020: institui o Open Finance e os princípios de transparência, consentimento e revogabilidade.
                
            -   Resolução Conjunta nº 7/2023: simplifica a renovação e permite prazos de validade superiores a 12 meses, conforme política das instituições.
                

#### 3.1.1.3 Regras de negócio — criação

-   -   -   -   Quem cria: a instituição receptora cria o consentimento em nome do cliente, via API de Consentimento, com token de acesso do tipo `client_credentials`.
                
            -   O que define o escopo: o consentimento especifica quais dados serão compartilhados (permissions granulares por família de produto), para qual finalidade e por qual período.
                
            -   Poder do cliente: o titular determina quais produtos e, dependendo do tipo, a origem precisa dos dados (ex.: contas específicas, modalidades de crédito). O consentimento cobre produtos atuais e futuros adquiridos durante a validade.
                
            -   SLA transacional de 24 horas: o ciclo completo (da inicialização à conclusão) está vinculado a um SLA de 24 horas; excedido sem aprovação, o sistema deve rejeitar automaticamente o consentimento e cancelar a solicitação pendente.
                
            -   Menores de idade: a gestão de autonomia é responsabilidade compartilhada entre Transmissora e Receptora, refletindo a alçada definida pelos responsáveis legais nos canais de atendimento.
                
            -   Protocolos: a Transmissora deve garantir a coexistência e alta disponibilidade do Hybrid Flow e do CIBA; a Receptora orquestra a jornada conforme UX e estratégia de negócio.
                
            -   Failover: a Receptora pode alternar dinamicamente entre jornadas (Hybrid Flow para CIBA) em cenários de instabilidade, para mitigar fricções e otimizar conversão.
                

**Pontos Importantes:**

-   -   -   -   Considerando que o SLA para aprovação de um consentimento é de **24 horas**, enquanto o consentimento permanecer dentro desse período e não houver alteração em seu estado, a instituição receptora deverá **reutilizar o mesmo consentimento** para eventual mudança de protocolo através do processo de fallback para CIBA.
                
            -   **Não é permitida a criação de um novo consentimento sem a anuência do usuário presente na jornada**, inclusive em cenários de utilização de _fallback_. Nesses casos, a instituição deverá manter o consentimento original e realizar a mudança de protocolo sobre o mesmo consentimento, quando aplicável.
                
            -   O protocolo CIBA viabiliza o desacoplamento de papéis operacionais. No segmento **Pessoa Física (PF)**, as funções de Solicitante, Aprovador e Operador de Dados são **obrigatoriamente centralizadas em um único ator**. Já no segmento **Pessoa Jurídica (PJ)**, o protocolo CIBA e somente requisições neste protocolo, podem ter a segregação dessas funções, **admitindo operadores distintos para cada etapa do fluxo (ver detalhes no PRD do CIBA)**.
                

#### 3.1.1.4 Requisitos funcionais (RF)

ID

Requisito

Critério de aceitação

RF-CRI-001

Permitir criação de consentimento com permissions desejadas

Chamada autenticada com `client_credentials` retorna `consentId` e status `AWAITING_AUTHORISATION`

RF-CRI-002

Enviar as permissions em grupo mínimo definido por tipo de produto

A solicitação contém ao menos o grupo mínimo exigido para cada produto

RF-CRI-003

Permitir solicitar mais de um grupo de permissions ao mesmo tempo, respeitando a intenção do cliente

Múltiplos grupos são aceitos e refletidos no consentimento

RF-CRI-004

Manter as permissions do agrupamento solicitado, mesmo quando a transmissora não comercialize o produto

O consentimento preserva o grupo de permissions do agrupamento

RF-CRI-005

Retornar as permissions no pedido de criação para produtos com seleção individual de recurso, independentemente de o cliente possuir o produto

Contas e cartões retornam permissions mesmo sem vínculo ativo do cliente

RF-CRI-006

Exibir apenas marcas que suportem PJ ou ambos (PF e PJ) quando o cliente for PJ

Cliente PJ só vê marcas elegíveis para PJ na jornada

RF-CRI-007

Garantir rejeição automática do consentimento após 24h sem aprovação

Consentimento expira em `REJECTED`após o SLA

RF-CRI-008

Suportar coexistência de Hybrid Flow e CIBA na jornada de autorização

Ambos os protocolos disponíveis e funcionais

RF-CRI-009

Permitir failover da jornada Hybrid Flow para CIBA pela Receptora

Jornada em curso transiciona para o protocolo alternativo sem perda de contexto

RF-CRI-010

Respeitar a alçada de menores de idade definida pelos responsáveis legais

A jornada de consentimento reflete os controles de governança da alçada

RF-CRI-011

Caso a receptora acione o protocolo CIBA, a transmissora precisará validar se o cliente for PJ que a identificação do nome do solicitante foi enviado para a identificação do(s) aprovador(es) de consentimento

se a jornada for transacionada via protocolo CIBA/bc-authorize a transmissora precisa validar se o businessEntity for preenchido para clientes PJ e o campo name foi preenchido em caso de erro o consentimento deverá ser rejeitado com o motivo CONSENT\_MISSING\_INFORMATION

RF-CRI-012

É vedado a exigência de poderes ou criação de etapas adicionais para aprovação de consentimentos em empresas (clientes PJ) com apenas um sócio pessoa natural (exemplo: MEI, EI, SLU e afins). Isto é, o usuário administrador pessoa natural deve ser capaz de iniciar e finalizar as jornadas de compartilhamento de dados e serviços do OFB sem a necessidade de configuração de poderes adicionais. Para casos em que haja delegação de poderes para terceiros, as regras de configuração de alçadas já existentes devem ser seguidas.

O usuário administrador pessoa natural deve ser capaz de iniciar e finalizar as jornadas de compartilhamento de dados e serviços do OFB sem a necessidade de configuração de poderes adicionais

### **3.1.2 Notificações e alertas**

As notificações previstas devem ser compartilhadas com o cliente durante a solicitação do compartilhamento de dados, por meio de textos definidos na jornada ou por notificações, conforme a estratégia de negócio adotada por cada instituição.

**Evento**

**Gatilho**

**Origem**

**Casos de uso**

**Resposta**

**Destinatário**

**Premissa da notificação**

**Observação**

Fornecer o consentimento

Cliente solicita compartilhamento de dados informando a(s) instituição(ões) transmissoras  
(OBS. Nesta etapa o usuário poderá selecionar até 5 instituições )

Canal digital Receptora

Cliente deseja realizar o consentimento

Notificação de início do processo de consentimento

Operador Solicitante

Destacar a importância de realizar o consentimento para dar continuidade ao fluxo de compartilhamento de dados.

Seleção de dados a serem compartilhados

Cliente informa quais dados ele deseja compartilhar  
(OBS. caso ele selecione mais que 1 Instituição para o compartilhamento, os dados serão os mesmos para todas as instituições selecionadas)

Canal digital Receptora

Cliente deseja compartilhar dados com a instituição receptora

Notificação a respeito do Processo CIBA ou FAPI utilizado pela Instituição receptora

Operador Solicitante

Orientar o cliente a respeito do processo CIBA ou FAPI a ser utilizado para solicitação do consentimento e próximos passos

Notificação do processo CIBA

Transmissora notifica o aprovador em até 20s para clientes PF ou PJ sócio único ou MEI e em até 60s para demais clientes PJ após a receptora enviar a chamada descrita na etapa 2 em 95% das chamadas mensais

Canal digital Transmissora

Aprovador(es) deve(m) ser(em) informado(s) sobre um pedido de consentimento pendente de aprovação via processo CIBA na instituição transmissora

Notificação de aprovação pendente na transmissora

Operador Aprovador

Informar ao(s) aprovador(es) que ele(s) possui(em) uma aprovação de consentimento pendente junto a transmissora

Avisos de pendências de aprovações ao longo do processo de 24h poderá ser enviado pela Receptora ou Transmissora.

Alerta sobre o processo CIBA

Após enviado o pedido de consentimento a transmissora

Canal digital Receptora

Informar que o pedido de compartilhamento de dados ainda está pendente de aprovação junto a Transmissora

Notificação de aprovação pendente na transmissora

Operador Solicitante

Informar ao operador solicitante que o pedido de compartilhamento de dados ainda está pendente de aprovação na instituição transmissora

Notificação de problemas no processo FAPI e início da jornada pelo processo CIBA

Expirado o tempo do request\_uri de 10min de aprovação pelo processo **OU** a receptora identificou abandono de jornada, **OU** qualquer outra falha identificada pela receptora utilizar CIBA como fallback notificar o usuário a respeito do processo CIBA

Canal digital Receptora

Erro no processo FAPI e iniciando jornada CIBA como fallback

Notificação sobre início do processo CIBA

Operador Solicitante

Informar ao operador solicitante que houve um problema na jornada FAPI e iniciará o processo CIBA como fallback, deixar claro ao cliente a respeito do processo CIBA

Notificação sobre aprovação/rejeição do consentimento

Após aprovado o consentimento

caso tiver múltiplas alçadas a receptora precisa ser informada de etapas adicionais

Canal digital Receptora e Canal digital Transmissora

Informar que o pedido de compartilhamento de dados foi aprovado/rejeitado

Informar que o pedido de compartilhamento de dados foi aprovado/rejeitado

Operador Solicitante e Operador(es) Aprovador(es)

Deixar Claro para os operadores envolvidos que a aprovação do consentimento para o compartilhamento de dados foi concluída **e informar se existem etapas adicionais quando se tratar de Múltiplas Alçadas**

Notificação de pendências de recursos a serem aprovados

Até 5min após aprovado o consentimento e início de múltiplas alçadas (Segunda camada de aprovação)

Canal digital Transmissora

Informar que existem recursos a serem aprovados

Notificação de aprovação de recursos pendentes na transmissora

Operador(es) de Dado(s)

Informar ao(s) operador(es) de dado(s) que ele(s) possui(em) pendência(s) de recurso(s) a serem aprovado(s) devido a Múltiplas Alçadas

Avisos de pendências de aprovações ao longo do processo de aprovação de recursos poderão ser enviados pela Receptora ou Transmissora.

Notificação de aprovação de recursos

Após aprovação do recurso

Canal digital Receptora e

Informar que o(s) recurso(s) foram aprovados e deixar claro se ainda existem recursos a serem aprovados

Informar quais recursos foram aprovados e quais ainda estão pendentes de aprovação

Operador Solicitante

Deixar claro para o operador solicitante quais recursos já foram aprovados, rejeitados ou pendentes de aprovação

Notificação de aprovação de recursos

Após aprovação do recurso

Canal digital Transmissora

Informar que o(s) recurso(s) foram aprovados e deixar claro se ainda existem recursos a serem aprovados

Informar quais recursos foram aprovados e quais ainda estão pendentes de aprovação

Operador(es) de Dado(s)

Deixar claro para ao(s) operador(es) de dado(s) quais recursos já foram aprovados, rejeitados ou pendentes de aprovação

###  **3.1.3  Escopo e permissões**

Open Finance Brasil adotou o FAPI e o CIBA como o padrão de segurança. Estes padrões, fundamentado no modelo OAuth2, emprega o conceito de "**escopos**" para definir o nível de autorização associado a um token de acesso. De maneira simplificada, após concluídos os procedimentos de autenticação e autorização para um consentimento, é gerado um token de acesso. Este token é vinculado a uma lista de escopos que representam a permissão para acessar determinada API e seus endpoints.

No entanto, a utilização dos escopos por si só não proporciona granularidade adequada para um controle preciso das operações, grupo de dados, recursos e modalidade de recursos autorizados a serem compartilhados. Desta forma, estas informações são vinculadas ao consentimento.

Com isso, para o acessar os dados de um recurso é necessário possuir um token associado ao escopo exigido para consumo de uma API/endpoint e um consentimento que dê a permissão de acesso à operação e ao recurso desejado.

**Pontos Importantes:**

-   -   -   O estado e a validação do consentimento devem ser considerados antes do acionamento do token;​
            
        -   Após a identificação de que um consentimento está vencido/inativo, é indicado que não haja recorrência de acionamentos do token, que está inválido, para realização de consulta de informações e acesso aos serviços a fim de evitar comportamentos de consumo inadequado das APIs.
            

## **3.2 Etapa de Revogação**

### **3.2.1 Regra para a revogação do consentimento**

#### 3.2.1.1 Visão geral e objetivo

Esta seção define os requisitos de produto para a revogação do consentimento no fluxo de compartilhamento de dados do Open Finance Brasil (OFB). O objetivo é garantir que o titular dos dados possa encerrar, a qualquer momento e por qualquer canal autorizado, o compartilhamento previamente concedido, com efeito imediato sobre o acesso da instituição receptora aos seus dados e serviços.

A revogação é um dos pilares do modelo de consentimento do OFB: materializa o princípio de que o cliente é o proprietário dos próprios dados e possui controle efetivo sobre quem os acessa, por quanto tempo e em quais condições.

#### 3.2.1.2 Contexto regulatório e de produto

-   -   -   -   Resolução Conjunta nº 1/2020: institui o Open Finance e os princípios de transparência, revogabilidade e gestão do compartilhamento.
                
            -   Resolução Conjunta nº 7/2023: simplifica a renovação e amplia prazos de validade; mantém inalterado o direito de revogação a qualquer momento.
                
            -   Perfil de Segurança FAPI-BR (v2.2.1), seção 8 (Ciclo de vida do consentimento): define o comportamento do Authorization Server (AS) e do cliente confidencial quando o recurso de consentimento é deletado/revogado.
                

O consentimento possui ciclo de vida próprio, independente do OAuth 2.0, gerenciado por máquina de estados. A revogação é uma transição de estado explícita, distinta de expiração, rejeição ou consumo.

#### 3.2.1.3 Regras de negócio

-   -   -   -   Quem pode revogar: o titular do consentimento (_loggedUser_), PF ou PJ, devidamente autenticado.
                
            -   Quando: a qualquer momento, desde que o consentimento esteja válido (não aplicável a estados finais como `REJECTED` ou `AUTHORISED`).
                
            -   Onde: em qualquer canal digital da instituição transmissora (detentora) ou da instituição receptora.
                
            -   Efeito: a revogação encerra o consentimento (estado `REJECTED`) e invalida os tokens vinculados (access e refresh tokens), cessando imediatamente o acesso da receptora.
                
            -   Gestão: as instituições devem manter sistema de gerenciamento do consentimento que permita controle fácil das informações compartilhadas, bem como revogação e renovação conforme o desejo do cliente.
                

#### 3.2.1.4. Requisitos funcionais (RF)

ID

Requisito

Critério de aceitação

RF-REV-001

Permitir revogação do consentimento via API de Consentimento

Chamada autenticada com `client_credentials` retorna sucesso e o consentimento transita para `REJECTED`

RF-REV-002

Permitir revogação pelo titular em canal digital da transmissora

Titular autenticado revoga e recebe confirmação imediata

RF-REV-003

Permitir revogação pelo titular em canal digital da receptora

A receptora aciona a revogação na transmissora em nome do titular, com a devida autenticação/autorização

RF-REV-004

Impedir revogação de consentimento inexistente, já revogado ou em estado final

Retorno de erro padronizado (404/422) sem efeito colateral

RF-REV-005

Revogar access e refresh tokens vinculados ao consentimento revogado

Após status do consentimento em `REJECTED`, chamadas com tokens vinculados retornam 401

RF-REV-006

Manter trilha de auditoria da revogação (quem, quando, canal)

Registro imutável com timestamp para auditoria retroativa

RF-REV-007

Exibir status do consentimento (incl. `REJECTED`) nas interfaces de gestão do cliente

O titular visualiza o consentimento como revogado nas áreas de gestão

## **3.3 Etapa de Renovação**

### **3.3.1 Regras para renovação do consentimento**

#### 3.3.1.1 Visão geral e objetivo

Esta seção define os requisitos de produto para a renovação do consentimento no fluxo de compartilhamento de dados do Open Finance Brasil (OFB). O objetivo é permitir que o titular dos dados estenda a data de expiração de um consentimento já existente, mantendo a continuidade do compartilhamento sem que o cliente precise repetir todo o fluxo de criação e autorização.

A renovação é um pilar de redução de atrito do ecossistema: dados o custo e a fricção de um novo consentimento completo, a renovação simplificada melhora a taxa de retenção do compartilhamento e a experiência do usuário, sem abrir mão das validações de identidade e segurança.

#### 3.3.1.2 Contexto regulatório e de produto

-   -   -   -   Resolução Conjunta nº 7/2023: simplifica a renovação — o cliente pode renovar apenas confirmando no ambiente da instituição receptora, sem repetir as etapas de autorização; e permite que as instituições ofertem prazos de validade superiores a 12 meses, conforme políticas próprias.
                
            -   Perfil de Segurança FAPI-BR (v2.2.1), seção 8 (Ciclo de vida do consentimento): disciplina a relação entre consentimento e tokens — refresh token só é emitido vinculado a consentimento ativo; validade do refresh token não inferior à validade do consentimento; sem rotação de refresh token; revogação de tokens quando o consentimento é excluído.
                
            -   O ponto central do modelo é que a renovação não é um novo consentimento: ela reutiliza a autorização originalmente concedida, apenas estendendo o prazo, com validações de identidade preservadas.
                

#### 3.3.1.3 Regras de negócio

-   -   -   -   Elegibilidade: somente consentimentos ativos podem ser renovados. Consentimentos em estado final (`REJECTED`) não são elegíveis.
                
            -   Nova data de expiração: não pode estar no passado e deve ser, no mínimo, maior que a data de expiração atual do consentimento.
                
            -   Reutilização da autorização: a renovação deve reutilizar a autorização (_Authorization_) obtida durante a criação e confirmação do consentimento vigente. A transmissora deve validar o documento fornecido e o token de acesso para executar a renovação.
                
            -   Continuidade dos tokens: após a renovação, a transmissora deve garantir que o refresh token opaco, ao qual o consentimento está associado, continue válido, conforme o Perfil de Segurança do OFB.
                
            -   Escopos preservados: a renovação mantém as _permissions_ e escopos originalmente autorizados; não amplia nem reduz o conjunto de dados compartilhado sem novo consentimento.
                

#### 3.3.1.4 Requisitos funcionais (RF)

ID

Requisito

Critério de aceitação

RF-REN-001

Permitir renovação de consentimento ativo via API de Consentimento

Chamada autenticada retorna nova data de expiração e o consentimento permanece ativo

RF-REN-002

Impedir renovação de consentimento não ativo ou em estado final

Retorno de erro padronizado (404/422) sem alteração de estado

RF-REN-003

Validar que a nova data de expiração é futura e maior que a atual

Data no passado ou ≤ atual é rejeitada com erro semântico

RF-REN-004

Reutilizar a autorização original do consentimento vigente na renovação

Renovação não exige novo fluxo de aprovação do cliente caso:

-   Operador solicitante seja o mesmo do operador aprovador original do consentimento e sem fluxo de múltiplas alçadas
    

Renovação exige novo fluxo de aprovação do cliente utilizando hybrid flow ou CIBA caso:

-   Operador solicitante seja diferente do operador aprovador original do consentimento ou em fluxo de múltiplas alçadas
    

RF-REN-005

Validar documento e token de acesso do solicitante na renovação

Solicitação com documento/token inválido retorna 401/403

RF-REN-006

Permitir que qualquer _loggedUser_ com permissão e se PJ com vinculo ainda ativo na PJ finalize a renovação

Renovação não exige novo fluxo de aprovação do cliente caso:

-   Operador solicitante seja o mesmo do operador aprovador original do consentimento e sem fluxo de múltiplas alçadas
    

Renovação exige novo fluxo de aprovação do cliente utilizando hybrid flow ou CIBA caso:

-   Operador solicitante seja diferente do operador aprovador original do consentimento ou em fluxo de múltiplas alçadas
    

RF-REN-007

Validar que o _businessEntity_ (PJ) é igual ao do consentimento original

Divergência de CNPJ retorna erro e bloqueia a renovação

RF-REN-008

Manter o refresh token opaco válido após a renovação.

Refresh token continua emitindo access tokens dentro da nova validade

RF-REN-009

Permitir renovar o consentimento alterando o prazo determinado para um indeterminado

Para situações na qual o cliente escolha o prazo indeterminado, a receptora não deve enviar o campo expirationDateTime no pedido de renovação à transmissora, de forma que o consentimento fique, de fato, sem um prazo determinado;

RF-REN-010

Manter trilha de auditoria da renovação (quem, quando, nova data)

Registro imutável com timestamp para auditoria retroativa

# **4\. Glossário**

●     **API:** Interface de Programação de Aplicações.

●     **BCB:** Banco Central do Brasil.

●     **GT:** Grupo de Trabalho.

●     **OFB:** Open Finance Brasil.

●     **PRD:** Documento de Requisitos de Produto.
