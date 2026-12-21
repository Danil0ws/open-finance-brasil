# Abertura e Acompanhamento de Chamados

none

# **1\. Como abrir chamados**

Este procedimento orienta a abertura de chamados no [Service Desk do Open Finance Brasil](https://servicedesk.openfinancebrasil.org.br/), canal oficial de atendimento do ecossistema. Seu objetivo é padronizar o registro das demandas e orientar os usuários quanto ao caminho adequado para abertura, contribuindo para o correto direcionamento dos chamados às equipes responsáveis e para o cumprimento dos prazos de atendimento (SLA).

As orientações se aplicam aos colaboradores da Associação Open Finance Brasil, às instituições participantes, aos desenvolvedores e aos cidadãos. Como o procedimento de abertura varia conforme o perfil de acesso e a forma de utilização da ferramenta, identifique na tabela a seguir a situação correspondente e siga as orientações da seção indicada.

O caminho para a abertura de chamados pode variar de acordo com o perfil do usuário logado.

**Qual caminho seguir?**

Perfil

Quem se enquadra

Como abrir o chamado

**Convidado**

Cidadão, desenvolvedor ou representante de instituição que ainda não possui acesso ao Service Desk.

Na tela de login, selecione **Logar como Convidado**.

**Usuário Requisitante**

Usuário autenticado por login local ou via Diretório de Participantes, que registra e acompanha suas demandas.

Acesse o **Portal do Usuário Final** após o login.

**Usuário N2 ou N3**

Integrante de equipe de atendimento que possui acesso ao Portal do Administrador.

Acesse o **Portal do Usuário Final** a partir do Portal do Administrador, pelo menu do usuário.

**Integração via API**

Sistema integrado ao Service Desk para abertura automatizada de chamados.

Utilize a **API do Service Desk**, com credenciais de um usuário com perfil N2. Consulte a documentação na FAQ, em **API SysAid > API**.

## **1.1 Usuário convidado**

Use este caminho se você ainda não tem acesso ao Service Desk. Por ele é possível registrar uma manifestação como cidadão ou solicitar seu acesso.

1.  Acesse a [página de login do Service Desk](https://servicedesk.openfinancebrasil.org.br/) e clique em **Logar como Convidado**.
    

![image-20261015-195509.png](images/image-20261015-195509.png)

2.  No Catálogo de Serviços do Convidado, clique no card do seu perfil: **Cidadão**, **Desenvolvedor** ou **Instituição Participante**.
    

![image-20261015-195617.png](images/image-20261015-195617.png)

3.  Escolha a opção de atendimento desejada:
    

Perfil

Opções disponíveis

Cidadão

Registrar uma manifestação, consultar a FAQ ou usar o Chatbot

Desenvolvedor

Solicitar acesso de usuário, consultar a FAQ ou usar o Chatbot

Instituição Participante

Solicitar acesso de usuário, cadastrar uma nova instituição participante, consultar a FAQ ou usar o Chatbot

4.  Cada opção direciona para um formulário específico, no qual os campos obrigatórios devem ser preenchidos e o botão “enviar” acionado para concluir a abertura da solicitação.
    

![image-20261117-151528.png](images/image-20261117-151528.png)

**Prazo:** as credenciais de acesso são enviadas em até **5 dias úteis**. Com o acesso liberado, siga o caminho do Usuário Requisitante.

## **1.2 Usuário Requisitante**

Use este caminho se você já tem login no Service Desk, local ou via Diretório de Participantes.

1.  Acesse a [página de login do Service Desk](https://servicedesk.openfinancebrasil.org.br/). Clique em **Acessar via Diretório** ou informe seu usuário e senha locais.
    

![image-20261015-195710.png](images/image-20261015-195710.png)

2.  Após o login, você entra no **Portal do Usuário Final**. O Catálogo de Serviços mostra as categorias disponíveis: Chatbot, Requisições, Incidentes, Registro de Indisponibilidade, FAQ e Visão Supervisor.
    

![image-20261015-195759.png](images/image-20261015-195759.png)

3.  Navegue pelos cards até localizar a demanda desejada. Preencha o formulário com as informações solicitadas, observando que todos os campos obrigatórios são identificados por asterisco (\*), e clique em **Enviar**. Nos formulários em que o campo “Destinatário” não estiver disponível, informe o destinatário do chamado no título ou na descrição do ticket.
    

![image-20261117-151528.png](images/image-20261117-151528.png)

4.  Acompanhe o chamado na tabela **Meus Chamados**, na mesma tela do catálogo. Ao abrir o chamado por ela, você pode adicionar notas, incluir anexos ou encerrá-lo.
    

![image-20261015-200339.png](images/image-20261015-200339.png)

As notificações referentes ao andamento ou necessidade de interações são enviadas por e-mail durante toda a vida útil do chamado.

## **1.3 Usuário N2 ou N3**

Os usuários N2 e N3 são responsáveis pelo atendimento dos chamados registrados no Service Desk:

-   N2 (segundo nível): equipe de atendimento das instituições participantes, AOF e fornecedores que analisa e trata os chamados direcionados à sua fila de atendimento.
    
-   N3 (terceiro nível): equipe especializada da Associação Open Finance, que atua nas demandas que exigem análise técnica ou decisão da Estrutura.
    

Por padrão, esses usuários acessam o Portal do Administrador, ambiente destinado ao atendimento. Para registrar um novo chamado, é necessário alternar para o Portal do Usuário Final, conforme os passos abaixo.

1.  Acesse a [página de login do Service Desk](https://servicedesk.openfinancebrasil.org.br/) e entre via Diretório ou com usuário e senha locais.
    

![image-20261015-195710.png](images/image-20261015-195710.png)

2.  Após o login, será exibido o Dashboard, com a visão dos tickets das instituições às quais o usuário está vinculado. Para acessar o Portal do Usuário Final, clique sobre o seu **nome de usuário**, no canto superior direito da tela, e selecione a opção **Portal do usuário final**
    

![image-20261015-200615.png](images/image-20261015-200615.png)

3.  Siga os passos 2 a 4 do caminho do Usuário Requisitante para abrir e acompanhar o chamado.
    
4.  Para voltar ao atendimento, clique novamente no seu **nome de usuário** e em **Portal do Administrador**.
    

![image-20261015-200655.png](images/image-20261015-200655.png)

## **1.4 Abertura de Chamados via API**

A API permite que integrações abram chamados automaticamente. O usuário responsável pela integração precisa ter perfil N2.

1.  Solicite as credenciais de acesso à API no Portal do Service Desk através da opção “Gestão de cadastro > Solicitação de acesso > Service Desk”.
    

2.  Faça o login na API antes de qualquer requisição. A autenticação identifica quem está fazendo as chamadas.
    

3.  Na requisição de abertura, informe a categoria, o tipo de chamado, o template e os campos obrigatórios, como título e descrição.
    

4.  Antes de integrar, consulte a [FAQ do Service Desk](https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp) e a [documentação da API](https://openfinancebrasil.atlassian.net/wiki/x/yCoJAQ). Algumas categorias usam formulários próprios, com campos e templates específicos.
    

**Validação automática das aberturas de chamados via API**

Desde 28/11/2025, todo chamado aberto via API passa por duas verificações:

-   Campos obrigatórios: confere se algum campo obrigatório foi enviado em branco.
    

-   Conteúdo: confere se as informações seguem os padrões cadastrados na ferramenta.
    

Se houver campo em branco, informação incorreta ou fora do padrão:

-   O chamado volta automaticamente para o requisitante, com o status AGUARDANDO REQUISITANTE;
    

-   Os campos com problema são listados nas notas do chamado;
    

-   O requisitante e equipe de atendimento recebem e-mail a cada mudança de status.
    

Atenção: se o chamado não for atualizado pelo requisitante com as informações faltantes em até 5 dias úteis, ele é encerrado e arquivado. Para continuar o atendimento, é necessário abrir um novo chamado.

## **1.5 Boas práticas para a abertura de chamados**

-   **Escolha a categoria certa.** Ela define automaticamente o prazo de SLA, a fila de atendimento e o formulário exibido.
    
-   **Escreva um título objetivo e uma descrição completa.** Informe o que aconteceu, quando e qual o impacto.
    
-   **Anexe evidências**, como prints, logs ou arquivos que ajudem na análise.
    
-   **Responda quando o chamado estiver em AGUARDANDO REQUISITANTE.** Esse status indica que a equipe precisa de informações suas para continuar, e o SLA fica pausado até a sua resposta.
    
-   **Acompanhe pelo e-mail e pela tabela Meus Chamados.** Toda mudança de status é notificada por e-mail.
    

# **2\. Acompanhamento dos Chamados**

O acompanhamento é realizado pelo **Portal do Usuário Final**, na tabela **Meus Chamados**, disponível na mesma tela do Catálogo de Serviços.

1.  Acesse o Service Desk pelo Diretório de Participantes ou utilizando seu usuário e senha locais.
    
2.  Na tela do Catálogo de Serviços, localize a tabela **Meus Chamados**.
    

![image-20261015-200339.png](images/image-20261015-200339.png)

3.  Clique no chamado desejado para consultar os detalhes.
    
4.  Na tela do chamado, você poderá:
    
    -   **Adicionar notas:** responder às solicitações da equipe ou complementar as informações fornecidas;
        
    -   **Incluir anexos:** enviar prints, logs e outros arquivos que auxiliem na análise;
        
    -   **Encerrar o chamado:** finalizar o atendimento quando a demanda já estiver resolvida.
        

![chamado.png](images/chamado.png)

**Acesso para analistas N2 e N3:** por padrão, esses usuários acessam o Portal do Administrador. Para consultar os chamados que abriram, devem clicar no próprio nome de usuário, no canto superior direito, e selecionar **Portal do Usuário Final**.

![portal do user.png](images/portal%20do%20user.png)

# **2\. Envio de notificações**

O Service Desk realiza o envio automático de notificações por e-mail com o objetivo de manter os usuários envolvidos informados sobre as principais movimentações dos chamados durante todo o ciclo de atendimento.

As notificações são geradas a partir de interações realizadas no chamado, como criação, alteração de status, inclusão de notas e demais modificações salvas, sendo encaminhadas tanto para o usuário requisitante quanto para a equipe de atendimento responsável pelo chamado.

Além das notificações geradas por interações, existem regras específicas de encaminhamento que realizam o disparo automático de alertas conforme determinados cenários operacionais, auxiliando no acompanhamento dos prazos, na atuação das equipes e na comunicação com os requisitantes.

Notificação

Quem recebe

Cenário

Notificação N2 - 24 Horas

Equipe N2

Quando o chamado permanece há 1 dia sem interação da fila N2.

Notificação N2 - 16 Horas

Equipe N2

Quando o chamado permanece há 16 horas sem interação da fila N2.

Notificação N2 - 8 Horas

Equipe N2

Quando o chamado permanece há 8 horas sem interação da fila N2.

Notificação Requisitante - 72 Horas

Usuário Requisitante

Quando o chamado permanece há 3 dias aguardando retorno do requisitante.

Notificação Requisitante - 8 Horas

Usuário Requisitante

Quando o chamado permanece há 8 horas aguardando retorno do requisitante.

Regra de arquivamento 72 Horas

Usuário Requisitante

Quando o chamado é arquivado após 3 dias do encerramento.

Regra de notificação de arquivamento 48 Horas

Usuário Requisitante

Quando faltam 1 dia para o arquivamento do chamado.

Notificação Prazo de SLA - 48 Horas

Equipe N2

Quando faltam 2 dias para o vencimento do SLA do chamado.

Quando uma equipe de atendimento possui um e-mail de notificação cadastrado no Service Desk, os avisos são encaminhados exclusivamente para esse endereço. Caso não exista um e-mail de notificação configurado, o envio é realizado individualmente aos integrantes da equipe.

# 3\. Status dos chamados

O status indica a etapa em que o chamado se encontra e identifica quem deve realizar a próxima ação: o requisitante ou a equipe de atendimento.

Ao longo do atendimento, o status é atualizado conforme a evolução da demanda ou as interações realizadas pelo requisitante.

Alguns status pausam a contagem do SLA. Isso significa que o prazo deixa de correr enquanto o chamado permanecer nesses status. **A pausa não elimina atrasos anteriores:** se o chamado já estava vencido antes de entrar em um status de pausa, ele continuará sendo contabilizado como atrasado.

A seguir, consulte o significado dos status, as ações esperadas e seus impactos no SLA. A lista completa pode ser consultada em [Listagem de Status](https://openfinancebrasil.atlassian.net/wiki/spaces/DraftOF/pages/edit-v2/2256306895#2.--Listagem-de-Status).

## 3.1. Quando a ação depende do requisitante

Estes status indicam que a equipe precisa de uma interação ou validação do requisitante para dar continuidade ao atendimento.

Status

O que significa

O que fazer

Pausa o SLA?

AGUARDANDO REQUISITANTE

A equipe precisa de mais informações para continuar

Leia a última nota e responda adicionando uma nova nota

Sim

AGUARDANDO REQUISITANTE – VALIDAÇÃO DA IMPLEMENTAÇÃO

A correção foi aplicada e a equipe pede sua confirmação

Teste e informe através das notasse o problema foi resolvido

Sim

ATENDIMENTO ENCERRADO

A equipe registrou a solução

Confira a solução e, se o problema persistir, reabra o chamado em até 3 dias úteis

Não

**Atenção ao prazo de atualização:** chamados no status AGUARDANDO REQUISITANTE que não receberem atualização em até 5 dias úteis serão encerrados e arquivados. Após o arquivamento, não será possível reabrir o chamado, sendo necessário registrar uma nova solicitação.

## 3.2. Quando a ação depende da equipe de atendimento

Estes status representam as etapas de análise e tratamento realizadas pelas equipes responsáveis. Não exigem nenhuma ação do requisitante, a menos que haja uma solicitação de informações ou validação.

Etapa

Status

O que está acontecendo

Triagem (N1)

NOVO, EM ANÁLISE N1, EM ATENDIMENTO N1

O N1 confere a categoria e as informações e resolve o que for possível

Atendimento (N2)

ENCAMINHADO N2 ATENDIMENTO, EM ANÁLISE N2, EM ATENDIMENTO N2

A equipe responsável analisa e trata a demanda

Atendimento especializado (N3)

ENCAMINHADO N3 ATENDIMENTO, EM ANÁLISE N3, EM ATENDIMENTO N3

A equipe especializada da Associação está atuando

Retorno ao N1

ENCAMINHADO N1 ANÁLISE, ENCAMINHADO FVP ANÁLISE

O N2 devolveu o chamado ao N1 para complementar informações ou para encerrar

Desenvolvimento

AGUARDANDO IMPLEMENTAÇÃO N2, AGUARDANDO IMPLEMENTAÇÃO N3

A solução depende de desenvolvimento e já tem data prevista. No N2, o SLA pausa somente na categoria Solicitação de Melhorias.

## **3.3. Status gerados por ações do requisitante**

Algumas interações realizadas pelo requisitante atualizam automaticamente o status do chamado e sinalizam à equipe que é necessário retomar a análise.

Status

Quando acontece

ATUALIZADO PELO REQUISITANTE

O requisitante incluiu uma nota ou um anexo, e a equipe precisa analisar o chamado de novo

REABERTO PELO REQUISITANTE

O requisitante reabriu o chamado em até 3 dias úteis após o encerramento

ENCERRADO PELO REQUISITANTE

O requisitante encerrou o chamado

## 3.4. Status de encerramento

Os chamados podem ser encerrados por diferentes motivos. Consulte o significado de cada status:

Status

Significado

ATENDIMENTO ENCERRADO

Solução aplicada pela equipe de atendimento

ENCERRADO PELO REQUISITANTE

Chamado encerrado pelo próprio requisitante

CANCELADO

Chamado cancelado por ter sido aberto de forma indevida

MIGRADO PARA PLANO DE ADEQUAÇÃO

Chamado encerrado e transferido para um plano de adequação

**Reabertura e SLA:** quando um chamado encerrado é reaberto dentro do prazo permitido, o período em que permaneceu fechado não é contabilizado no SLA.

## 3.5. Status de processos específicos

Alguns processos possuem status próprios, que são apresentados somente quando o chamado está vinculado a uma dessas tratativas.

A tabela abaixo apresenta os status específicos e seus respectivos impactos na contagem do SLA.

Processo

Status

Pausa o SLA?

Monitoramento regulatório

ENCAMINHADO PARA OPERAÇÃO DE MONITORAMENTO

Sim

ENCAMINHADO PARA N3 OPERAÇÃO DE MONITORAMENTO

Sim

ENCAMINHADO PARA N3 ANÁLISE TÉCNICA

Sim

AGUARDANDO DADOS N3

Sim

Monitoramento de UX

AGUARDANDO VALIDAÇÃO DA NÃO CONFORMIDADE

Sim

EM CONTESTAÇÃO

Sim

EM VALIDAÇÃO DE EVIDÊNCIA

Sim

CORREÇÃO IMPLEMENTADA

Sim

IMPLEMENTADA SOLUÇÃO PARCIAL

Não

Testes da FVP Manual

AGUARDANDO REEXECUÇÃO/CONTESTAÇÃO

Sim

Gestão de Cadastro e FVP Manual

AGUARDANDO VALIDAÇÃO DA ESTRUTURA

Sim

Acesso ao SharePoint dos GTs

APROVAÇÃO CONCLUÍDA

Não

**Importante:** a pausa do SLA ocorre somente nos status identificados como "Sim". Nos status identificados como "Não", a contagem do prazo continua normalmente.

# **4\. Visão supervisor**

A Visão de Supervisor permite consultar os chamados abertos pelos demais usuários da mesma instituição participante. Para utilizar essa funcionalidade, é necessário solicitar previamente a habilitação da permissão de acesso.

**Importante:** a janela de Supervisor não é disponibilizada aos usuários que não possuem essa permissão habilitada. A solicitação de acesso deve ser realizada por meio de um chamado na categoria Requisições > Solicitação de Informações > Service Desk.

Após a habilitação da permissão, o acesso à Visão de Supervisor varia conforme o perfil do usuário no Service Desk. A seguir, são apresentados os procedimentos de acesso para usuários requisitantes e analistas de atendimento (N2/N3).

## 4.1 Acesso a visão supervisor: Usuário requisitante

1.  Acesse o Service Desk com suas credenciais através do diretório ou localmente.
    

![image-20261015-200822.png](images/image-20261015-200822.png)

2.  No Catálogo de Serviços, localize e selecione o _card_ **Visão Supervisor**
    

![image-20261015-195125.png](images/image-20261015-195125.png)

3.  Na janela de Supervisor, selecione a instituição requisitante e o(s) status que deseja consultar.
    
4.  Clique em **Filter** para aplicar os filtros selecionados e visualizar os chamados correspondentes.
    

![image-20261015-195336.png](images/image-20261015-195336.png)

## 4.2 Acesso a visão supervisor: Usuário N2 ou N3

1.  Acesse o Service Desk com suas credenciais através do diretório ou localmente.
    

![image-20261015-200913.png](images/image-20261015-200913.png)

2.  No canto superior direito da tela, clique no menu identificado pelo seu nome de usuário e selecione a opção **Portal do Usuário Final**.
    

![image-20261015-201033.png](images/image-20261015-201033.png)

3.  Após acessar o portal, siga as orientações descritas no item 2 do capitulo **4.1****.**
    

# **5.  Extração de Relatórios**

Os usuários N2 que possuem a permissão de **Visão de Supervisor** podem extrair relatórios dos chamados recebidos ou abertos pelos usuários da própria instituição participante, por meio do Portal do Administrador.

Para acessar o relatório, siga as orientações abaixo:

1.  Acesse o Service Desk com suas credenciais e entre no **Portal do Administrador**.
    

![image-20261015-200822.png](images/image-20261015-200822.png)

2.  No menu superior, acesse **Relatórios > Todos os Registros**.
    

![image-20261015-201632.png](images/image-20261015-201632.png)

3.  Na tela de relatórios, clique nas opções disponíveis.
    

![image-20261015-201802.png](images/image-20261015-201802.png)

4.  Na tela do relatório, configure os filtros desejados, se necessário, e clique em **Salvar**. Em seguida, selecione **Run Report** para gerar o relatório conforme os critérios definidos.
    

![image-20261015-202038.png](images/image-20261015-202038.png)
