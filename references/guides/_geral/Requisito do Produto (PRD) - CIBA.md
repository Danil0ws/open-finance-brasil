# Requisito do Produto (PRD) - CIBA

none

# **1\. Introdução**

Este documento descreve o Product Requirements Document (PRD) para a implementação do **fluxo CIBA (Client Initiated Backchannel Authentication)** no contexto do Open Finance Brasil. O CIBA é o mecanismo de autorização **sem redirecionamento** que permite à instituição iniciadora/receptora disparar a autenticação do cliente por canal desacoplado (backchannel), eliminando a necessidade de redirecionar o usuário para o ambiente da detentora/transmissora.

O objetivo deste PRD é consolidar, de forma clara e organizada, o problema a ser resolvido, o contexto regulatório e técnico, e a solução proposta, servindo como base para a documentação formal de produto e para a orientação das equipes de arquitetura, engenharia e conformidade.

## **1.1 Contexto**

O Open Finance Brasil é um ecossistema regulado em que instituições participantes compartilham dados e serviços mediante **consentimento explícito do cliente**. O modelo atual de autorização predominante é o Hybrid Flow, que redireciona o cliente para o ambiente da instituição detentora/transmissora para autenticação e aprovação.

Esse redirecionamento, embora funcional, apresenta limitações conhecidas, especialmente em dispositivos móveis, onde a troca de contexto entre aplicações pode quebrar a sessão, resultar em perda de estado e gerar experiência de usuário fragmentada. Em cenários de Pessoa Jurídica (PJ) com múltiplas alçadas de aprovação, o redirecionamento sequencial se torna inviável, pois cada aprovador precisaria acessar o sistema da Transmissora de forma independente, sem garantia de continuidade do fluxo.

## **1.2 Problema**

O modelo de autenticação baseado em redirecionamento apresenta limitações estruturais que comprometem a conclusão das jornadas e tornam inviáveis determinados cenários operacionais. Esse modelo exige que a autenticação ocorra no mesmo dispositivo e contexto em que a operação foi iniciada, exigindo continuidade entre aplicações e preservação do estado até a finalização. Na prática, essa dependência revela-se frágil diante de falhas de redirecionamento entre apps, perda de sessão em webviews e comportamentos inconsistentes em dispositivos Android (por exemplo, múltiplos perfis ou pasta segura).

Essas fragilidades resultam em interrupções do fluxo - abandono, duplicidade de tentativas ou incerteza quanto ao estado da operação - afetando negativamente a conversão e a experiência do usuário. O CIBA resolve diretamente essas limitações ao separar a solicitação de compartilhamento de dados da sua aprovação, permitindo fluxos assíncronos e out-of-band que reduzem falhas relacionadas ao redirecionamento e oferecem mecanismos mais robustos para retomada.

## **1.3 Solução**

Propõe-se a implementação do fluxo CIBA com comunicação via backchannel, permitindo a separação entre a etapa de solicitação do compartilhamento de dados e a etapa de aprovação.

Nesse modelo, a operação pode ser iniciada em um dispositivo ou sistema de consumo, enquanto a aprovação ocorre no dispositivo confiável do usuário. Isso elimina a dependência do redirecionamento no mesmo contexto e reduz falhas associadas à continuidade da jornada.

A instituição receptora inicia a requisição via backend, enquanto a instituição transmissora notifica o usuário e viabiliza a autenticação e aprovação fora do fluxo original. A jornada passa a ser assíncrona, resiliente e passível de retomada.

A solução contempla cenários de erro e abandono, mantendo jornadas não concluídas como pendentes e permitindo sua retomada por diferentes pontos de entrada, seja por notificação ou acesso direto aos aplicativos. Também reduz a dependência exclusiva de notificações, garantindo que o usuário consiga concluir o processo mesmo sem interação com push.

Além disso, prevê o tratamento de duplicidade, identificando solicitações já existentes e direcionando o usuário para a conclusão do fluxo pendente. A experiência é complementada com indicação de progresso e definição de prazo para conclusão, como a janela de 24 horas.

Com isso, o CIBA atua como um mecanismo de resiliência da jornada, reduzindo falhas operacionais e aumentando a taxa de sucesso.

# **2\. Escopo**

### **2.1 In Scope (No Escopo)**

Estão dentro do escopo desta iniciativa:

-   Fluxo de autenticação desacoplada para **Pessoa Física (PF)** e **Pessoa Jurídica (PJ)**.
    
