# v.26.00.00 Compartilhamento de Dados PJ via CIBA com múltiplos aprovadores

# Visão Geral

A jornada de compartilhamento de dados via CIBA PF inicia-se no ambiente da Instituição Receptora (IR), onde o usuário solicita o compartilhamento de dados, seleciona uma ou mais instituições transmissoras, define os dados e o prazo do consentimento e confirma a solicitação. Diferentemente do fluxo com redirecionamento imediato, a solicitação fica pendente para aprovação posterior nas instituições transmissoras escolhidas.

Após a conclusão da solicitação na IR, o usuário é orientado a acessar o ambiente de cada Instituição Transmissora (IT) selecionada para confirmar individualmente o compartilhamento. Nessa etapa, as instituições devem sinalizar a pendência de confirmação e notificar o usuário por canais digitais seguros. Ao acessar o ambiente da IT, o usuário realiza a autenticação conforme os padrões da instituição, revisa as informações do consentimento e confirma ou interrompe a autorização de compartilhamento.

Por fim, conforme as confirmações forem realizadas nas instituições transmissoras, a Instituição Receptora atualiza o status das solicitações no seu ambiente.

* * *

# Etapa 1: Consentimento

Nesta etapa, o usuário inicia o compartilhamento de dados no ambiente da Instituição Receptora (IR), fornecendo as informações mínimas de identificação e compreendendo a finalidade do uso dos dados. O usuário também seleciona a instituição de origem dos dados, define quais categorias e agrupamentos serão compartilhados, ajusta o prazo da autorização e revisa os termos antes de prosseguir com a jornada.

A Instituição Receptora deve conduzir essa etapa de forma clara, transparente e orientada à finalidade informada, garantindo a correta identificação do usuário, a apresentação adequada das opções de compartilhamento e a visibilidade dos próximos passos.

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Início do compartilhamento**

`REQ.DC-04000` Coletar e validar as informações mínimas necessárias para identificação do usuário, conforme o tipo de cadastro e o segmento.

`REQ.DC-04100` Se o usuário tiver cadastro prévio na Instituição Receptora de Dados, validar o CPF.

`REQ.DC-04200` Se o usuário tiver cadastro prévio na Instituição Receptora de Dados, validar também o CNPJ nos casos de segmento PJ.

`REQ.DC-04210` Se o usuário não tiver cadastro prévio na Instituição Receptora de Dados, não permitir que ele consiga solicitar o compartilhamento.

`REQ.DC-04600` Apresentar ao usuário a finalidade de uso dos dados de forma clara, seja na tela de início da jornada ou na tela de solicitação do consentimento.

`REQ.DC-04700` Disponibilizar ferramenta de busca para seleção da instituição de origem dos dados, com funcionamento baseado em marcas.

`REQ.DC-04800` Permitir que o usuário busque tanto pela marca da instituição quanto por um participante associado, exibindo corretamente a marca correspondente nos resultados.

`REQ.DC-04900` Exigir que a seleção final seja feita pela marca da instituição, e não pelo nome do participante associado.

`REQ.DC-05000` Exibir apenas marcas adequadas ao tipo de público identificado (PF ou PJ).

`REQ.DC-05100` Garantir que cada marca seja exibida uma única vez, mesmo que existam múltiplos registros para ela no Diretório de Participantes.

**Cenário: Seleção da IT**

`REQ.DC-05110` Quando a instituição disponibilizar seleção múltipla de instituições transmissoras, permitir que o usuário selecione até cinco instituições para a mesma solicitação de compartilhamento.

`REQ.DC-05120` Impedir que o usuário avance sem ter escolhido pelo menos uma instituição transmissora.

`REQ.DC-05130` Impedir que o usuário selecione mais de cinco instituições transmissoras.

![image-20261029-145713.png](images/image-20261029-145713.png)

**Cenário: Seleção de dados**

`REQ.DC-05200` Disponibilizar a visualização e a configuração, quando aplicável, dos dados objeto do compartilhamento.

`REQ.DC-05300` Exibir as categorias de dados na tela principal da jornada, ocultando os agrupamentos, mas permitindo que eles permaneçam acessíveis a partir da interação dos usuários.

-   Ex.: menu agrupado ou botão de mais detalhes.
    

`REQ.DC-05400` Discriminar categorias obrigatórias e opcionais para dados ou agrupamentos, observando que a obrigatoriedade só é permitida em casos de relação direta com a finalidade de uso.

`REQ.DC-05500` Especificar o motivo da obrigatoriedade, quando houver dados obrigatórios.

`REQ.DC-05600` Permitir a remoção ou inclusão de categorias e agrupamentos de dados opcionais no consentimento.

`REQ.DC-05700` Em cenários de transações de crédito, investimento e/ou câmbio, informar ao usuário que novas operações ou contratações dessas categorias terão seus dados automaticamente incorporados ao consentimento vigente.

`REQ.DC-05710` Impedir que o usuário selecione dados diferentes para cada transmissora na mesma jornada.

`REQ.DC-05720` Exibir mensagem informando que todo o conjunto de dados selecionados será solicitado, de forma idêntica, a todas as transmissoras escolhidas.

`REQ.DC-05730` Exibir mensagem informando que as instituições transmissoras não compartilharão dados entre si.

![image-20261112-232112.png](images/image-20261112-232112.png)

**Cenário: Prazo de consentimento**

`REQ.DC-05800` Exibir um campo que indique a duração ou o prazo do compartilhamento de dados.

`REQ.DC-05900` Preencher o campo de prazo por padrão, conforme entender mais adequado ao caso de uso.

`REQ.DC-06000` Disponibilizar ao usuário a possibilidade de alterar o prazo para, no mínimo, uma opção adicional além do prazo padrão.

`REQ.DC-06100` No caso de prazo indeterminado, identificar para o usuário como Indeterminado ou termo similar.

