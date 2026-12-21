# Especificação API Service Desk

12falsenonelisttrue

# **1.  Introdução API Service Desk (SysAid)**

Toda documentação do SysAid deve ser conferida através da FAQ no Portal do Service Desk, na categoria “API SysAid > API”, onde você poderá conferir alguns tópicos como:

-   Introdução: Você terá acesso as URLs, informações gerais sobre a API, fluxo de atendimento e documentação completa da ferramenta SysAid.
    
-   Requisições: Todas a requisições padrões da ferramenta, com foco no fluxo de atendimento do Service Desk Open Finance.
    
-   Tabelas: Tabelas com todos os status de atendimento utilizados na ferramenta e diversos campos para parametrização das requisições.
    
-   Formulários Customizados: Diversas categorias no Service Desk Open Finance possuem campos e formulários customizados para atenderem a demandas específicas, toda informação referente a eles pode ser encontrada neste tópico.
    

Após familiarizar-se com a documentação acima, o ambiente de **Sandbox (homologação)** deve ser utilizado para início dos testes. Será necessário um usuário N2 para consumo da API do SysAid. Este que deve ser solicitado no Portal de Service Desk na categoria de “Solicitação de Acessos > Service Desk > Cadastro de Equipe Nível N2”.

 Durante os testes, caso seja necessário a interação da Equipe N1 do Service Desk para o direcionamento dos tickets abertos ou qualquer auxílio nos testes, deve ser aberto um ticket em ambiente de **Produção** solicitando a equipe o devido apoio nos testes, sempre informando o ID dos tickets abertos.

 Após as validações em ambiente de produção, caso a instituição se sinta confortável para iniciar os testes em ambiente de **Produção**, estes devem ser alinhados e acordados com a equipe N1 do Service Desk com antecedência, esta que irá fazer o acompanhamento dos testes e o encerramento adequado dos tickets, para que estes não influenciem nas métricas da instituição.