-   Suporte a **múltiplos aprovadores** para PJ, com orquestração interna pela Transmissora e manutenção de estado único de consentimento.
    
-   Mecanismos de entrega de notificação: **Ping** (obrigatório, com notificação HTTPS POST assinada via JWS) e **Poll** (fallback).
    
-   **Renovação de consentimento** sem redirecionamento, reutilizando o fluxo CIBA para refresh de autorizações expiradas.
    
-   Disponibilização de endpoint de **backchannel de autenticação** (/bc-authorize) conforme especificação OIDF.
    
-   Endpoint de **notificação de status** (/cb) para recebimento de eventos assíncronos da Transmissora.
    
-   **Área de aprovações pendentes** no aplicativo da Transmissora.
    

### **2.2 Out of Scope (Fora do Escopo)**

Não estão no escopo desta iniciativa:

-   Alteração nas APIs de recursos (apenas a camada de autenticação/consentimento é afetada).
    

# **3\. Fluxos e Funcionalidades**

## **3.1 Papéis na Jornada**

A jornada desacoplada envolver até três papéis principais:

**Papel**

**Descrição**

**Exemplo**

**Operador Solicitante**

Pessoa que inicia a requisição de consentimento na Receptora.

Usuário da Organização A

**Operador Aprovador**

Pessoa (PF ou representante de PJ) que autêntica e autoriza o consentimento no canal digital da Transmissora.

Usuário logado no canal digital da Organização B

**Operador de Dados**

Pessoa que detém poderes para aprovação de recursos junto a transmissora (aplicado em casos de Múltiplas Alçadas).

Usuário logado no canal digital da Organização B

**Ponto Importante:** O protocolo CIBA viabiliza o desacoplamento de papéis operacionais. No segmento **Pessoa Física (PF)**, as funções de Solicitante, Aprovador e Operador de Dados são **obrigatoriamente centralizadas em um único ator**. Já no segmento **Pessoa Jurídica (PJ)**, o protocolo permite mas não obriga a segregação dessas funções, **admitindo operadores distintos para cada etapa do fluxo**.

## **3.2 Obrigatoriedade**

No que refere-se implementação e oferta do protocolo CIBA, as regras de implantação são as seguintes:

**Perfil da instituição**

**Obrigação CIBA**

**Observação**

Transmissoras

**Obrigatório**

As instituições transmissoras devem assegurar a **coexistência e alta disponibilidade** dos protocolos Hybrid Flow e CIBA

Receptoras para público PF ou PJ

**Opcional**

-   A instituição receptora poderá orquestrar a jornada de consentimento conforme critérios de UX e estratégia de negócio.
    
-   Sob a perspectiva de tolerância a falhas, as instituições receptoras possuem autonomia para realizar a alternância dinâmica de protocolos (fallback).
    
-   Seleção de múltiplas instituições (Limite possível até 5 instituições), implementação opcional, mas caso a receptora opte por essa solução, a jornada deverá ser obrigatoriamente por meio do protocolo CIBA.
    

## **3.3 Fluxo Principal (CIBA) e Máquina de Estados Combinada**

O fluxo CIBA deve estar rigorosamente alinhado ao ciclo de vida do consentimento definido pelo Open Finance Brasil. Abaixo, descrevemos a correlação de estados entre a API de Consentimento e o protocolo CIBA, garantindo rastreabilidade e consistência transacional.

**Etapa**

**Ação**

**Estado do Consentimento (OFB)**

**Status CIBA (auth\_req\_id)**

**Descrição**

1

Receptora POST /consents

AWAITING\_AUTHORISATION

N/A

Consentimento criado, aguardando autorização.

2

Receptora POST /bc-authorize

AWAITING\_AUTHORISATION

auth\_req\_id emitido com TTL

Requisição CIBA enviada para Transmissora.

3

Transmissora notifica o aprovador em até 20s para clientes PF ou PJ sócio único ou MEI e em até 60s para demais clientes PJ após a receptora enviar a chamada descrita na etapa 2 em 95% das chamadas mensais

AWAITING\_AUTHORISATION

authorization\_pending

Usuário recebe notificação, mas ainda não respondeu.

4a

Aprovador logado no canal digital da Transmissora aprova o consentimento

AUTHORISED

success

Consentimento aprovado; receptora pode trocar auth\_req\_id por token via /token.

4b