`REQ.DC-06110` Impedir que o usuário selecione prazos de validade do compartilhamento diferentes para cada transmissora na mesma jornada.

`REQ.DC-06120` Exibir mensagem informando que todas as transmissoras escolhidas compartilharão os dados pelo mesmo período selecionado pelo usuário.

![image-20261112-232210.png](images/image-20261112-232210.png)

**Cenário: Informações da solicitação**

`REQ.DC-06500` Dar visibilidade sobre as próximas etapas até a conclusão da jornada.

`REQ.DC-06600` Utilizar, ao longo de toda a jornada, os termos definidos nas Tabelas de Dados para as categorias de dados, seus agrupamentos e respectivas descrições.

panel\_c1

**Atenção!**

De acordo com a regulação vigente, na jornada de Compartilhamento de Dados, a apresentação de “Termos e Condições” ou recurso similar é **facultativa** para as Instituições Receptoras. No entanto, uma vez apresentados, devem obedecer aos requisitos a seguir.

`REQ.DC-06400` Se apresentar Termos e Condições, não utilizar opt-in.

`REQ.DC-06300` Se apresentar Termos e Condições, informar que, ao continuar, o usuário está concordando com esses termos.

`REQ.DC-06200` Se apresentar Termos e Condições, exibir o conteúdo de forma clara e objetiva.

img 400![image-20261112-232307.png](images/image-20261112-232307.png)

panel\_c1

**Nota**

Os requisitos não exigem a apresentação de uma tela específica de revisão antes do direcionamento para a Instituição Transmissora de Dados. Fica a critério da Instituição Receptora de Dados incluir ou não uma tela para uma melhor experiência ou para auxiliar no cumprimento dos requisitos.

**Cenário: Conclusão da solicitação**

`REQ.DC-06610` Após a confirmação da solicitação de compartilhamento pelo usuário, exibir tela de Conclusão da solicitação.

`REQ.DC-06620` Na tela de Conclusão da solicitação, orientar o usuário a acessar o ambiente da(s) instituição(ões) transmissora(s).

`REQ.DC-06630` Na tela de Conclusão da solicitação, orientar o usuário a acessar a área de gestão Open Finance das instituições transmissoras para confirmar a solicitação de compartilhamento.

`REQ.DC-06640` Na tela de Conclusão da solicitação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação, que deve ser feita em até 24 horas.

`REQ.DC-06650` Na tela de Conclusão da solicitação, exibir o nome de cada instituição transmissora escolhida.

`REQ.DC-06660` Na tela de Conclusão da solicitação, exibir o logotipo de cada instituição transmissora escolhida.

`REQ.DC-06670` Na tela de Conclusão da solicitação, exibir o status inicial da solicitação de cada instituição transmissora escolhida.

`REQ.DC-06680` Na tela de Conclusão da solicitação, antes que o usuário saia dessa tela, exibir alerta informando-o sobre a necessidade de acesso aos ambientes das instituições transmissoras escolhidas para confirmar a solicitação.

`REQ.DC-06681` Na tela de conclusão da solicitação, exibir mensagem de sucesso ou o insucesso da solicitação de compartilhamento.

`REQ.DC-06682` Na tela de conclusão da solicitação, informar o usuário que a solicitação foi encaminhada para os responsáveis para aprovação em cada Instituição Transmissora escolhida para compartilhar os dados.

`REQ.DC-06683` Na tela de conclusão da solicitação, informar o usuário que os responsáveis para aprovação são pessoas com poderes de aprovação da própria empresa e que os aprovadores não são pessoas que possuem vínculo com a Instituição Transmissora.

-   Ex.: Não é o gerente do banco.
    

`REQ.DC-06684` Na tela de conclusão da solicitação, informar o usuário sobre a possibilidade de gerenciamento do compartilhamento de dados na área de gestão de consentimentos do Open Finance.

`REQ.DC-06685` Na tela de conclusão da solicitação, informar o usuário que a confirmação acontece nos canais digitais de cada Instituição Transmissora escolhida.

![image-20261029-150047.png](images/image-20261029-150047.png)

panel\_c1#F4F5F7

## Recomendações - IR

**Cenário: Onboarding**

`REC.DC-01110` No início da jornada de compartilhamento de dados, ao menos no primeiro acesso do usuário, exibir onboarding para informar o usuário sobre o compartilhamento de dados.

`REC.DC-01120` No onboarding, informar o usuário sobre a segurança do processo de compartilhamento de dados.

`REC.DC-01130` No onboarding, quando a instituição oferecer a seleção múltipla de instituições transmissoras, informar o usuário que ele poderá selecionar até cinco instituições para compartilhamento de dados.

`REC.DC-01140` No onboarding, informar o usuário sobre a possibilidade de escolha dos dados a serem compartilhados.

`REC.DC-01150` No onboarding, informar o usuário sobre a possibilidade de definição do prazo de compartilhamento dos dados.

`REC.DC-01160` No onboarding, informar o usuário sobre a necessidade de confirmação do compartilhamento individualmente em cada uma das instituições transmissoras escolhidas.

![image-20261112-232437.png](images/image-20261112-232437.png)

**Cenário: Prazo de consentimento**

panel\_c1

**Nota**

Caso os dados compartilhados sejam informações pontuais ou de prazo curto (por exemplo: dados para abertura de conta, contratação de empréstimo etc.) ou como um consentimento de compartilhamento pontual, que não necessita de prazo baseado em meses, é indicado que sejam apresentados prazos proporcionais (por exemplo: horas, dias ou semanas)

**Cenário: Informações da solicitação**

`REC.DC-01200` Pré-selecionar os agrupamentos de dados correlacionados com a finalidade, permitindo que o usuário retire a seleção dos dados opcionais.

`REC.DC-01300` Possibilitar marcar ou desmarcar múltiplos agrupamentos em uma só ação.

`REC.DC-01400` Possibilitar que o usuário visualize, de forma clara e intuitiva, os dados que compõem cada agrupamento.