A documentação completa e também utilizada como fonte deste conteúdo pode ser encontrada em: [SysAid REST API Guide](https://documentation.sysaid.com/docs/rest-api-guide).

## **1.2 URLs de acesso:**

[https://servicedesk.openfinancebrasil.org.br/](https://servicedesk.openfinancebrasil.org.br/) : Ambiente Produtivo do Service Desk Open Finance.

[https://servicedesksandbox.openfinancebrasil.org.br/](https://servicedesksandbox.openfinancebrasil.org.br/) : Ambiente Sandbox (Homologação) do Service Desk Open Finance.

## **1.3 Tabela DE/PARA front-end para API**

Nome do Campo

API

Detalhes

Categoria

problem\_type

1ºNível\_2ºNível\_3ºNível / Na resposta: 1º Nível de Categoria

Subcategoria

problem\_sub\_type

Na resposta: 2º Nível de Categoria

Categoria de 3º Nível

third\_level\_category

Na resposta: 3º Nível de Categoria

Título

title

Descrição

description

Anotações

notes

{“userName”:{NOME DO USUÁRIO},”createDate”:{DATA EM MILISEGUNDOS},”text”:{TEXTO}}

Solução

solution

Atividades

activities

Interações entre N1 e N2

Data de solicitação

insert\_time

Em milisegundos

Data de modificação

uptade\_time

Em milisegundos

Data de encerramento

close\_time

Em milisegundos

Prazo de SLA

due\_date

Em milisegundos

Data Prevista para Implementação

CustomColumn82sr

Necessária quando utilizado o status “AGUARDANDO IMPLEMENTAÇÃO N2” em categorias de Incidentes

Usuário Solicitante

request\_user

Instituição Requerente

CustomColumn155sr

Nome da instituição que está abrindo o chamado

Equipe de Atendimento

assigned\_group

Especialista Atribuído

responsibility

Deve ser enviado o valor zero: "value":"0"

Status

status

Conferir lista de status

Contador de Reabertura

reopen\_counter

Número de vezes que o chamado foi reaberto

Anexos

attachments

Tipo de Registro de Serviço

sr\_type

Arquivado

archive

Tipo Booleano

Nível de Suporte Atual

current\_support\_level

Tipo do Chamado

type

Incidentes = 1; Solicitação de Serviço = 10

Formulário Utilizado

template

Padrão Incidente = 20; Padrão Solicitação de Serviço = 12

O conteúdo da reclamação é procedente?

CustomColumn129sr

Necessário o preenchimento ao encaminhar um chamado tipo Incidente para encerramento (status: ATENDIMENTO ENCERRADO)

Tipo de Erro

CustomColumn119sr

Disponível apenas para consulta nos chamados da categoria “Erro na Jornada ou Dados”

Tipo do Chamado

CustomColumn164sr

Necessário informar os valores "Bilateral" ou "Não bilateral"

## **1.4 Tabela de Categorias, Templates e Campos do Tipo Lista**

 Cada categoria do Service Desk possui um formulário com os seus respectivos campos. Ao realizar a abertura de um chamado, é necessário consultar o template e os campos customizados de cada categoria.

 As tabelas com as informações atualizadas estão disponíveis na [FAQ do Service Desk](https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp), no menu: API SysAid > Tabelas:

## **1.5 Informações Gerais**

Tipo de API: REST

Formato dos dados de retorno e envio: JSON

# **2\. Requisições disponíveis**

As requisições disponíveis na API do SysAid permitem que os sistemas das instituições participantes realizem operações diretamente no Service Desk do Open Finance Brasil, por meio de integrações sistêmicas.

Essas operações possibilitam automatizar atividades relacionadas ao ciclo de vida dos chamados, desde a abertura e consulta até a atualização de informações e a execução de ações de atendimento, conforme os recursos disponibilizados pela API.

As operações disponíveis, seus respectivos métodos, parâmetros obrigatórios, formatos de envio e exemplos de utilização são apresentados a seguir.

**Importante:** a execução das operações deve respeitar as regras de negócio do Service Desk, incluindo as permissões do usuário N2, os campos obrigatórios de cada formulário, os fluxos de atendimento e as restrições aplicáveis aos status dos chamados. A disponibilidade de cada operação também depende dos recursos e endpoints documentados para a API.

## **2.1 Login**

 Responsável pela autenticação na API, é pré-requisito para a execução de qualquer requisição. As credenciais devem ser solicitadas via Portal do Service Desk Open Finance.

 É necessário um usuário Administrador (Atendimento N2) para a utilização da API.

### Endpoint

POSTGreen `{URL}/api/v1/login`

### Parâmetros do Body (JSON)

Campo

Tipo

Obrigatório?

Descrição

`user_name`

`string`

Sim

Nome de usuário de integração.

`password`

`string`

Sim

Senha do usuário de integração.

### Exemplo de Requisição

wide1800true

panel\_c1wide1800

**Cookie de sessão:** armazene o header `Set-Cookie: JSESSIONID=...` retornado para enviar nas requisições seguintes.

panel\_c1wide1800

**ID do Grupo de Atendimento:** identifique o campo `id` dentro da chave `user_groups` da resposta. Esse valor será utilizado nas requisições de consulta de chamados.

wide1800truepanel\_c1wide1800

**Bloqueio por tentativa:** após a quinta tentativa consecutiva de login com usuário ou senha incorretos, o sistema retorna a mensagem `Wrong Captcha` e bloqueia temporariamente novas tentativas de autenticação. Aguarde 60 minutos antes de tentar novamente.

Caso não se recorde da senha, recomendamos realizar a alteração. Se necessário, abra um chamado junto ao Service Desk, acessando a plataforma por meio da opção "Convidado", e solicite a redefinição da senha do seu usuário.

panel\_c1wide1800

**Atenção ao acesso via API:** recomenda-se utilizar um usuário exclusivo para integrações via API, com login e senha locais. Evite usar o mesmo usuário no front-end por meio da opção **Acessar via diretório**, pois a senha local pode ser perdida e impedir a autenticação via API.

## **2.2 Consulta de Chamados**

Retorna todos os chamados, ativos e encerrados, que se encontram na equipe de atendimento do usuário autenticado, com exceção dos chamados que já foram arquivados. Neste tipo de requisição é necessário passar o parâmetro `assigned_group` para que apenas os tickets pertencentes ao grupo de atendimento do usuário sejam retornados.

### Endpoint

GETBlue `{URL}/api/v1/sr?assigned_group={ID do Grupo}`

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`assigned_group`

`number`

Sim

ID do grupo de atendimento do usuário autenticado.

`problem_type`

`string`

Não

Categoria do chamado no formato `1º nível_2º nível_3º nível`.

`status`

`number`

Não

Status atual do chamado.

`insert_time`

`number`

Não

Data de abertura do chamado, em milissegundos.

`due_date`

`number`

Não

Prazo de SLA, em milissegundos.

`fields`

`string`

Não

Lista de campos que devem ser retornados, separados por vírgula.

`archive`

`string`

Não

Define se chamados arquivados devem ser considerados na consulta. Use `archive=0,1` para retornar arquivados e não arquivados.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Retorno de Campos Específicos

Para retornar apenas campos específicos na resposta, utilize o parâmetro `fields` e informe os campos desejados separados por vírgula.

Campo

Descrição

`id`

ID do chamado.

`update_time`

Data e hora da última modificação.

`solution`

Solução do chamado.

`request_user`

Usuário solicitante.

panel\_c1wide1800

Consulte a Tabela DE/PARA para identificar outros campos disponíveis para consulta e retorno.

### Exemplo de Requisição com Campos Específicos

wide1800true

Aplicando os mesmos parâmetros da requisição anterior, os chamados exibidos serão os mesmos, porém apenas as informações indicadas em `fields` serão exibidas em cada chamado.

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

Para uma consulta que considere chamados arquivados, informe o parâmetro `archive=1`. Para trazer toda a base de chamados, arquivados e não arquivados, utilize `archive=0,1`.

### Exemplo de Requisição com Arquivados

wide1800true

## **2.3 Consulta de Chamado Específico**

Retorna todas as informações de um chamado específico. Também é possível aplicar parâmetros de retorno para customizar a consulta e limitar os campos exibidos na resposta.

### Endpoint

GETBlue `{URL}/api/v1/sr/{ID DO CHAMADO}`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado que será consultado.

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`fields`

`string`

Não

Lista de campos que devem ser retornados, separados por vírgula.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Retorno de Campos Específicos

Para retornar apenas campos específicos do chamado, utilize o parâmetro `fields` e informe os campos desejados separados por vírgula.

Campo

Descrição

`id`

ID do chamado.

`status`

Status atual do chamado.

`insert_time`

Data de abertura do chamado, em milissegundos.

`update_time`

Data e hora da última modificação.

`solution`

Solução do chamado.

`request_user`

Usuário solicitante.

panel\_c1wide1800

Consulte a Tabela DE/PARA para identificar outros campos disponíveis para consulta e retorno.

### Exemplo de Requisição com Campos Específicos

wide1800true

### Exemplo de Retorno

wide1800true

## **2.4 Abertura de Chamados**

Abre um chamado no Service Desk. Todos os campos que serão inseridos no chamado devem ser enviados no body da requisição.

Antes de realizar a abertura, consulte a Tabela DE/PARA para identificar os valores de `type` e `template` adequados ao tipo de chamado e ao formulário utilizado.

panel\_c1wide1800

Algumas categorias possuem formulários customizados e exigem templates específicos, além de campos customizados obrigatórios. Consulte a FAQ do Service Desk em [https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp](https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp) para validar os campos exigidos por categoria.

### Endpoint

POSTGreen `{URL}/api/v1/sr?type={TIPO DE CHAMADO}&template={ID DO FORMULÁRIO}`

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`type`

`number`

Sim

Tipo do chamado. Exemplo: `1` para Incidente e `10` para Solicitação de Serviço.

`template`

`number`

Sim

ID do formulário que será utilizado na abertura do chamado. Exemplo: `20` para Padrão Incidente e `12` para Padrão Solicitação de Serviço.

### Parâmetros do Body (JSON)

Campo

Tipo

Obrigatório?

Descrição

`problem_type`

`string`

Sim

Categoria do chamado no formato `1º nível_2º nível_3º nível`.

`title`

`string`

Sim

Título do chamado.

`description`

`string`

Sim

Descrição detalhada do chamado.

`CustomColumn...`

`string`

Conforme categoria

Campos customizados exigidos pelo formulário da categoria selecionada.

### Body

Enviar os campos do chamado dentro da chave `info`, utilizando pares de `key` e `value`.

### Exemplo de Requisição

wide1800true

### Exemplo de Body

wide1800true

### Exemplo de Retorno

wide1800true Diretório > Erro" }, { "key": "title", "value": "Abertura de Chamado via API", "valueClass": "", "keyCaption": "Título", "valueCaption": "Abertura de Chamado via API" }, { "key": "description", "value": "Teste de abertura de incidente através de API.", "valueClass": "", "keyCaption": "Descrição", "valueCaption": "Teste de abertura de incidente através de API." } \] }\]\]>panel\_c1wide1800

Consulte a Tabela DE/PARA e a FAQ do Service Desk para identificar campos adicionais, templates específicos e obrigatoriedades aplicáveis à categoria utilizada na abertura do chamado.

## **2.5 Alteração no Chamado**

Altera as informações de um chamado existente no Service Desk. Todos os campos que serão modificados devem ser enviados no body da requisição, dentro da chave `info`.

Antes de realizar a alteração, consulte a Tabela DE/PARA para identificar os nomes dos campos disponíveis e a FAQ do Service Desk para validar os IDs de status e as regras aplicáveis ao fluxo de atendimento.

panel\_c1wide1800

Para consultar a lista atualizada com os IDs dos status, acesse a FAQ do Service Desk em [https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp](https://servicedesk.openfinancebrasil.org.br/KBFAQTree.jsp).

### Endpoint

PUTPurple `{URL}/api/v1/sr/{ID DO CHAMADO}`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado que será alterado.

### Parâmetros do Body (JSON)

Campo

Tipo

Obrigatório?

Descrição

`id`

`string`

Sim

ID do chamado que será alterado. Deve corresponder ao ID informado na URL.

`info`

`array`

Sim

Lista de campos que serão atualizados no chamado, utilizando pares de `key` e `value`.

`status`

`number`

Conforme alteração

ID do novo status do chamado. Exemplo: `8`.

`notes`

`array`

Conforme alteração

Lista de notas adicionadas ao chamado, contendo `userName`, `createDate` em milissegundos e `text`.

`CustomColumn...`

`string`

Conforme categoria

Campos customizados aplicáveis à categoria ou ao formulário do chamado.

### Body

Enviar apenas os campos que devem ser alterados dentro da chave `info`, utilizando pares de `key` e `value`. Evite reenviar campos que não precisam ser modificados.

### Exemplo de Requisição

wide1800true

### Exemplo de Body

wide1800true

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

**Atenção:** a alteração de status deve respeitar as regras de negócio, permissões do usuário N2 e obrigatoriedades do formulário. Alguns status exigem campos adicionais antes da atualização.

## **2.6 Recuperando Anexos**

Retorna a lista de anexos vinculados a um chamado específico. Para consultar os anexos, utilize o parâmetro `fields` com o valor `attachments`.

Após obter o `fileId` do anexo na resposta, utilize a URL de download para baixar o arquivo correspondente.

### Endpoint

GETBlue `{URL}/api/v1/sr/{ID DO CHAMADO}?fields=attachments`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado que terá os anexos consultados.

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`fields`

`string`

Sim

Campo que define quais informações devem ser retornadas. Para anexos, informe `attachments`.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

O campo `fileId` retornado em `attachments` deve ser utilizado na URL de download para obter o arquivo.

### URL de Download

`{URL}/getFile?table=service_req&id={ID DO CHAMADO}&getFile={ID DO ANEXO}`

### Parâmetros da URL de Download

Campo

Tipo

Obrigatório?

Descrição

`table`

`string`

Sim

Tabela de origem do arquivo. Para chamados, utilize `service_req`.

`id`

`number`

Sim

ID do chamado ao qual o anexo pertence.

`getFile`

`string`

Sim

ID do anexo retornado no campo `fileId`.

### Exemplo de Download

wide1800truepanel\_c1wide1800

**Atenção:** o download do anexo depende das permissões do usuário autenticado e do vínculo do chamado com a equipe de atendimento ou perfil autorizado.

## **2.7 Inserindo Atividades**

Insere uma atividade em um chamado existente. A atividade registra uma interação operacional vinculada ao chamado e deve conter o usuário responsável, o período da atividade e sua descrição.

As datas de início e término podem ser iguais, desde que representem o momento em que a atividade foi registrada.

### Endpoint

POSTGreen `{URL}/api/v1/sr/{ID DO CHAMADO}/activity`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado no qual a atividade será inserida.

### Parâmetros do Body (JSON)

Campo

Tipo

Obrigatório?

Descrição

`id`

`string`

Sim

ID do chamado onde será adicionada a atividade. Deve corresponder ao ID informado na URL.

`userId`

`number`

Sim

ID do usuário que está inserindo a atividade.

`fromTime`

`number`

Sim

Data e hora de início da atividade, em milissegundos.

`toTime`

`number`

Sim

Data e hora de término da atividade, em milissegundos.

`description`

`string`

Sim

Descrição da atividade que será registrada no chamado.

### Body

Enviar os dados da atividade em formato JSON, informando o ID do chamado, o ID do usuário, os horários de início e término e a descrição da atividade.

### Exemplo de Requisição

wide1800true

### Exemplo de Body

wide1800truepanel\_c1wide1800

**Datas da atividade:** os campos `fromTime` e `toTime` devem ser enviados em milissegundos. Eles podem conter o mesmo valor quando a atividade representar apenas o momento do registro.

panel\_c1wide1800

**Atenção:** a inclusão de atividades depende das permissões do usuário autenticado e do vínculo do chamado com a equipe de atendimento ou perfil autorizado.

## **2.8 Consulta de Chamados como Solicitante**

Consulta chamados abertos pelo próprio usuário autenticado, tanto via API quanto pelo Portal do Usuário Final, no papel de solicitante. Para executar a consulta nesse contexto, é necessário enviar o header `Referer` com o valor `/servicePortal`.

As consultas como solicitante seguem a mesma estrutura dos endpoints de consulta de chamados, com a inclusão do header indicado nesta seção.

### Endpoint

GETBlue `{URL}/api/v1/sr`

### Headers

Campo

Tipo

Obrigatório?

Descrição

`Referer`

`string`

Sim

Deve ser enviado com o valor `/servicePortal` para que a consulta seja executada no papel de solicitante.

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`status`

`number`

Não

Status atual do chamado.

`fields`

`string`

Não

Lista de campos que devem ser retornados, separados por vírgula.

`supervisedRequests`

`string`

Não

Quando informado com o valor `Y`, permite que usuários supervisores consultem chamados abertos por outros membros da instituição.

### Body

Manter vazio.

### Exemplo de Header

wide1800true

### Exemplo de Requisição

wide1800true

### Consulta de Chamados Supervisionados

Caso o usuário autenticado seja supervisor, é possível consultar chamados abertos por outros membros da instituição utilizando o parâmetro `supervisedRequests=Y`.

### Exemplo de Requisição com Chamados Supervisionados

wide1800truepanel\_c1wide1800

**Consulta como solicitante:** as requisições dos itens **2.2** e **2.3** também podem ser executadas no papel de solicitante quando o header `Referer: /servicePortal` for enviado.

panel\_c1wide1800

**Atenção:** mesmo nas consultas como solicitante, o usuário autenticado deve ser N2 (Administrador) e possuir as permissões necessárias para consumo da API.

## **2.9 Adição de Notas como Solicitante**

Adiciona uma nota a um chamado existente no papel de solicitante. Para executar a atualização nesse contexto, é necessário enviar o header `Referer` com o valor `/servicePortal` e utilizar o endpoint de alteração de chamado.

A requisição deve enviar apenas o campo `notes` no body, dentro da chave `info`. Não altere outros campos do chamado, incluindo o status, pois o SysAid poderá realizar a alteração de status automaticamente conforme as regras do fluxo.

### Endpoint

PUTPurple `{URL}/api/v1/sr/{ID DO CHAMADO}`

### Headers

Campo

Tipo

Obrigatório?

Descrição

`Referer`

`string`

Sim

Deve ser enviado com o valor `/servicePortal` para que a nota seja adicionada no papel de solicitante.

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado no qual a nota será adicionada.

### Parâmetros do Body (JSON)

Campo

Tipo

Obrigatório?

Descrição

`id`

`string`

Sim

ID do chamado que será atualizado. Deve corresponder ao ID informado na URL.

`info`

`array`

Sim

Lista de campos que serão enviados para atualização. Para este caso, deve conter apenas o campo `notes`.

`notes`

`array`

Sim

Lista de notas adicionadas ao chamado, contendo `userName`, `createDate` em milissegundos e `text`.

### Body

Enviar somente a nota que será adicionada ao chamado dentro da chave `info`, utilizando o campo `notes`. Não envie campos adicionais que não precisem ser modificados.

### Exemplo de Header

wide1800true

### Exemplo de Requisição

wide1800true

### Exemplo de Body

wide1800true

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

**Adição de notas como solicitante:** este processo segue a estrutura de alteração de chamado do item **2.5**, com a inclusão do header `Referer: /servicePortal` para execução no contexto de solicitante.

panel\_c1wide1800

**Atenção:** não altere outros campos do chamado, incluindo o status. Envie apenas a nota a ser adicionada; o status poderá ser atualizado automaticamente pelo SysAid conforme as regras do fluxo.

## **2.10 Adição de Anexos**

Adiciona um anexo a um chamado existente no Service Desk. Para envio do arquivo, a requisição deve utilizar body no formato `form-data`, com a chave `file`.

O valor enviado em `file` deve corresponder ao arquivo que será anexado, incluindo o nome e a extensão do arquivo.

### Endpoint

POSTGreen `{URL}/api/v1/sr/{ID DO CHAMADO}/attachment`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado no qual o anexo será incluído.

### Parâmetros do Body (form-data)

Campo

Tipo

Obrigatório?

Descrição

`file`

`file`

Sim

Arquivo que será anexado ao chamado. Informe o nome do arquivo com sua respectiva extensão.

### Body

Enviar o body como `form-data`, utilizando a chave `file` para indicar o arquivo que será adicionado ao chamado.

### Exemplo de Body (form-data)

wide1800true

### Exemplo de Requisição

wide1800true

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

**Adição de anexos:** o envio deve ser feito como `form-data`. Não envie o arquivo dentro de um JSON; utilize a chave `file` para anexar o conteúdo ao chamado.

panel\_c1wide1800

**Atenção:** o usuário autenticado deve possuir permissão para atualizar o chamado e incluir anexos. O chamado também deve estar acessível ao perfil ou à equipe vinculada ao usuário da API.

## **2.11 Consulta de Chamados Supervisionados**

Consulta chamados abertos por outros membros da instituição quando o usuário autenticado possui perfil de supervisor. A requisição retorna chamados ativos e encerrados, com exceção dos chamados arquivados, salvo quando o parâmetro `archive` for informado.

Para refinar a busca, inclua parâmetros de consulta no endpoint, como categoria, status, datas, SLA, campos de retorno ou arquivamento.

### Endpoint

GETBlue `{URL}/api/v1/sr/supervisor`

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`problem_type`

`string`

Não

Categoria do chamado no formato `1º nível_2º nível_3º nível`.

`status`

`number`

Não

Status atual do chamado.

`insert_time`

`number`

Não

Data de abertura do chamado, em milissegundos.

`due_date`

`number`

Não

Prazo de SLA, em milissegundos.

`fields`

`string`

Não

Lista de campos que devem ser retornados, separados por vírgula.

`archive`

`string`

Não

Define se chamados arquivados devem ser considerados na consulta. Use `archive=0,1` para retornar arquivados e não arquivados.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Retorno de Campos Específicos

Para retornar apenas campos específicos na resposta, utilize o parâmetro `fields` e informe os campos desejados separados por vírgula.

Campo

Descrição

`id`

ID do chamado.

`update_time`

Data e hora da última modificação.

`solution`

Solução do chamado.

`request_user`

Usuário solicitante.

panel\_c1wide1800

Consulte a Tabela DE/PARA para identificar outros campos disponíveis para consulta e retorno.

### Exemplo de Requisição com Campos Específicos

wide1800true

Aplicando os mesmos parâmetros da requisição anterior, os chamados exibidos serão os mesmos, porém apenas as informações indicadas em `fields` serão exibidas em cada chamado.

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

Para uma consulta que considere chamados arquivados, informe o parâmetro `archive=1`. Para trazer toda a base de chamados, arquivados e não arquivados, utilize `archive=0,1`.

### Exemplo de Requisição com Arquivados

wide1800truepanel\_c1wide1800

**Atenção:** a consulta de chamados supervisionados depende do perfil de supervisor do usuário autenticado e das permissões vinculadas à instituição. Usuários sem esse perfil podem não visualizar chamados de outros membros.

## **2.12 Consulta de Obrigatoriedade dos Campos**

Consulta os campos obrigatórios de um template de chamado. Após identificar o ID do template associado à categoria, utilize este endpoint para verificar quais campos devem ser preenchidos na abertura ou atualização do chamado.

A obrigatoriedade de cada campo é indicada no atributo `mandatory` retornado pela API.

### Endpoint

GETBlue `{URL}/api/v1/sr/template?type={incident ou request}&template={ID DO TEMPLATE}&view=1`

### Parâmetros da Query

Campo

Tipo

Obrigatório?

Descrição

`type`

`string`

Sim

Tipo do chamado. Utilize `incident` para Incidente ou `request` para Solicitação de Serviço.

`template`

`number`

Sim

ID do template ou formulário associado à categoria consultada.

`view`

`number`

Sim

Indica o modo de visualização da estrutura do template. Utilize `1`.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Interpretação da Obrigatoriedade

No retorno da API, verifique o atributo `mandatory` de cada campo para identificar se ele é obrigatório no template consultado.

Valor

Descrição

`true`

Campo obrigatório.

`false`

Campo não obrigatório.

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

Consulte a Tabela de Categorias, Templates e Campos do Tipo Lista para identificar o template correto antes de executar esta requisição.

panel\_c1wide1800

**Atenção:** a obrigatoriedade dos campos pode variar conforme o tipo de chamado, categoria, template e regras de negócio configuradas no Service Desk. Sempre valide o template atualizado antes de realizar integrações.

## **2.13 Consulta de Especialista Atribuído**

Consulta a lista de especialistas que podem ser atribuídos a um chamado específico. Utilize este endpoint para identificar os valores disponíveis antes de atualizar o campo `responsibility` do ticket.

A resposta retorna a chave `responsibilityList`, contendo os especialistas disponíveis para atribuição conforme as permissões, grupo de atendimento e regras configuradas no Service Desk.

### Endpoint

GETBlue `{URL}/api/v1/sr/{ID DO CHAMADO}/responsibilityList`

### Parâmetros da Path

Campo

Tipo

Obrigatório?

Descrição

`ID DO CHAMADO`

`number`

Sim

Identificador do chamado para o qual a lista de especialistas atribuíveis será consultada.

### Body

Manter vazio.

### Exemplo de Requisição

wide1800true

### Interpretação do Retorno

No retorno da API, verifique a lista `responsibilityList`. Cada item representa um especialista disponível para atribuição ao chamado.

Campo

Descrição

Campo

Descrição

`key`

Identificador do especialista que pode ser utilizado para atualização do campo `responsibility`, quando retornado pela API.

`value`

Nome ou descrição do especialista exibido no Service Desk.

### Exemplo de Retorno

wide1800truepanel\_c1wide1800

Após identificar o especialista desejado, utilize o valor retornado em `key` para atualizar o campo `responsibility` do chamado, quando aplicável.

panel\_c1wide1800

**Atenção:** a lista de especialistas retornada pode variar conforme o chamado, categoria, equipe de atendimento, permissões do usuário autenticado e regras de atribuição configuradas no Service Desk.

**Em caso de dúvidas ou dificuldades na utilização da API entrar em contato com o Service Desk através do Portal:** [https://servicedesk.openfinancebrasil.org.br/](https://servicedesk.openfinancebrasil.org.br/)