Aprovador rejeita ou TTL expira

REJECTED

access\_denied ou expired\_token

Consentimento negado ou expirado; fluxo encerrado.

## **3.4 Modos de Entrega: Ping vs. Poll**

O padrão CIBA adotado no Open Finance Brasil deve priorizar o modo **Ping** e utilizar o modo **Poll** **exclusivamente como fallback**.

### 3.4.1 Modo Ping (Obrigatório)

No modo Ping, a Transmissora, assim que detecta a conclusão da autorização (aprovação ou rejeição), envia uma notificação HTTPS POST para o endpoint _/cb_ previamente registrado pela Receptora no Diretório de Participantes (campo técnico para DCR é o backchannel\_client\_notification\_endpoint, já no diretório o campo é “TBD”).

**Requisitos do modo Ping:**

-   A notificação deve ser enviada em até 5 segundos após a decisão do usuário.
    
-   O endpoint da Receptora deve responder com HTTP 204 (No Content) em caso de recebimento bem-sucedido.
    
-   Em caso de falha de entrega (timeout ou HTTP 5xx), a Transmissora deve tentar reenviar a notificação por até 2 vezes conforme documentação de segurança com intervalos entre tentativas. Após esgotar as tentativas, a Receptora deve recorrer ao modo Poll para obter o status.
    

### 3.4.2 Modo Poll (Fallback)

#### Visão geral

O Modo Poll é o mecanismo de fallback do fluxo CIBA no Open Finance Brasil. O padrão adotado pelo ecossistema (CIBA-BR) prioriza o modo Ping como forma principal de entrega da notificação de autorização; o polling é utilizado exclusivamente como fallback, em cenários de exceção em que a Receptora não consegue receber a notificação Ping.

#### Quando o Modo Poll é acionado (fallback)

A Receptora recorre ao Modo Poll nas seguintes situações:

1.  Falha de entrega da notificação Ping: a Transmissora tenta reenviar a notificação Ping até 2 vezes. Esgotadas as tentativas, a Receptora poderá recorrer ao Modo Poll para obter o status.
    
2.  Cenários de exceção em que a Receptora não consegue receber a notificação Ping (ex.: endpoint `/cb` indisponível, rede, etc.).
    

#### Responsabilidades por casa

**Instituição**

**Responsabilidade**

Receptora

Registrar o endpoint `/cb` no Diretório, receber notificações Ping (respondendo HTTP 204), e recorrer ao Poll como fallback

Transmissora

Enviar a notificação Ping (HTTPS POST assinada via JWS) e expor o endpoint `/token` para o polling de fallback

#### Fluxo detalhado de implementação (Modo Poll como fallback)

##### Passo 1 — Receptora consulta o status do consentimento

A Receptora deve primeiramente consultar o status do consentimento via API de Consentimento do Open Finance (`GET /consents/{consentId}`).

Critério de gatilho: o polling no `/token` só deve ser iniciado quando o status do consentimento mudar de `AWAITING_AUTHORISATION` para `AUTHORISED`.

##### Passo 2 — Receptora obtém o `auth_req_id`

O `auth_req_id` é retornado na resposta do Backchannel Authentication Endpoint (`/bc-authorize`). A Receptora deve armazenar e associar esse `auth_req_id` ao `consentId` correspondente.

##### Passo 3 — Receptora faz polling no endpoint `/token`

Uma vez confirmado o status `AUTHORISED`, a Receptora chama o endpoint `/token` da Transmissora:

**Código**

wide4000true

Parâmetros obrigatórios:

-   `grant_type`: `urn:openid:params:grant-type:ciba` (fixo).
    
-   `auth_req_id`: o identificador recebido da Transmissora.
    

##### Passo 4 — Transmissora responde ao polling

-   Enquanto o cliente não autorizar: a Transmissora retorna HTTP 403 com erro `authorization_pending` (ou `slow_down`, se a Receptora fizer polling rápido demais).
    
-   Quando o cliente autorizar: a Transmissora retorna HTTP 200 com `access_token`, `id_token` e `refresh_token`.
    

##### Passo 5 — Receptora prossegue com o fluxo

Após receber os tokens, a Receptora prossegue com o fluxo padrão (consulta de dados), usando o `access_token` obtido.

# **4\. Requisitos Funcionais**

**ID**

**Requisito**

**RF-01**