`REC.DC-01600` Informar ao usuário os benefícios de compartilhar dados opcionais, quando houver dados opcionais.

`REC.DC-01700` Reunir vários campos em um termo simples.

-   Ex.: resumir a listagem de CEP, endereço, número, complemento, cidade, UF e país como “Endereço completo”.  
    

`REC.DC-01800` Simplificar a linguagem dos “Termos para o Usuário” definidos no Glossário de Experiência, evitando repetições.

`REC.DC-01900` Quando aplicável, informar sobre a gratuidade da operação de forma clara e sem fricções que atrapalhem a jornada.

`REC.DC-02000` Informar o usuário quando o escopo de dados de um novo consentimento for idêntico a outro já existente, para impedir a duplicação desnecessária e facilitar a gestão.

`REC.DC-02100` Alertar sobre a possibilidade de falha na jornada em dispositivos com o recurso de ocultação de aplicativos ativado, orientando o usuário a desativar esse recurso se necessário.

![image-20261029-150131.png](images/image-20261029-150131.png)

**Cenário: Resumo da Solicitação**

`REC.DC-02110` Exibir resumo da solicitação.

`REC.DC-02120` No resumo da solicitação, informar todas as instituições transmissoras selecionadas.

`REC.DC-02130` No resumo da solicitação, informar o objetivo do uso dos dados.

`REC.DC-02140` No resumo da solicitação, informar o prazo do compartilhamento.

`REC.DC-02150` No resumo da solicitação, informar os dados compartilhados.

![image-20261029-150228.png](images/image-20261029-150228.png)

  
**Cenário: Conclusão da solicitação**

`REC.DC-02160` Na tela de Conclusão da solicitação, exibir indicador visual indicando o status inicial de confirmação de cada instituição transmissora escolhida. (Ex.: 1 de 5.)

`REC.DC-02170` Permitir que o usuário retorne à tela inicial do ambiente da IR.

`REC.DC-02180` Na tela de Conclusão da solicitação, orientar o usuário sobre a notificação enviada por cada instituição transmissora selecionada para aprovação do compartilhamento.

💡 `REC.DC-04300` Na tela de conclusão da solicitação, inserir botão que direcione o usuário para a área de gestão de consentimentos do Open Finance.

![image-20261112-232636.png](images/image-20261112-232636.png)

* * *

# Etapa 2: Notificação

Nesta etapa, após a conclusão da solicitação no ambiente da Instituição Receptora, o usuário passa a ter pendências de confirmação nas instituições transmissoras escolhidas. As instituições devem dar visibilidade sobre essas pendências por meio de notificações e indicadores visuais em seus ambientes digitais, orientando o usuário a acessar o fluxo necessário para confirmar o compartilhamento de dados.

A Instituição Transmissora deve notificar ativamente o usuário por canais digitais seguros, sinalizar a pendência no Ambiente Open Finance e manter essa informação disponível até que a ação seja concluída.

Essa etapa tem como objetivo garantir que o usuário compreenda que a solicitação ainda depende de confirmação individual nas instituições transmissoras para que o compartilhamento seja efetivado.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Notificação para aprovação**

`REQ.DC-06690` Notificar ativamente o usuário, no mínimo uma vez, sobre a existência de pendência de confirmação. (Ex.: notificação via push)

`REQ.DC-13800` Não utilizar SMS para notificação de pendência de confirmação.

`REQ.DC-13900` Não utilizar deeplink para notificação via e-mail.

`REQ.DC-14000` Caso utilize deeplink na notificação, direcionar o usuário para o fluxo de confirmação.

`REQ.DC-14100` Para clientes PJ sócio único ou MEI, enviar a notificação em até 20 segundos a partir da confirmação da solicitação.

`REQ.DC-14200` Para demais clientes PJ, enviar a notificação em até 60 segundos a partir da confirmação da solicitação.

`REQ.DC-06720` Na notificação, exibir, no mínimo, o nome da Instituição Receptora, informar que há uma pendência de confirmação e orientar o usuário a acessar a pendência.

`REQ.DC-06730` No ambiente de cada instituição transmissora escolhida, exibir indicador visual sinalizando a existência de pendência de confirmação no Ambiente Open Finance, localizado no primeiro nível de navegação da home da instituição.

`REQ.DC-06740` Exibir a pendência de confirmação no Ambiente Open Finance até que o usuário conclua a ação.

`REQ.DC-06750` Enquanto houver pendência de confirmação, imediatamente após a autenticação do usuário e ao acessar a tela inicial (home), exibir alerta através de um componente visual de alta prioridade (ex.: bottom sheet ou modal), informando o usuário sobre pendência de compartilhamento no Open Finance.

`REQ.DC-06760` No alerta, apresentar um botão de ação que direcione o usuário para a área de gestão de consentimentos do Open Finance.

`REQ.DC-06770` Permitir que o usuário feche ou ignore o alerta sem cancelar a solicitação.

![image-20261029-150603.png](images/image-20261029-150603.png)

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Notificação para aprovação**

`REQ.DC-06780` No Ambiente Open Finance, localizado no primeiro nível de navegação da home da instituição, exibir indicador visual sinalizando a existência de pendência de confirmação do compartilhamento de dados.

`REQ.DC-06790` Exibir a pendência no Ambiente Open Finance até que o usuário conclua a ação.

`REQ.DC-14300` Caso a Instituição Receptora notifique o usuário sobre a existência de pendência de confirmação, não utilizar SMS para notificação de pendência de confirmação.

`REQ.DC-14400` Não utilizar deeplink para notificação via e-mail.

`REQ.DC-14500` Caso utilize deeplink na notificação, direcionar o usuário para a área de gestão de consentimentos do Open Finance.

![image-20261029-163024.png](images/image-20261029-163024.png)

panel\_c1#F4F5F7

## Recomendações - IT

**Cenário: Notificação para aprovação**

