# Guia de Atendimento de Chamados

none

# 1\. Guia de Atendimento de Tickets

Este guia reúne as orientações e os procedimentos necessários para a atuação das equipes no Service Desk do Open Finance Brasil.

As instituições participantes podem contar com equipes próprias de N2, responsáveis por realizar o atendimento dos chamados direcionados às suas respectivas filas. Dessa forma, cada equipe deve acompanhar as demandas recebidas, realizar as análises necessárias e conduzir as tratativas até sua conclusão, observando os prazos e procedimentos estabelecidos.

O objetivo deste guia é padronizar as atividades de atendimento, orientar a condução dos chamados e apoiar a execução dos processos operacionais, desde o recebimento e a análise das demandas até o encaminhamento, acompanhamento e encerramento.

# 2\. Processo de atendimento

## 2.1. Iniciando o Atendimento

Após o encaminhamento do ticket à equipe N2, o responsável deverá consultar as informações disponibilizadas, a fim de compreender a solicitação e subsidiar sua tratativa.

1.  Após o recebimento do ticket pela equipe N2, clicar na caixa de **Status** para abrir a lista e atualizar seu status para **EM ATENDIMENTO N2**, formalizando o início da tratativa na ferramenta.
    

**Obs:** Utilize o status **EM ANÁLISE N2** para os tickets que não possuem uma tratativa imediata.  

2.  Selecione o nome da pessoa que irá atender o ticket clicando na caixa **Especialista atribuído** para abrir a lista com as opções.
    

  

3.  Clique em **Aplicar** ou **Salvar** para salvar as alterações.
    

 ![image-20261105-174244.png](images/image-20261105-174244.png) panel\_c1:info:atlassian-info#B3D4FFwide1800