A Receptora deve ser capaz de iniciar uma requisição CIBA enviando um JWT assinado para o endpoint _/bc-authorize_ da Transmissora, contendo as _claims_ exigidas pelo perfil CIBA.

**RF-02**

A Transmissora deve validar o Signed Request Object (assinatura, expiração, issuer) e, em caso de sucesso, retornar um _auth\_req\_id_ com TTL configurável.

**RF-03**

A Transmissora deve **disparar uma notificação** para todos os aprovadores em até 20s para clientes PF ou PJ sócio único ou MEI e em até 60s para demais clientes PJ contendo informações claras sobre a requisição de consentimento em 95% das chamadas mensais.

**RF-04**

O aprovador deve poder visualizar os detalhes do consentimento (escopo, vigência, compartilhamento de dados, solicitante) e autorizar ou rejeitar a requisição diretamente no canal digital da Transmissora, sem redirecionamento.

**RF-05**

A Receptora deve implementar o modo Ping, registrando um endpoint _/cb_ no Diretório de Participantes, capaz de receber notificações JWS assinadas e responder com HTTP 204.

**RF-06**

A Receptora deve implementar o modo Poll como fallback, respeitando as regras descritas na **sessão 3.4.2** deste documento

**RF-07**

A Receptora deve consumir o endpoint /token com _grant\_type=urn:openid:params:grant-type:ciba_ para obter o token de acesso e o _refresh token_ após autorização bem-sucedida.

**RF-08**

O fluxo de extensão do consentimento deve seguir os mecanismos atuais estabelecidos ver documentação consentimento.

**RF-09**

A Transmissora deve disponibilizar uma área de "Aprovações Pendentes" dentro do canal digital, onde o cliente possa visualizar e autorizar requisições pendentes.

# **5\. Requisitos não Funcionais**

Os requisitos abaixo seguem o perfil CIBA do Open Finance Brasil, que por sua vez adota as especificações da OpenID Foundation. O não cumprimento destes requisitos inviabiliza a certificação da instituição.

**ID**

**Requisito**

RNF-01

**Autenticação do Cliente:** Todas as requisições ao endpoint /backchannel devem ser autenticadas via mTLS com certificados ICP-Brasil e via private\_key\_jwt.

RNF-02

**Requisições Assinadas:** O payload enviado ao endpoint _/bc-authorize_ deve ser um JWT assinado (JWS) pela Receptora.

RNF-03

**Para usuários PF e PJ:** É vedada a utilização do protocolo CIBA durante o processo de onboarding, inclusive como mecanismo de fallback.

Previamente ao envio de qualquer solicitação CIBA, a instituição receptora deve assegurar que o cliente tenha sido submetido a um processo de identificação qualificada, em conformidade com a regulamentação aplicável, capaz de estabelecer, com elevado grau de confiança, a correspondência entre a identidade declarada e a pessoa que inicia a jornada.

A identificação deve ser baseada em evidências verificáveis, suficientes e confiáveis, proporcionais ao risco e ao contexto da interação. Podem ser utilizados mecanismos criptográficos, biométricos, credenciais previamente vinculadas ao cliente ou combinações de fatores independentes, desde que assegurados nível equivalente de confiança e rastreabilidade.

A mera validação de dados cadastrais, a indicação isolada de CPF ou CNPJ ou o uso de informações públicas não são suficientes para comprovar a identidade do cliente. Cabe exclusivamente à instituição receptora garantir que a identificação qualificada tenha sido concluída antes da execução do CIBA.

OBS: no que tange a operadores e as regras é possível verificar na seção 3.1 Papeis na jornada

RNF-04

As respostas do endpoint /token deve seguir os padrões FAPI.

RNF-05

**Latência:** Segundo a IN615 todos os endpoints de segurança incluindo os endpoints _/bc-authorize, /cb e /token_ são definidos como endpoints de alta frequencia de atualização.

RNF-06

**Disponibilidade:** Em linha com a IN615 os endpoints de segurança incluindo os endpoints _/bc-authorize, /cb e /token_ devem seguir a mesma disponibilidade descrita.

RNF-07

**Logs e Auditoria:** Todas as transações CIBA (requisição, notificação, polling, emissão de token) devem ser registradas em logs imutáveis com carimbo de tempo, permitindo auditoria retrospectiva por pelo menos 5 anos.

# **6\. Regras de Negócio Globais**

Esta seção consolida as regras operacionais que garantem a integridade e a continuidade do fluxo CIBA.