`REC.DC-02210` Disponibilizar, na notificação, deeplink com acesso direto ao fluxo necessário para tratamento da pendência.

`REC.DC-02220` Caso o ambiente operacional tenha essa função, exibir um indicador visual (badge) sobre o ícone do aplicativo da(s) transmissora(s) no dispositivo do usuário sempre que houver notificações ou ações pendentes não lidas.

`REC.DC-02230` Exibir a pendência de confirmação até que o usuário clique no ícone do aplicativo da(s) transmissora(s) no dispositivo.

💡 `REC.DC-04400` Priorizar o canal de notificação mais utilizado pela Instituição Transmissora para notificar o usuário.

![image-20261029-163059.png](images/image-20261029-163059.png)

panel\_c1#F4F5F7

## Recomendações - IR

**Cenário: Notificação para aprovação**

`REC.DC-02250` Notificar o usuário sobre a existência de pendência de confirmação. (Ex.: notificação via push.)

* * *

# Etapa 3: Autenticação

Nesta etapa, o usuário acessa o ambiente da Instituição Transmissora e realiza a autenticação por meio dos canais digitais já utilizados pela instituição.

A Instituição Transmissora deve solicitar a autenticação conforme seus padrões usuais, sem exigir etapas adicionais ou métodos mais rigorosos do que os aplicados em outras operações. Também é sua responsabilidade validar a titularidade do usuário autenticado e, em caso de divergência em relação à solicitação de consentimento, interromper a jornada de forma imediata, apresentar mensagem de erro clara e orientar sobre os procedimentos disponíveis para resolução.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Login**

`REQ.DC-07300` Para o usuário se autenticar, é necessário que ele tenha acesso a um canal digital da Instituição Transmissora de Dados.

`REQ.DC-07400` Solicitar a autenticação do usuário conforme os padrões já definidos pela própria IT para operações fora do Open Finance, em conformidade com a regulação vigente.

`REQ.DC-07500` Não exigir etapas adicionais ou utilizar métodos mais rigorosos de autenticação não contemplados no canal digital a fim de desincentivar a transação, conforme a regulação vigente.

![image-20261008-131643.png](images/image-20261008-131643.png)

**Cenário: Validação da titularidade**

`REQ.DC-14600` No ambiente logado, fazer a validação da titularidade da empresa PJ (CNPJ base).

`REQ.DC-14700` Se a titularidade validada após a autenticação for diferente do CNPJ base associado à solicitação, interromper a jornada imediatamente e não exibir a tela de resumo da confirmação nem os dados da autorização.

`REQ.DC-07900` Se a titularidade validada após a autenticação for diferente daquela associada à solicitação, apresentar uma mensagem de erro clara sobre o motivo da interrupção.

`REQ.DC-14800` Se a titularidade validada após a autenticação for diferente daquela associada à solicitação, exibir mensagem alertando o usuário sobre a necessidade de utilizar a mesma titularidade para seguir na jornada.

![image-20261029-174829.png](images/image-20261029-174829.png)

* * *

# Etapa 4: Confirmação

Nesta etapa, o usuário confirma, no ambiente da Instituição Transmissora, o compartilhamento dos dados conforme a solicitação realizada anteriormente na Instituição Receptora. Ele revisa as informações do consentimento, verifica os dados que serão compartilhados, a instituição destinatária e o prazo da autorização antes de confirmar ou cancelar a continuidade da jornada.

A Instituição Transmissora deve apresentar apenas os dados e categorias previamente selecionados, garantir transparência e conformidade com o escopo autorizado e conduzir a confirmação com o mínimo de interações necessárias. Também é sua responsabilidade permitir o cancelamento antes da confirmação, indicar a próxima etapa da jornada e assegurar o redirecionamento adequado à Instituição Receptora em caso de interrupção.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Informações de consentimento**

`REQ.DC-08100` Após a autenticação, informar a instituição que receberá os dados.

`REQ.DC-08110` Após a autenticação, informar o prazo ou data final.

`REQ.DC-08120` Após a autenticação, informar os dados que serão compartilhados.

`REQ.DC-08200` Em caso de prazo indeterminado, identificar o prazo como Indeterminado ou termo equivalente, sem exibir data final.

`REQ.DC-08300` Exibir somente as categorias e os agrupamentos de dados selecionados pelo usuário no ambiente da Instituição Receptora de Dados.

`REQ.DC-14900` Após a autenticação, informar o nome do solicitante do compartilhamento de dados conforme foi enviado pela Instituição Receptora.

`REQ.DC-15000` Após a autenticação, informar o nome completo do aprovador do compartilhamento de dados.

`REQ.DC-15100` Após a autenticação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação, que deve ser feita em até 24 horas.

`REQ.DC-15200` Após a autenticação, informar o nome e CNPJ da empresa solicitante.

![image-20261029-163156.png](images/image-20261029-163156.png)

**Cenário: Detalhes para a confirmação do consentimento**

`REQ.DC-09400` Apresentar ao usuário um indicativo da próxima etapa da jornada.

`REQ.DC-09500` Permitir que o usuário continue a transmissão dos dados com apenas uma única confirmação. Reduzir cliques desnecessários após a autenticação, admitindo apenas cliques adicionais para seleção de origens e digitação de credenciais, quando aplicável.

`REQ.DC-09600` Não apresentar Termos e Condições nesta etapa, mesmo que por meio de link, ainda que não se exija aceite e/ou leitura.

`REQ.DC-09700` Possibilitar que o usuário interrompa a jornada antes da confirmação.

`REQ.DC-09800` Garantir que a opção de interrupção da jornada não seja visualmente mais proeminente do que a opção de prosseguir.

![image-20261029-163318.png](images/image-20261029-163318.png)

# Etapa 4.1: Confirmação com múltiplos aprovadores

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Dinâmica de aprovação adicional**