**Ponto Importante:** Durante o atendimento, caso o analista identifique a necessidade de reclassificar o ticket para “Erros de desconformidade na implementação” ou “Demais erros” e/ou o Prazo de SLA, ele deve solicitar a “Reclassificação”, se precisar se comunicar com o N1 ele deve utilizar a aba “Atividades”, exceto se a alteração ocorrer no momento de alteração para o status “[Aguardando implementação N2](https://openfinancebrasil.atlassian.net/wiki/x/AwBiDg)”.

**Obs:** Caso o analista N2 das **filas da ESTRUTURA** identifique que o ticket deve ser direcionado para outra equipe (N2 ou N3), ele deve utilizar o status "Encaminhado N2 Atendimento" ou "Encaminhado N3 Atendimento" e na "Equipe de Atendimento" selecionar a equipe que será direcionado o ticket N2 ou N3

## 2.2. Solicitação de novas informações

Após iniciar o atendimento do ticket, caso o responsável identifique a necessidade de pedir novas informações ao requisitante, ele deve:

1.  Alterar  o status para **ENCAMINHADO N1 ANÁLISE**
    

2.  No campo **Notas** incluir quais informações precisam ser solicitadas ao requisitante.
    

3.  Clique em **Salvar** para salvar as alterações
    

![A interface mostra um chamado de suporte com status em aberto e campos de atendimento.](images/95940808-5b69-4a5d-9cad-6a0c294da8cb.png)panel\_c1:info:atlassian-info#B3D4FFwide1800

**Ponto Importante:** Existem três diferentes status “aguardando requisitante”.

-   **AGUARDANDO REQUISITANTE** - O SLA é pausado. É utilizado para solicitar informações/evidencias ao requisitante para tratamento/andamento dos tickets.
    
-   **AGUARDANDO REQUISITANTE – VALIDAÇÃO DA IMPLEMENTAÇÃO** \- O SLA é pausado. É utilizado após uma implementação feita pelo N2, ou seja, quando um ticket passou em algum momento no status “AGUARDANDO IMPLEMENTAÇÃO N2”. 

4.  O N1 irá alterar o status para **AGUARDANDO REQUISITANTE**.
    

5.  O Analista N2 deverá aguardar o retorno das informações atualizadas pelo requisitante.
    

![a072f821-668c-4532-bad6-81d4b52e6d64.png](images/a072f821-668c-4532-bad6-81d4b52e6d64.png)panel\_c1wide1800

**Ponto importante:** Se o ticket ficar em um dos 2 status **AGUARDANDO REQUISITANTE** por mais de 5 dias úteis sem interação do requisitante, o ticket será encerrado automaticamente, não sendo necessária a ação por parte da equipe N2. 

Após a atualização do Requisitante:

6.  O ticket retornará para o N2 no status **ATUALIZADO PELO REQUISITANTE** ou **ENCAMINHADO N2 ATENDIMENTO**
    

7.  O analista deve verificar os campos **Notas** e **Anexo**  se as informações foram fornecidas pelo requisitante.
    

![8a2b5c9c-91e9-4d08-b057-d3ed75e356f3.png](images/8a2b5c9c-91e9-4d08-b057-d3ed75e356f3.png)panel\_c1:info:atlassian-info#B3D4FFwide1800

Inicie o atendimento do ticket alterando o status para **EM ATENDIMENTO N2 (**[Inicio do Atendimento](https://openfinancebrasil.atlassian.net/wiki/spaces/DTO/pages/232620233))

## 2.3. Reclassificação e Alteração do prazo de SLA

**a)** Para solicitar a reclassificação e alteração do SLA utilize a aba **Atividades**.  
**b)** Para o Ticket poder ser reclassificado para "**Demais erros**" deverá ser informado qual aspecto não estava previsto na documentação, os trechos divergentes da documentação ou o motivo de eventual ambiguidade na documentação.

![A service ticket interface displays status details and recent activity logs.](images/be3572f2-c01a-4311-a2c5-9e4d790f391c.png)

**Importante!**

A aba **Atividades** é utilizada para comunicação entre as equipes de N1, N2 e N3. No campo de Atividades, deverão ser adicionadas informações pertinentes apenas a outra equipe de atendimento

![A software interface shows service request 31172 with active status and zero recent activities.](images/7be83283-7c00-4885-ad50-0b5d6f1e853c.png)

## 2.4. Desenvolvimento e validação de correções

Se, após iniciar o atendimento, identificar que para solução do ticket necessita de um **desenvolvimento**, ele deve:

### 2.4.1. Início do desenvolvimento

1.  Alterar  o status para **AGUARDANDO IMPLEMENTAÇÃO N2.**
    

  

2.  Será disponibilizado um novo campo **Data Prevista para Implementação**.
    

Clique para aparecer o **calendário** e insira a data prevista para implementação.  

3.  Clique “+Novo” para inserir uma **Nota** informando os requisitos para Reclassificação e/ou alteração do Prazo de SLA.
    

 ![A interface do Open Finance mostra um chamado com status aguardando implementacao N2 e uma nota.](images/3e2f0d72-3f54-4b0e-a1cc-c97234c45dc3.png) 4.  Se a data definida para Implementação da correção for posterior ao **Prazo de SLA** irá aparecer uma janela para justificar e informar os requisitos para alteração do Prazo do SLA e/ou Reclassificação do ticket.
    

Se a data definida para Implementação da correção for anterior ao Prazo de SLA seguir para tópico **2.4.2. Após implementação**  ![O sistema exibe um alerta sobre o prazo de SLA e um campo de justificativa.](images/6ec1c004-20f2-48a8-bab0-82c0883f748b.png)  

5.  Após o preenchimento da justificativa dos requisitos para alteração do Prazo de SLA ou Reclassificação do ticket na janela o status passa automaticamente para **ENCAMINHADO N1 ANÁLISE** e na aba **Atividades** aparece a justificativa dada pelo N2.
    

  

![A software interface displays ticket details and analytics with one active request.](images/69b04805-c3cc-4840-996e-8d5df3e93edc.png)

6.  Após a análise e validação da justificativa dos requisitos para alteração do Prazo de SLA ou Reclassificação do ticket pelo N1 o status volta para **AGUARDANDO IMPLEMENTAÇÃO N2** e o ticket deverá ser mantido ativo neste status até que a solução seja implementada.
    

  

A data deve ser atualizada sempre que estiver **no passado** e/ou houver replanejamento.

![O sistema exibe o incidente Teste Guia de Atendimento com status aguardando implementacao.](images/c7e71b5d-dbc3-4925-80f6-a7908df9490d.png)panel\_c1:info:atlassian-info#B3D4FFwide1800

**Ponto importante:** O Banco Central do Brasil poderá estabelecer prazos diferenciados para sua correção em virtude de análise quanto ao esforço requerido e ao impacto para o cidadão.

* * *

### **2.4.2. Após implementação**

Após a implementação da correção, o analista N2 poderá solicitar a validação ao requisitante ou encerrar o ticket. Para isso deve-se seguir o passo a passo abaixo:

1.  Alterar o status para **ENCAMINHADO N1 ANÁLISE**.
    

  

2.  No campo **Notas** deve ser solicitada a validação da implementação e incluídas eventuais orientações ao requisitante.
    

  

3.  Clique em **Salvar** para salvar as alterações.  ![A software interface displays incident details with a status dropdown menu and user notes.](images/d20a9f80-5122-40e1-ab2d-92acb96622c3.png)  panel\_c1:info:atlassian-info#B3D4FFwide1800

**Ponto importante:** Neste cenário de validação, o N1 irá alterar o status para **AGUARDANDO REQUISITANTE – VALIDAÇÃO DA IMPLEMENTAÇÃO**.

4.  Após alteração do status no N1 para “**Aguardando Requisitante – Validação da Implementação**”, o requisitante irá interagir no ticket podendo “**Adicionar nota**” ou **“Fechar ticket**”
    

5.  Após o retorno do ticket, para o N2 o status será **ATUALIZADO PELO REQUISITANTE** ou **ENCERRADO PELO REQUISITANTE**
    

  

![image-20231207-181436.png](images/image-20231207-181436.png)panel\_c1:info:atlassian-info#B3D4FFwide1800

Inicie o atendimento do ticket alterando o status para **EM ATENDIMENTO N2** **(**[Inicio do Atendimento](https://openfinancebrasil.atlassian.net/wiki/spaces/DTO/pages/232620233)**).**

panel\_c1:info:atlassian-info#B3D4FFwide1800

**Ponto importante:** o SLA é pausado e se o ticket ficar em “**Aguardando Requisitante – Validação da Implementação**” por mais de 5 dias úteis sem interação do requisitante, será encerrado automaticamente, não sendo necessária a ação por parte da equipe N2.

## 2.5. Registro da Solução e encerramento do ticket

1.  Encontrando a solução, vá para aba **Solução** para finalizar o atendimento do ticket.
    
2.  Altere o status para **ATENDIMENTO ENCERRADO**.
    
3.  Selecione a **Equipe solucionadora.**
    

4.  No campo de **Solução**, insira as informações com riqueza de detalhes, apresentando causa-raiz, e sempre que possível, o processo que foi executado para chegar ao resultado.
    
5.  Deve ser informado se o conteúdo da reclamação é procedente ou não.
    
6.  Clique em **Salvar** para salvar as alterações.
    

Após salvar as alterações é registrada automaticamente a data e horário em que o ticket foi encerrado.

 ![image-20261105-180313.png](images/image-20261105-180313.png) 

## 2.6. Consulta de histórico

Para consultar o histórico do ticket:

1.  Clique na aba de “**Histórico”** para conferir as interações do ticket.
    

  

2.  Verifique os detalhes das interações na tabela.
    

3.  Clique no texto da coluna **Alterar** para verificar a “fotografia” do ticket da alteração realizada.
    

![O sistema Openfinance exibe detalhes da solicitacao de servico trinta um mil cento e setenta e dois.](images/ef824590-fa6a-4aa0-a103-7e518b9f1bec.png)

## 2.7. Reabertura pelo Requisitante

Após o ticket ser encerrado, o requisitante possui até **3 dias úteis para reabrir** o ticket.

1.  Caso o ticket seja reaberto pelo requisitante, ele estará disponível na fila de atendimento com o status **REABERTO PELO REQUISITANTE** ou **ENCAMINHADO N2 ATENDIMENTO**.
    

2.  Observe que a Data de encerramento estará vazia.
    

3.  No campo **Notas** deverá ter o motivo da reabertura do ticket.
    

![O sistema Open Finance exibe detalhes de um incidente reaberto pelo requisitante.](images/f4650d89-1633-4927-beba-7a354184f676.png)panel\_c1:info:atlassian-info#B3D4FFwide1800

Inicie o atendimento do ticket alterando o status para **EM ATENDIMENTO N2 (**[Inicio do Atendimento](https://openfinancebrasil.atlassian.net/wiki/spaces/DTO/pages/232620233)**).**