## 6.1 Fluxo com diferentes operadores

Para a solicitação do consentimento utilizando o protocolo CIBA dentro do Open Finance Brasil, fica convencionado que:

-   Para solicitações do compartilhamento de dados para o público PF o operador solicitante (no canal digital da receptora) deverá ser o mesmo operador aprovador (no canal digital da transmissora).
    
-   Para solicitações de compartilhamento de dados no segmento PJ, o desacoplamento entre os operadores é opcional, permitindo que a identidade do Operador Solicitante (na Instituição Receptora) seja distinta da do Operador Aprovador (na Instituição Transmissora) e, em cenários de múltiplas alçadas, distinta também do Operador de Dados que autoriza os recursos no canal digital da Transmissora.
    

**Pontos Importantes:**

-   Quando o pedido de compartilhamento for solicitado pelo público PJ como há possibilidade de desacoplamento de operadores os mesmos devem ser logados nos canais digitais das respectivas instituições para realizar as ações necessárias;
    

-   Caso o pedido de compartilhamento for solicitado através do processo de onboarding de novo usuário na receptora para o público PJ, a mesma deverá validar a documentação necessária que vincule aquele novo usuário a empresa PJ antes de permitir o processo de compartilhamento de dados.
    

## 6.2 Expiração e Timeouts

**Parâmetro**

**Valor Padrão**

**Observação**

TTL do auth\_req\_id

24 horas

De acordo com o SLA estabelecido para o compartilhamento de dados.

Tempo máximo para conclusão da autorização

TTL do auth\_req\_id

Após expirar, o consentimento transiciona para REJECTED.

Timeout de ping notification

5 segundos

Se não houver sucesso na chamada de callback, o ping é reenviado (até 2 tentativas).

# **7\. Métricas de Sucesso**

**Métrica**

**Definição**

Taxa de conversão PF

Percentual de requisições CIBA ou Hybridflow para PF que resultam em consentimento autorizado.

Taxa de conversão PJ

Percentual de requisições CIBA ou Hybridflow para PJ que resultam em consentimento autorizado.

Taxa de conversão pelo fallback

Percentual de requisições que passaram pelo processo de fallback para o publico PF ou PJ que resultam em consentimento autorizado.

Tempo médio de aprovação PF

Tempo entre o envio da requisição CIBA para PF e a obtenção do status success.

Tempo médio de aprovação PJ

Tempo entre o envio da requisição CIBA para PJ e a obtenção do status success.

Taxa de sucesso do modo Ping

Percentual de notificações Ping entregues com sucesso na primeira tentativa.

Quantidade de uso do poll mode para CIBA

Quantidade de chamadas no /token onde o status ainda era authorization\_pending

Quantidade de consentimentos por natureza jurídica (público PJ)

Quantidade de consentimentos gerado por cada natureza jurídica

# **8\. Riscos e Dependências**

**Risco / Dependência**

**Descrição**

**Mitigação**

**Engajamento com a notificação**

Usuários podem desabilitar notificações, ou ignorá-las reduzindo a efetividade delas.

Implementar área de gestão com informações claras e padronizadas detalhadas no guia de UX.

**Dependência do Diretório dos Participantes**

O registro de endpoints de callback(/cb) depende do Diretório; atrasos podem impactar o rollout.

Definição em cronograma para registro no Diretório dos Participantes.

# **9\. Glossário**

-   **API:** Interface de Programação de Aplicações.
    
-   **BCB:** Banco Central do Brasil.
    
-   **GT:** Grupo de Trabalho.
    
-   **OFB:** Open Finance Brasil.
    
-   **PRD:** Documento de Requisitos de Produto.
    
-   **CIBA:** Client-Initiated Backchannel Authentication – protocolo OIDF que permite autenticação desacoplada sem redirecionamento.
    
-   **Receptora:** Instituição que solicita o consentimento e recebe os dados do cliente.
    
-   **Transmissora:** Instituição que detém os dados do cliente e realiza a autenticação/autorização.
    
-   **auth\_req\_id:** Identificador único da requisição CIBA, retornado pelo endpoint /bc-authorize.
    
-   **Signed Request Object:** JWT assinado (JWS) contendo os parâmetros da requisição de autorização.
    
-   **mTLS:** Mutual TLS – autenticação de duas vias entre cliente e servidor usando certificados.
    
-   **TTL:** Time-to-Live – tempo máximo de vida do auth\_req\_id.