`REQ.DC-11500` Seguir os poderes já vigentes para a movimentação de conta nas políticas internas da Instituição Transmissora de Dados.

`REQ.DC-11600` Não constituir alçadas e poderes específicos para fins de compartilhamento de dados.

`REQ.DC-11700` Seguir as mesmas dinâmicas de alçada e fila de aprovação vigentes para movimentações de conta fora do Open Finance de acordo com a configuração de cada usuário dentro da instituição.

`REQ.DC-11800` Estender para o âmbito do Open Finance os mecanismos já disponibilizados nos canais da instituição que permitam a representantes legais devidamente constituídos autorizar ou delegar poderes para outras pessoas.

**Cenário: Confirmação do consentimento e dos dados de alçadas**

panel\_c1

**Nota**

Os requisitos desse cenário são específicos para o caso em que a Instituição Transmissora, no ato da confirmação do consentimento, **já** possua os dados de alçadas. Ou seja, ela não precisa de um tempo para carregar essas informações após a confirmação do consentimento.

panel\_c1

**Aviso**

Esse cenário de Confirmação do consentimento e dos dados de alçadas está sujeito a todos os requisitos especificados nos cenários: Informações de consentimento e Detalhes para confirmação do consentimento, na Etapa 4 de Confirmação e, adicionalmente, aos requisitos abaixo.

`REQ.DC-12100` Especificar a necessidade de uma ou mais aprovações adicionais, de acordo com a política de poderes de cada Instituição.

`REQ.DC-12200` Apresentar instruções claras sobre o caminho dentro da Instituição Transmissora de Dados que o aprovador deve acessar para atuar e efetivar o compartilhamento.

`REQ.DC-12300` Especificar que o prazo máximo para atuação do(s) aprovador(es) é de 15 dias corridos, contados a partir da aprovação do consentimento.

`REQ.DC-12400` Informar o usuário que, caso o prazo se expire, será necessário um novo pedido de compartilhamento para os dados solicitados que não tiveram aprovação.

![image-20261029-163408.png](images/image-20261029-163408.png)

**Cenário: Notificação do aprovador de dados de alçadas**

`REQ.DC-16600` Solicitar a atuação do(s) aprovador(es) de forma assíncrona após confirmação do consentimento.

`REQ.DC-16700` Notificar ativamente o(s) aprovador(es), no mínimo uma vez, sobre a existência de pendência de confirmação.

-   Ex.: Notificação via push.
    

`REQ.DC-13800` Não utilizar SMS para notificação de pendência de confirmação.

`REQ.DC-13900` Não utilizar deeplink para notificação via e-mail.

`REQ.DC-14000` Caso utilize deeplink na notificação, direcionar o usuário para o fluxo de confirmação.

`REQ.DC-06720` Na notificação, exibir, no mínimo, o nome da Instituição Receptora, informar que há uma pendência de confirmação e orientar o usuário a acessar a pendência.

`REQ.DC-06730` No ambiente de cada instituição transmissora escolhida, exibir indicador visual sinalizando a existência de pendência de confirmação no Ambiente Open Finance, localizado no primeiro nível de navegação da home da instituição.

`REQ.DC-06740` Exibir a pendência de confirmação no Ambiente Open Finance até que o usuário conclua a ação.

`REQ.DC-06750` Enquanto houver pendência de confirmação, imediatamente após a autenticação do usuário e ao acessar a tela inicial (home), exibir alerta através de um componente visual de alta prioridade (ex.: bottom sheet ou modal), informando o usuário sobre pendência de compartilhamento no Open Finance.

`REQ.DC-06760` No alerta, apresentar um botão de ação que direcione o usuário para a área de gestão de consentimentos do Open Finance.

`REQ.DC-06770` Permitir que o usuário feche ou ignore o alerta sem cancelar a solicitação.

![image-20261029-163440.png](images/image-20261029-163440.png)

**Cenário: Confirmação do aprovador de dados de alçadas**

`REQ.DC-16800` Após a autenticação, exibir a tela de confirmação de dados do aprovador.

`REQ.DC-16900` Na tela de confirmação do aprovador, informar a instituição que receberá os dados.

`REQ.DC-17000` Na tela de confirmação do aprovador, informar o prazo ou data final.

`REQ.DC-17100` Na tela de confirmação do aprovador, em caso de prazo indeterminado, identificar o prazo como Indeterminado ou termo equivalente, sem exibir data final.

`REQ.DC-17200` Na tela de confirmação do aprovador, exibir todos os dados de alçadas que são de sua responsabilidade para aprovação referente ao que foi solicitado na Instituição Receptora.

`REQ.DC-17300` Na tela de confirmação do aprovador, apresentar todas as opções de dados de alçadas pré-selecionadas, com possibilidade de desmarcação.

`REQ.DC-17400` Na tela de confirmação do aprovador, não permitir aprovação sem ter ao menos um dado selecionado.

`REQ.DC-17500` Na tela de confirmação do aprovador, informar o nome do solicitante do compartilhamento de dados conforme foi enviado pela Instituição Receptora.

`REQ.DC-17600` Na tela de confirmação do aprovador, informar o nome completo do aprovador de dados.

`REQ.DC-17700` Na tela de confirmação do aprovador, informar o nome e CNPJ da empresa solicitante.

`REQ.DC-17800` Na tela de confirmação do aprovador, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação, que deve ser feita em até 15 dias corridos, contados a partir da aprovação do consentimento.

`REQ.DC-17900` Na tela de confirmação do aprovador, informar que, caso o prazo se expire, será necessário um novo pedido de compartilhamento para os dados solicitados que não tiveram aprovação.

`REQ.DC-18000` Na tela de confirmação do aprovador, informar que os dados que forem aprovados, estarão disponíveis para uso na instituição que solicitou o compartilhamento.

![image-20261029-163521.png](images/image-20261029-163521.png)

**Cenário: Detalhes para a confirmação de dados de alçadas**

`REQ.DC-09400` Apresentar ao usuário um indicativo da próxima etapa da jornada.

`REQ.DC-09500` Permitir que o usuário continue a transmissão dos dados com apenas uma única confirmação. Reduzir cliques desnecessários após a autenticação, admitindo apenas cliques adicionais para seleção de origens e digitação de credenciais, quando aplicável.

`REQ.DC-09600` Não apresentar Termos e Condições nesta etapa, mesmo que por meio de link, ainda que não se exija aceite e/ou leitura.

`REQ.DC-09700` Possibilitar que o usuário interrompa a jornada antes da confirmação.

`REQ.DC-09800` Garantir que a opção de interrupção da jornada não seja visualmente mais proeminente do que a opção de prosseguir.

![image-20261029-163603.png](images/image-20261029-163603.png)

**Cenário: Seleção de origem**

panel\_c1

**Nota**

Caso o login do usuário na Instituição Transmissora de Dados utilize o número da conta (acesso a uma conta por vez), não é esperado que haja multiplicidade de origem para a categoria Dados da Conta.

`REQ.DC-08400` Em casos de multiplicidade de origem/produto para as categorias de dados, permitir a seleção conforme o escopo de dados disponível no canal digital da Instituição Transmissora de Dados.

`REQ.DC-08500` Em casos de multiplicidade de origem/produto para as categorias de dados, apresentar todas as opções de origem/produto pré-selecionadas, com possibilidade de desmarcação para redução do escopo, mantendo no mínimo uma origem selecionada.

`REQ.DC-08600` Em casos de multiplicidade de origem/produto para as categorias de dados, quando uma mesma marca contemplar diferentes instituições percebidas pelo usuário de forma segregada, deixar claro a qual instituição cada opção de origem pertence.

`REQ.DC-08700` Disponibilizar multiplicidade de origem/produto somente para as seguintes categorias: Dados de contas (contas de depósito à vista, de poupança e de pagamento pré-pagas ou pós-pagas) e Cartões de crédito.

`REQ.DC-08800` Não disponibilizar seleção de origem para as demais categorias de dados, como dados cadastrais, investimentos, operações de crédito e câmbio. Para esses casos, compartilhar todos os dados existentes na Instituição Transmissora de Dados.

`REQ.DC-08900` Compartilhar as sub-modalidades dos produtos contratados ou distribuídos pela Instituição Transmissora de Dados, bem como as operações de câmbio contratadas, canceladas ou liquidadas por essa instituição. O acesso a essas sub-modalidades acontece em seus canais digitais.

`REQ.DC-09000` Em cenários de transações de crédito, investimento e/ou câmbio, informar ao usuário que novas operações ou contratações dessas categorias terão seus dados automaticamente incorporados ao consentimento vigente.

panel\_c1

**Nota**

Os dados transacionais, operações de crédito, investimentos e de operações de câmbio serão compartilhados por até 12 meses retroativos, conforme [Resolução Conjunta nº1](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20Conjunta&numero=1).

![image-20261029-163658.png](images/image-20261029-163658.png)

**Cenário: Detalhes dos dados compartilhados**

`REQ.DC-09100` Não exibir de forma detalhada informações secundárias como o nome dos agrupamentos.

-   Ex.: saldo, limites e extratos.
    

`REQ.DC-09200` Não exibir de forma detalhada informações secundárias como informações da tabela de dados.

-   Ex.: transações de cartões de crédito - informações do cartão, identificação de transação, valor da transação, datas, identificação do estabelecimento.
    

panel\_c1

**Nota**

Para apresentar os detalhamentos que a Instituição Transmissora de Dados julgar como necessários, deve-se utilizar recursos de User Experience conforme padrões da instituição, por exemplo: pequenos botões de informação (tooltips) (?) (+), expandir informação ao passar o mouse (mouseover), link do tipo “Mostrar mais” etc.

`REQ.DC-09300` Para situações nas quais o usuário compartilha uma categoria de produtos ou de contratos por meio de seleção única (ex.: operações de crédito, investimento e/ou câmbio), considerar todas as permissões para os produtos da mesma categoria, ainda que não os comercialize no momento da confirmação.

panel\_c1#F4F5F7

## Recomendações - IT

**Cenário: Detalhes dos dados compartilhados**

`REC.DC-02300` Disponibilizar opção (ex. botão, link, etc) para a visualização granular das informações vinculadas a cada modalidade ocultadas por padrão, para os produtos de Crédito, Investimentos e Câmbio.

-   **Crédito -** Ex.: número do contrato e valor.
    
-   **Investimentos -** Ex.: renda fixa bancária e fundos de investimento.
    
-   **Câmbio -** Ex.: identificação da operação e data de fechamento do contrato.
    

`REC.DC-02400` Quando a IT não possuir algum agrupamento selecionado pelo usuário, apresentar mensagem informativa .

-   Ex. “No momento, não encontramos nenhum produto que atenda aos dados selecionados.”
    

**Cenário: Geral**

`REC.DC-03700` A linguagem (“Termo para o Cliente”) presente no Glossário de Experiência pode ser simplificada, para evitar repetitividade, e apresentada de outras formas (p.ex.: no infinitivo).

`REC.DC-03800` Caso o usuário queira cancelar o compartilhamento de dados na etapa de confirmação da Transmissora, mostrar um alerta para confirmar a ação do usuário.

Ex. Deseja cancelar o compartilhamento de dados?

`REC.DC-03900` Caso os aprovadores não tomem as ações necessárias em até 7 dias, enviar novas notificações para lembrar o usuário responsável pela aprovação da pendência, por meio de seu canal eletrônico padrão.  
Ex.: Notificação via push.

# Etapa 5: Efetivação

Nesta etapa, após a confirmação do compartilhamento pelo usuário, a efetivação ocorre no ambiente da Instituição Transmissora. A IT deve dar visibilidade ao usuário sobre o resultado da confirmação realizada, considerando a solicitação recebida anteriormente da Instituição Receptora.

Diferentemente do hybrid flow, em que a efetivação é apresentada no retorno ao ambiente da Instituição Receptora, no fluxo CIBA a conclusão acontece na própria Instituição Transmissora, pois o usuário acessa individualmente cada transmissora para aprovar a pendência de compartilhamento. Assim, cabe à IT comunicar a confirmação do consentimento, apresentar as informações essenciais do compartilhamento e permitir que o usuário consulte o consentimento recém confirmado no Ambiente de gestão Open Finance.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Mensagem de sucesso, tela de conclusão do consentimento**

`REQ.DC-11410` Na tela de efetivação, informar o usuário sobre o sucesso ou insucesso do compartilhamento de dados.

`REQ.DC-11420` Na tela de efetivação, exibir mensagem neutra e sem estímulo ou indicação de cancelamento do compartilhamento de dados.

`REQ.DC-11430` Na tela de efetivação, informar o usuário sobre a possibilidade de gerenciamento do compartilhamento de dados na Área de Gestão do Open Finance.

`REQ.DC-15300` Na tela de efetivação, informar o nome do solicitante do compartilhamento de dados conforme foi enviado pela Instituição Receptora.

`REQ.DC-15400` Na tela de efetivação, informar o nome completo do aprovador do compartilhamento de dados.

`REQ.DC-15500` Na tela de efetivação, informar o nome da Instituição Receptora.

`REQ.DC-15600` Na tela de efetivação, informar o nome e CNPJ da empresa solicitante.

`REQ.DC-18100` Na tela de efetivação, em caso de sucesso, informar o usuário sobre a possibilidade de haver aprovação de dados adicionais.

`REQ.DC-18200` Na tela de efetivação, em caso de sucesso, informar o usuário que a atualização dos dados adicionais se dará em até 5 minutos.

`REQ.DC-11440` Em caso de sucesso, exibir um resumo da solicitação. (Ex.: botão "detalhes" ou "veja mais").

`REQ.DC-11450` No resumo da solicitação, apresentar o prazo e a data final. Em caso de prazo indeterminado, identificar como "Indeterminado" ou termo equivalente.

![image-20261029-163818.png](images/image-20261029-163818.png)

# Etapa 5.1: Efetivação com múltiplos aprovadores

panel\_c1:info:atlassian-info:info:#DEEBFF

**Nota**

Nesse cenário, após aprovação do consentimento e verificado que há múltiplos aprovadores, o solicitante na Instituição Receptora recebe uma notificação informando que o consentimento foi aprovado, porém, há pendência de aprovação de dados.

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Notificação da conclusão do consentimento**

`REQ.DC-18300` Após confirmação ou rejeição do consentimento na Instituição Transmissora, notificar ativamente o usuário solicitante, no mínimo uma vez, sobre a conclusão do consentimento.

`REQ.DC-18400` Em caso de confirmação, enviar a notificação somente após a verificação de que há múltiplos aprovadores.

`REQ.DC-18500` Não utilizar SMS para notificação de conclusão do consentimento.

`REQ.DC-16000`Não utilizar deeplink para notificação via e-mail.

`REQ.DC-16100` Caso utilize deeplink na notificação, direcionar o usuário para o fluxo de efetivação.

`REQ.DC-16200` Na notificação, exibir, no mínimo, o nome da Instituição Transmissora, informar que o compartilhamento foi aprovado ou rejeitado e orientar o usuário a acessar o compartilhamento.

**Cenário: Mensagem de sucesso do consentimento**

`REQ.DC-18600` Após a autenticação, exibir a tela de efetivação do consentimento.

`REQ.DC-11410` Na tela de efetivação, informar o usuário sobre o sucesso ou insucesso do compartilhamento de dados.

`REQ.DC-11420` Na tela de efetivação, exibir mensagem neutra e sem estímulo ou indicação de cancelamento do compartilhamento de dados.

`REQ.DC-11430` Na tela de efetivação, informar o usuário sobre a possibilidade de gerenciamento do compartilhamento de dados na Área de Gestão do Open Finance.

`REQ.DC-16400` Na tela de efetivação, informar o nome da Instituição Transmissora.

`REQ.DC-18700` Na tela de efetivação, informar a data da conclusão do consentimento.

`REQ.DC-18800` Na tela de efetivação, em caso de sucesso, informar o usuário que o consentimento está ativo, porém, com pendência de aprovação de dados.

`REQ.DC-18900` Na tela de efetivação, em caso de sucesso, informar o usuário que os responsáveis foram notificados para aprovação dos dados pendentes na instituição transmissora escolhida.

`REQ.DC-19000` Na tela de efetivação, em caso de sucesso, informar o usuário que os responsáveis para aprovação são pessoas com poderes de aprovação da própria empresa e que os aprovadores não são pessoas que possuem vínculo com a Instituição Transmissora.

-   Ex.: Não é o gerente do banco.
    

`REQ.DC-19100` Na tela de efetivação, em caso de sucesso, informar o usuário que os dados já aprovados estão disponíveis para utilização.

`REQ.DC-19200` Na tela de efetivação, em caso de sucesso, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação dos dados pendentes, que deve ser feita em até 15 dias corridos, contados a partir da aprovação do consentimento.

**Cenário: Detalhes do consentimento**

`REQ.DC-10900` Em caso de sucesso, exibir um resumo da solicitação.

-   Ex.: botão “detalhes” ou “veja mais”.
    

`REQ.DC-11000` No resumo da solicitação, apresentar o prazo e a data final. Em caso de prazo indeterminado, identificar como "Indeterminado" ou termo equivalente.

`REQ.DC-11100` No resumo da solicitação, informar o propósito do uso dos dados compartilhados.

`REQ.DC-11200` No resumo da solicitação, apresentar os tipos de dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito.

`REQ.DC-11300` Informar o usuário sobre os impactos quando algum escopo de dados solicitado inicialmente não for compartilhado e essa ausência impedir o cumprimento integral da funcionalidade, da finalidade ou do benefício oferecido pela Instituição Receptora de Dados.

![image-20261112-233348.png](images/image-20261112-233348.png)

panel\_c1#F4F5F7

## Requisitos - IT

panel\_c1:info:atlassian-info:info:#DEEBFF

**Nota**

Nessa etapa, após aprovação do dado, a Instituição Transmissora exibe uma tela de efetivação informando que o dado foi aprovado com sucesso.

**Cenário: Tela de efetivação do aprovador**

`REQ.DC-19300` Após a confirmação no ambiente de Instituição Transmissora, apresentar tela de efetivação comunicando o sucesso ou insucesso da etapa de aprovação dos dados do compartilhamento.

`REQ.DC-13700` Em caso de erro, especificar o problema e acrescentar uma orientação para resolução, se possível.

`REQ.DC-11420` Na tela de efetivação, exibir mensagem neutra e sem estímulo ou indicação de cancelamento do compartilhamento de dados.

`REQ.DC-11430` Na tela de efetivação, informar o usuário sobre a possibilidade de gerenciamento do compartilhamento de dados na Área de Gestão do Open Finance.

`REQ.DC-15300` Na tela de efetivação, informar o nome do solicitante do compartilhamento de dados conforme foi enviado pela Instituição Receptora.

`REQ.DC-15400` Na tela de efetivação, informar o nome completo do aprovador do compartilhamento de dados.

`REQ.DC-15500` Na tela de efetivação, informar o nome da Instituição Receptora.

`REQ.DC-15600` Na tela de efetivação, informar o nome e CNPJ da empresa solicitante.

**Cenário: Detalhes do resumo dos dados**

`REQ.DC-11440` Em caso de sucesso, exibir um resumo da solicitação. (Ex.: botão "detalhes" ou "veja mais").

`REQ.DC-11450` No resumo da solicitação, apresentar o prazo e a data final. Em caso de prazo indeterminado, identificar como "Indeterminado" ou termo equivalente.

`REQ.DC-11460` No resumo da solicitação, apresentar os tipos de dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito.

![image-20261029-164003.png](images/image-20261029-164003.png)

**Cenário: Consentimento recém confirmado**

`REQ.DC-11400` Incluir no ambiente de gestão do Open Finance nos canais digitais as informações e o status do consentimento recém confirmado.

# Etapa 5.2: Efetivação final com múltiplos aprovadores

panel\_c1:info:atlassian-info:info:#DEEBFF

**Nota**

Nesse etapa, após 15 dias ou todos os dados concluídos, o solicitante na Instituição Receptora recebe uma notificação informando que o processo está concluído.

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Notificação da conclusão final do compartilhamento de dados**

`REQ.DC-19400` Após passados 15 dias da confirmação do consentimento na Instituição Transmissora, ou após todos os dados solicitados tiverem sido concluídos (aprovados ou não), notificar ativamente o usuário solicitante, no mínimo uma vez, sobre a conclusão do compartilhamento de dados.

`REQ.DC-15900`Não utilizar SMS para notificação de conclusão do compartilhamento de dados.

`REQ.DC-16000`Não utilizar deeplink para notificação via e-mail.

`REQ.DC-16100` Caso utilize deeplink na notificação, direcionar o usuário para o fluxo de efetivação.

`REQ.DC-19700` Na notificação, exibir, no mínimo, o nome da Instituição Transmissora, informar que o compartilhamento foi aprovado e orientar o usuário a acessar o compartilhamento.

**Cenário: Mensagem de sucesso da conclusão final do compartilhamento de dados**

`REQ.DC-16300` Após a autenticação, exibir a tela de efetivação do compartilhamento.

`REQ.DC-19500` Na tela de efetivação, informar o usuário sobre o sucesso do compartilhamento de dados.

`REQ.DC-11420` Na tela de efetivação, exibir mensagem neutra e sem estímulo ou indicação de cancelamento do compartilhamento de dados.

`REQ.DC-11430` Na tela de efetivação, informar o usuário sobre a possibilidade de gerenciamento do compartilhamento de dados na Área de Gestão do Open Finance.

`REQ.DC-16400` Na tela de efetivação, informar o nome da Instituição Transmissora.

`REQ.DC-16500` Na tela de efetivação, informar a data da conclusão do compartilhamento dos dados.

**Cenário: Detalhes do consentimento da conclusão final do compartilhamento de dados**

`REQ.DC-20000` Exibir um resumo da solicitação.

-   Ex.: botão “detalhes” ou “veja mais”.
    

`REQ.DC-11000` No resumo da solicitação, apresentar o prazo e a data final. Em caso de prazo indeterminado, identificar como "Indeterminado" ou termo equivalente.

`REQ.DC-11100` No resumo da solicitação, informar o propósito do uso dos dados compartilhados.

`REQ.DC-11200` No resumo da solicitação, apresentar os tipos de dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito.

`REQ.DC-11300` Informar o usuário sobre os impactos quando algum escopo de dados solicitado inicialmente não for compartilhado e essa ausência impedir o cumprimento integral da funcionalidade, da finalidade ou do benefício oferecido pela Instituição Receptora de Dados.

![image-20261112-235247.png](images/image-20261112-235247.png)

**Cenário: Consentimento recém confirmado**

`REQ.DC-11400` Incluir no ambiente de gestão do Open Finance nos canais digitais as informações e o status do consentimento recém confirmado.

panel\_c1#F4F5F7

## Recomendações - IT

`REC.DC-04200` Na tela de efetivação, inserir botão que direcione o usuário para a área de gestão de consentimentos do Open Finance.

panel\_c1#F4F5F7

## Recomendações - IR

`REC.DC-04200` Na tela de efetivação, inserir botão que direcione o usuário para a área de gestão de consentimentos do Open Finance.
