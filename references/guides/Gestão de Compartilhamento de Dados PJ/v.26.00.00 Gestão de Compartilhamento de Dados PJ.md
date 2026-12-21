# v.26.00.00 Gestão de Compartilhamento de Dados PJ

A seção **Meus Compartilhamentos**, disponível no ambiente Open Finance das Instituições Receptoras e Transmissoras de Dados, permite consultar os dados recebidos e enviados, além dos detalhes e status dos compartilhamentos.

Nesse ambiente, também é possível realizar a gestão dos compartilhamentos, com opções para revogar, alterar ou renovar o compartilhamento de dados, conforme as diretrizes específicas de cada ação.

Diferente da Pessoa Física (PF), em que o compartilhamento é individual e direto pelo titular, a gestão para Pessoa Jurídica (PJ) é orientada pelos múltiplos aprovadores e pelos perfis distintos (quem solicita e quem aprova). Além disso, a gestão dos compartilhamentos de PJ requer uma abordagem criteriosa em relação à apresentação dos status.

![image-20261028-204858.png](images/image-20261028-204858.png)

* * *

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Acesso ao Open Finance**

`REQ.DC-00100` Disponibilizar o ambiente Open Finance nos seus canais, incluindo-o no primeiro nível do menu principal, para garantir acesso rápido e fácil ao usuário.

![image-20261009-135836.png](images/image-20261009-135836.png)

**Cenário: Histórico de consentimentos - Geral**

`REQ.DC-00200` Disponibilizar, no ambiente Open Finance, uma seção dedicada à exibição do histórico completo de compartilhamentos.

`REQ.DC-00300` Diferenciar claramente os consentimentos transmitidos e recebidos para fins de consulta.

`REQ.DC-30200` Diferenciar os consentimentos conforme o status:

1.  1.  Ativo - Compartilhamento de dados aprovado;
        
    2.  Pendente - Aguardando aprovação do consentimento;
        
    3.  Cancelado (revogado ou expirado) - Compartilhamento de dados não realizado;
        
    4.  Carregando dados - Carregando os dados de alçadas;
        
    5.  Ativo/Dados em aprovação - Período de aprovação dos dados de alçadas.
        

panel\_c1

**Nota**

-   **Carregando dados:** Esse status ocorre no período entre a aprovação do consentimento e e o carregamento dos dados de alçadas. Ele pode ser utilizado em jornadas com clientes múltiplos sócios;
    
-   **Ativo/Dados em aprovação:** Esse status ocorre logo após o carregamento dos dados nas situações em que há necessidade de múltiplos aprovadores. Ele informa que o consentimento foi aprovado, mas ainda falta aprovação de dados. Ele pode ser utilizado em jornadas com clientes múltiplos sócios.
    

`REQ.DC-20100` No histórico de compartilhamento de dados, permitir que o usuário aplique filtros para facilitar a localização de um compartilhamento.

-   -   Ex.: Filtrar pelo nome da instituição, filtrar pelo status, filtrar pelo prazo de vencimento.
        

`REQ.DC-00950` No histórico de compartilhamento de dados, quando a solicitação estiver pendente, informar de forma explícita que há uma ação necessária do usuário indicando a instituição onde a ação deve ser realizada.

-   Ex.: Aguardando confirmação na Bratech.
    

`REQ.DC-00960` No histórico de compartilhamento de dados, exibir o nome da instituição que está transmitindo o compartilhamento.

`REQ.DC-20200` No histórico de compartilhamento de dados, exibir o logotipo da instituição que está transmitindo o compartilhamento.

`REQ.DC-00970` No histórico de compartilhamento de dados, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação da solicitação do compartilhamento de dados pendente, que deve ser feita em até 24 horas a partir da conclusão da solicitação.

-   Ex.: Confirmar até: 12/12/2026 às 09:11.
    

![image-20261028-205623.png](images/image-20261028-205623.png)

**Cenário: Detalhes de consentimentos - Geral**

`REQ.DC-00500` Disponibilizar acesso aos detalhes de cada consentimento no histórico.

`REQ.DC-00600` Nos detalhes do consentimento, exibir a validade do consentimento com o prazo ou data final. No caso de prazo indeterminado, identificar para o usuário como “Indeterminado” ou termo similar.

`REQ.DC-00700` Nos detalhes do consentimento, exibir o escopo dos dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito etc.

`REQ.DC-00800` Nos detalhes do consentimento, exibir a finalidade do compartilhamento.

`REQ.DC-00900` Quando o consentimento tiver sido renovado por meio da jornada de renovação simplificada, nos detalhes do consentimento, exibir o histórico completo de prazos anteriores.

`REQ.DC-00980` Nos detalhes do compartilhamento de dados, exibir o nome da instituição que está transmitindo o compartilhamento.

`REQ.DC-20300` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status cancelado(revogado ou expirado), informar o usuário o motivo do cancelamento e orientá-lo sobre como iniciar uma nova solicitação.

`REQ.DC-20400` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, orientar o usuário como proceder para concluir a solicitação.

![image-20261029-020827.png](images/image-20261029-020827.png)

**Cenário: Cancelamento de consentimento pendente - Geral**

`REQ.DC-00990` Nos detalhes do compartilhamento de dados, permitir que o usuário cancele a solicitação pendente.

`REQ.DC-00995` Ao confirmar o cancelamento de uma solicitação pendente, exibir mensagem de sucesso informando que a solicitação foi cancelada.

Ex.: Solicitação cancelada com sucesso.​

`REQ.DC-20500` Antes da efetivação do cancelamento, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-20600` Garantir que o cancelamento do consentimento contemple todos os dados objeto do consentimento.

`REQ.DC-20700` Respeitar, no processo de cancelamento, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-20800` Após o cancelamento, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-20900` Notificar a outra instituição quando o usuário realizar o cancelamento do consentimento. 

![image-20261029-020916.png](images/image-20261029-020916.png)

**Cenário: Consentimento pendente - CIBA PJ**

`REQ.DC-00996` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, orientar o usuário a acessar o ambiente Open Finance da IT para confirmar a solicitação.

`REQ.DC-00997` Nos detalhes do compartilhamento de dados, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação da solicitação de compartilhamento de dados pendente, que deve ser feita em até 24 horas a partir da conclusão da solicitação.

`REQ.DC-30300` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, informar o usuário que a solicitação foi encaminhada para os responsáveis para aprovação na instituição transmissora escolhida para compartilhar os dados.

`REQ.DC-30400` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, informar o usuário que os responsáveis para aprovação são pessoas com poderes de aprovação da própria empresa e que os aprovadores não são pessoas que possuem vínculo com a instituição transmissora.

-   Ex.: Não é o gerente do banco.
    

`REQ.DC-30500` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, informar o usuário que a confirmação acontece no aplicativo de cada instituição transmissora escolhida.

![image-20261029-021017.png](images/image-20261029-021017.png)

**Cenário: Consentimento Ativo/Dados em aprovação - Geral**

panel\_c1

**Atenção**

Esse cenário é específico para jornadas que envolvam múltiplos aprovadores de alçadas.

`REQ.DC-30600` Em jornada com múltiplos aprovadores, utilizar o status Ativo/Dados em aprovação após a aprovação do consentimento e verificado que há necessidade de aprovação de dados de alçadas.

`REQ.DC-30700` Em jornada com múltiplos aprovadores, no histórico de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que o consentimento está ativo, porém, com pendência de aprovação de dados.

`REQ.DC-30800` Em jornada com múltiplos aprovadores, no histórico de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para aprovação dos dados, que deve ser feita em até 15 dias a partir da confirmação do consentimento.

-   -   Ex.: Confirmar até: 12/12/2026 às 09:11.
        

`REQ.DC-30900` Em jornada com múltiplos aprovadores, no histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, após o vencimento do prazo de 15 dias para aprovação dos dados ou após todos os dados pendentes terem sido concluídos, atualizar o status de **Ativo/Dados em aprovação** para **Ativo**.

`REQ.DC-31000` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que o consentimento está ativo, porém, com pendência de aprovação de dados.

`REQ.DC-31100` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que os responsáveis foram notificados para aprovação dos dados pendentes na instituição transmissora escolhida.

`REQ.DC-31200` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que os responsáveis para aprovação são pessoas com poderes de aprovação da própria empresa e que os aprovadores não são pessoas que possuem vínculo com a Instituição Transmissora.

-   Ex.: Não é o gerente do banco.
    

`REQ.DC-31300` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que os dados já aprovados estão disponíveis para utilização.

`REQ.DC-31400` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação dos dados pendentes, que deve ser feita em até 15 dias a partir da confirmação do consentimento.

`REQ.DC-31500` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar todos os dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito.

`REQ.DC-31600` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, para cada dado compartilhado, informar:

1.  1.  Qual é a categoria do dado. Ex.: Conta corrente
        
    2.  Qual é o dado. Ex.: CC 01234-9.
        
    3.  Qual é o status do dado. Ex.: aprovado, cancelado, pendente.
        

`REQ.DC-31700` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, caso o dado esteja com status aprovado ou cancelado, informar a data em que ocorreu a aprovação ou cancelamento.

`REQ.DC-31800` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, a medida em que o dado for concluído (aprovado ou não) pelo aprovador responsável, atualizar o status do dado de acordo com sua conclusão.

`REQ.DC-31900` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, após o vencimento do prazo de 15 dias para aprovação dos dados, atualizar o status dos dados que não tiveram ação do aprovador, alterando de pendente para cancelado.

`REQ.DC-32000` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, ordenar os dados de forma que os dados pendentes apareçam em primeiro para facilitar a localização do usuário.

`REQ.DC-32100` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário sobre os impactos quando algum escopo de dados solicitado inicialmente não for compartilhado e essa ausência impedir o cumprimento integral da funcionalidade, da finalidade ou do benefício oferecido pela Instituição Receptora de Dados.

![image-20261029-021113.png](images/image-20261029-021113.png)

**Cenário: Consentimento Carregando dados - Geral**

panel\_c1

**Atenção**

Esse cenário é específico para jornadas que envolvam múltiplos aprovadores de alçadas.

`REQ.DC-32200` Em jornada com múltiplos aprovadores, utilizar o status Carregando dados no período entre o consentimento aprovado na Instituição Transmissora e o tempo para carregamento dos dados.

`REQ.DC-32300` Em jornada com múltiplos aprovadores, no histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário que o consentimento foi aprovado, porém, os dados estão sendo carregados.

`REQ.DC-32400` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário sobre a necessidade de aguardar o carregamento dos dados.

`REQ.DC-32500` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário que após o prazo de carregamento dos dados, o status será atualizado e os dados estarão disponíveis.

![image-20261029-021209.png](images/image-20261029-021209.png)

**Cenário: Consentimento Ativo - Geral**

`REQ.DC-32600` No histórico de compartilhamento de dados, quando o compartilhamento estiver com status Ativo, caso tenha algum dado com status cancelado, informar o usuário sobre a não aprovação do dado.

`REQ.DC-32700` Nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Ativo, caso tenha algum dado com status cancelado, informar o usuário o motivo do cancelamento do dado e orientá-lo sobre como iniciar uma nova solicitação.

`REQ.DC-32800` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo, informar o usuário sobre os impactos quando algum escopo de dados solicitado inicialmente não for compartilhado e essa ausência impedir o cumprimento integral da funcionalidade, da finalidade ou do benefício oferecido pela Instituição Receptora de Dados.

![image-20261029-021255.png](images/image-20261029-021255.png)

**Cenário: Revogação do consentimento - Geral**

`REQ.DC-32900` Nos detalhes do consentimento, disponibilizar ao usuário a opção de revogar qualquer consentimento Ativo, Ativo/Dados em aprovação, Carregando dados ou Liberando acesso seja transmitido ou recebido.

`REQ.DC-01100` Antes da efetivação da revogação, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-01200` Garantir que a revogação do consentimento contemple todos os dados objeto do compartilhamento.

panel\_c1

**Nota**

Fica a cargo das Instituições Receptoras de Dados tratar e/ou excluir os dados de acordo com a legislação vigente, incluindo a LGPD.

`REQ.DC-01300` Respeitar, no processo de revogação, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-01400` Após a revogação, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-01500` Notificar a outra instituição quando o usuário realizar a revogação do consentimento.

![image-20261029-021344.png](images/image-20261029-021344.png)

**Cenário: Alteração do consentimento - Geral**

> A **alteração do consentimento** é uma experiência facilitada para criação de um novo consentimento com base nos dados de um consentimento prévio. Alterar um consentimento ativo implica revogar o consentimento existente para criar um novo em seu lugar.

panel\_c1

**Atenção**

A jornada de alteração do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-01900` Se oferecer a jornada de alteração disponibilizá-la apenas para consentimentos ativos.

`REQ.DC-01600` Se oferecer a jornada de alteração, informar claramente ao usuário que será necessária uma nova confirmação na Instituição Transmissora de Dados, conforme protocolo escolhido pela Instituição Receptora de Dados.

`REQ.DC-01700` Aplicar à jornada de alteração os mesmos requisitos de todas as etapas da jornada de criação de consentimento, excetuando-se as limitações de configuração dos parâmetros inerentes a esses tipos de jornada. Dessa forma, não é necessário apresentar possibilidade de seleção da Instituição Transmissora de Dados nessas jornadas.

`REQ.DC-02000` Se oferecer a jornada de alteração, durante a jornada, apresentar, além das informações do consentimento previstas nos requisitos do Ambiente de Gestão de Consentimentos, ao menos um dos elementos a seguir para caracterizar a jornada como alteração, e não como renovação:

-   Possibilidade de alteração dos dados (inclusão ou exclusão).
    
-   Possibilidade de redução do prazo.
    
-   Possibilidade de alteração da finalidade, para casos em que a Instituição Receptora de Dados tiver mais de uma opção vigente.
    

`REQ.DC-02100` Se oferecer jornada de alteração, quando houver apenas uma finalidade do consentimento, exibi-la explicitamente ao usuário, mesmo que a finalidade utilizada no consentimento anterior não esteja mais vigente na Instituição Receptora de Dados.

`REQ.DC-02200` Após a efetivação da jornada, manter acessíveis no histórico os detalhes do consentimento revogado (pré-alteração) e do novo consentimento (pós-alteração), com status e informações devidamente atualizados.

**Cenário: Renovação padrão do consentimento - Geral**

> A **renovação padrão do consentimento** é uma experiência facilitada para criação de um novo consentimento com base nos dados de um consentimento prévio. Caso o consentimento prévio esteja ativo, renová-lo implica revogar o consentimento existente para criar um novo em seu lugar.

panel\_c1

**Atenção**

A jornada de renovação padrão do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-01800` Aplicar à jornada de renovação os mesmos requisitos de todas as etapas da jornada de criação de consentimento, excetuando-se as limitações de configuração dos parâmetros inerentes a esses tipos de jornada. Dessa forma, não é necessário apresentar possibilidade de seleção da Instituição Transmissora de Dados nessas jornadas.

`REQ.DC-01650` Se oferecer jornada de renovação padrão, informar claramente ao usuário que será necessária uma nova confirmação na instituição Transmissora de Dados, conforme protocolo escolhido pela Instituição Receptora de Dados.

`REQ.DC-02300` Não permitir a alteração do escopo de dados compartilhados ou a alteração da Instituição Transmissora de Dados.

`REQ.DC-02400` Permitir a alteração da finalidade apenas nos casos em que houver necessidade de atualização por parte da Instituição Receptora de Dados.

`REQ.DC-02500` Calcular a nova data de validade do consentimento a partir da data em que ocorrer a renovação, permitindo ao usuário modificá-la apenas para uma data posterior à data de expiração vigente.

-   Ex.: Caso um consentimento tenha vigência de 01/01/2023 a 01/01/2024 (prazo de 12 meses), em qualquer opção de prazo apresentada ao usuário e independentemente do momento da renovação, a data final do consentimento renovado deve ser sempre posterior à data final do consentimento original.
    

`REQ.DC-02600` Após a efetivação da jornada, manter acessíveis no histórico os detalhes do consentimento revogado (pré-renovação) e do novo consentimento (pós-renovação), com status e informações devidamente atualizados.

panel\_c1

**Nota**

As jornadas de alteração e de renovação padrão são uma forma de otimizar etapas, criando um consentimento com base em informações de outro já existente. São ações tecnicamente idênticas, logo cabe à interface da Instituição Receptora de Dados desenhar cada jornada com a narrativa condizente com as opções de edição oferecidas, como permitir apenas incrementos de prazo em jornadas apresentadas como renovação ou permitir inclusão de mais escopo em jornadas apresentadas como alteração.

**Cenário: Renovação simplificada do consentimento - Geral**

> A **renovação simplificada** é uma ação complementar similar à renovação padrão, porém restrita a consentimentos ativos, já que trata da atualização do prazo, sem a substituição do consentimento atual por um novo. É dita simplificada pois dispensa a necessidade de redirecionamento e confirmação na Instituição Transmissora de Dados.

panel\_c1

**Aviso**

A jornada de renovação simplificada do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-02700` Se oferecer a renovação simplificada, disponibilizá-la apenas para os consentimentos ativos.

`REQ.DC-02800` Para atualização do prazo de vigência do consentimento, realizar a comunicação entre a Instituição Receptora de Dados e a Instituição Transmissora de Dados exclusivamente via _backend_, sem direcionar o usuário para confirmação no ambiente da Instituição Transmissora de Dados.

`REQ.DC-02900` Não alterar o escopo de dados compartilhados, ou a Instituição Transmissora de Dados.

`REQ.DC-03000` Alterar a finalidade apenas quando houver necessidade de atualização por parte da Instituição Receptora de Dados, desde que não resulte em alteração do escopo de dados, comunicando de forma clara ao usuário o novo objetivo do compartilhamento.

`REQ.DC-03100` Calcular a nova data de validade do consentimento a partir da data em que ocorrer a renovação, permitindo ao usuário modificá-la apenas para uma data posterior à data de expiração vigente, inclusive para prazo indeterminado.

-   Ex.: Caso um consentimento tenha vigência de 01/01/2023 a 01/01/2024 (prazo de 12 meses), em qualquer opção de prazo apresentada ao usuário e independentemente do momento da renovação, a data final do consentimento renovado deve ser sempre posterior à data final do consentimento original.
    

`REQ.DC-03200` Não oferecer a renovação simplificada de consentimentos que envolvam múltiplas alçadas.

`REQ.DC-03300` Ao final do processo exibir uma tela de sucesso ou insucesso com a resposta da IT, em padrão visual semelhante ao da tela de efetivação, reforçando ao usuário se a renovação foi concluída ou não com sucesso.

`REQ.DC-03400` Em caso de insucesso da renovação de forma simplificada, exibir mensagens conforme o motivo do erro retornado, conforme exemplos a seguir:

-   `DEPENDE_MULTIPLA_ALCADA`: “O compartilhamento de dados não pôde ser renovado pois depende de múltipla alçada.”.
    
-   `DATA_EXPIRACAO_INVALIDA`: “O compartilhamento de dados não pôde ser renovado pois a data final ficou anterior à data de requisição do pedido de renovação ou igual à data de expiração atual ou diferente de prazo indeterminado e maior que 12 meses da data de requisição do pedido de renovação.”
    
-   `REFRESH_TOKEN_JWT`: “O compartilhamento de dados não pôde ser renovado com esta Instituição Transmissora.”
    
-   `ESTADO_CONSENTIMENTO_INVALIDO`: “O compartilhamento de dados não pôde ser renovado pois está encerrado ou foi cancelado.”
    
-   `ERRO GENÉRICO`: “O compartilhamento de dados não pôde ser renovado devido a problemas técnicos. Tente novamente mais tarde.”
    

`REQ.DC-33000` Não oferecer renovação simplificada quando o operador solicitante for diferente do operador aprovador original do consentimento.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Acesso ao Open Finance**

`REQ.DC-00100` Disponibilizar o ambiente Open Finance nos seus canais, incluindo-o no primeiro nível do menu principal, para garantir acesso rápido e fácil ao usuário.

`REQ.DC-00101` Quando aplicável disponibilizar termos e condições de uso somente na área de gestão.

![image-20261012-140149.png](images/image-20261012-140149.png)

**Cenário: Histórico de consentimentos - Geral**

`REQ.DC-00200` Disponibilizar, no ambiente Open Finance, uma seção dedicada à exibição do histórico completo de compartilhamentos.

`REQ.DC-00300` Diferenciar claramente os consentimentos transmitidos e recebidos para fins de consulta.

`REQ.DC-30200` Diferenciar os consentimentos conforme o status:

1.  1.  Ativo - Compartilhamento de dados aprovado;
        
    2.  Pendente - Aguardando aprovação do consentimento;
        
    3.  Cancelado (revogado ou expirado) - Compartilhamento de dados não realizado;
        
    4.  Carregando dados - Carregando os dados de alçadas;
        
    5.  Ativo/Dados em aprovação - Período de aprovação dos dados de alçadas.
        

panel\_c1

**Nota**

-   **Carregando dados:** Esse status ocorre no período entre a aprovação do consentimento e e o carregamento dos dados de alçadas. Ele pode ser utilizado em jornadas com clientes múltiplos sócios;
    
-   **Ativo/Dados em aprovação:** Esse status ocorre logo após o carregamento dos dados nas situações em que há necessidade de múltiplos aprovadores. Ele informa que o consentimento foi aprovado, mas ainda falta aprovação de dados. Ele pode ser utilizado em jornadas com clientes múltiplos sócios.
    

`REQ.DC-20100` No histórico de compartilhamento de dados, permitir que o usuário aplique filtros para facilitar a localização de um compartilhamento.

-   -   Ex.: Filtrar pelo nome da instituição, filtrar pelo status, filtrar pelo prazo de vencimento.
        

`REQ.DC-00720` No histórico de compartilhamento de dados, exibir o nome da instituição que está recebendo o compartilhamento.

`REQ.DC-33100` No histórico de compartilhamento de dados, exibir o logotipo da instituição que está recebendo o compartilhamento.

![image-20261029-021501.png](images/image-20261029-021501.png)

**Cenário: Detalhes de consentimentos - Geral**

`REQ.DC-00500` Disponibilizar acesso aos detalhes de cada consentimento no histórico.

`REQ.DC-00600` Nos detalhes do consentimento, exibir a validade do consentimento com o prazo ou data final. No caso de prazo indeterminado, identificar para o usuário como “Indeterminado” ou termo similar.

`REQ.DC-00700` Nos detalhes do consentimento, exibir o escopo dos dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito etc.

`REQ.DC-33200` Nos detalhes do consentimento, informar o nome do solicitante do compartilhamento de dados conforme foi enviado pela Instituição Receptora.

`REQ.DC-33300` Nos detalhes do consentimento, informar o nome e CNPJ da empresa solicitante.

`REQ.DC-00730` Nos detalhes do compartilhamento de dados, exibir o nome da instituição que está recebendo o compartilhamento.

![image-20261029-021547.png](images/image-20261029-021547.png)

**Cenário: Cancelamento de consentimento pendente - Geral**

`REQ.DC-00990` Nos detalhes do compartilhamento de dados, permitir que o usuário cancele a solicitação pendente.

`REQ.DC-00995` Ao confirmar o cancelamento de uma solicitação pendente, exibir mensagem de sucesso informando que a solicitação foi cancelada.

Ex.: Solicitação cancelada com sucesso.​

`REQ.DC-20500` Antes da efetivação do cancelamento, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-20600` Garantir que o cancelamento do consentimento contemple todos os dados objeto do consentimento.

`REQ.DC-20700` Respeitar, no processo de cancelamento, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-20800` Após o cancelamento, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-20900` Notificar a outra instituição quando o usuário realizar o cancelamento do consentimento. 

![image-20261029-021637.png](images/image-20261029-021637.png)

**Cenário: CIBA PJ**

`REQ.DC-33400` Caso o usuário tenha acesso a Instituição Transmissora conforme os requisitos de autenticação da Etapa 3 da jornada de compartilhamento de dados e, caso ele não tenha poder de aprovação de compartilhamento, permitir que ele consiga acessar a área de gestão do Open Finance para visualizar o histórico e os detalhes dos consentimentos.

**Cenário: Histórico dos consentimentos - CIBA PJ**

`REQ.DC-00760` No histórico de compartilhamento de dados, quando a solicitação estiver pendente, informar de forma explícita que há uma ação necessária do usuário.

-   Ex.: Aguardando confirmação.
    

`REQ.DC-00770` No histórico de compartilhamento de dados, quando a solicitação estiver pendente, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação do compartilhamento, que deve ser feita em até 24 horas a partir da conclusão da solicitação.

-   Ex.: Confirmar até: 12/12/2026 às 09:11.
    

![image-20261012-141300.png](images/image-20261012-141300.png)

**Cenário: Detalhes do consentimento - CIBA PJ**

`REQ.DC-33500` Nos detalhes do compartilhamento de dados, informar o nome completo de todos os aprovadores de consentimento.

**Cenário: Consentimento pendente - CIBA PJ**

`REQ.DC-00780` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação do compartilhamento, que deve ser feita em até 24 horas a partir da conclusão da solicitação.

`REQ.DC-33600` Nos detalhes do compartilhamento de dados, quando a solicitação estiver pendente, permitir que o usuário avance para etapa de confirmação do consentimento, caso ele tenha poderes de aprovação.

`REQ.DC-33700` Ao ser direcionado para a etapa de confirmação, seguir os requisitos das etapas de confirmação e efetivação conforme constam na jornada de compartilhamento de dados.

![image-20261113-003837.png](images/image-20261113-003837.png)

**Cenário: Consentimento Ativo/Dados em aprovação - Geral**

panel\_c1

**Atenção**

Esse cenário é específico para jornadas que envolvam múltiplos aprovadores de alçadas.

`REQ.DC-30600` Em jornada com múltiplos aprovadores, utilizar o status Ativo/Dados em aprovação após a aprovação do consentimento e verificado que há necessidade de aprovação de dados de alçadas.

`REQ.DC-30700` Em jornada com múltiplos aprovadores, no histórico de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que o consentimento está ativo, porém, com pendência de aprovação de dados.

`REQ.DC-30800` Em jornada com múltiplos aprovadores, no histórico de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para aprovação dos dados, que deve ser feita em até 15 dias a partir da confirmação do consentimento.

-   -   Ex.: Confirmar até: 12/12/2026 às 09:11.
        

`REQ.DC-30900` Em jornada com múltiplos aprovadores, no histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, após o vencimento do prazo de 15 dias para aprovação dos dados ou após todos os dados pendentes terem sido concluídos, atualizar o status de **Ativo/Dados em aprovação** para **Ativo**.

`REQ.DC-31000` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário que o consentimento está ativo, porém, com pendência de aprovação de dados.

`REQ.DC-31400` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar a data, contendo dia, mês e ano e o horário limite contendo horas e minutos para a confirmação dos dados pendentes, que deve ser feita em até 15 dias a partir da confirmação do consentimento.

`REQ.DC-31500` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar todos os dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito.

`REQ.DC-31650` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, para cada dado compartilhado, informar:

1.  1.  Qual é a categoria do dado. Ex.: Conta corrente
        
    2.  Qual é o dado. Ex.: CC 01234-9.
        
    3.  Qual é o status do dado. Ex.: aprovado, cancelado, pendente.
        
    4.  Qual é o nome completo do responsável pela aprovação do dado.
        

`REQ.DC-31700` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, caso o dado esteja com status aprovado ou cancelado, informar a data em que ocorreu a aprovação ou cancelamento.

`REQ.DC-31800` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, a medida em que o dado for concluído (aprovado ou não) pelo aprovador responsável, atualizar o status do dado de acordo com sua conclusão.

`REQ.DC-31900` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, após o vencimento do prazo de 15 dias para aprovação dos dados, atualizar o status dos dados que não tiveram ação do aprovador, alterando de pendente para cancelado.

`REQ.DC-32000` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, ordenar os dados de forma que os dados pendentes apareçam em primeiro para facilitar a localização do usuário.

`REQ.DC-32100` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, informar o usuário sobre os impactos quando algum escopo de dados solicitado inicialmente não for compartilhado e essa ausência impedir o cumprimento integral da funcionalidade, da finalidade ou do benefício oferecido pela Instituição Receptora de Dados.

`REQ.DC-33800` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, permitir que o usuário avance para etapa de confirmação do dado, caso ele tenha poderes de aprovação.

![image-20261113-004132.png](images/image-20261113-004132.png)

**Cenário: Consentimento Carregando dados - Geral**

panel\_c1

**Atenção**

Esse cenário é específico para jornadas que envolvam múltiplos aprovadores de alçadas.

`REQ.DC-32200` Em jornada com múltiplos aprovadores, utilizar o status Carregando dados no período entre o consentimento aprovado na Instituição Transmissora e o tempo para carregamento dos dados.

`REQ.DC-32300` Em jornada com múltiplos aprovadores, no histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário que o consentimento foi aprovado, porém, os dados estão sendo carregados.

`REQ.DC-32400` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário sobre a necessidade de aguardar o carregamento dos dados.

`REQ.DC-32500` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Carregando dados, informar o usuário que após o prazo de carregamento dos dados, o status será atualizado e os dados estarão disponíveis.

![image-20261029-022007.png](images/image-20261029-022007.png)

**Cenário: Consentimento Ativo - Geral**

`REQ.DC-33900` Nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Ativo, caso tenha algum dado com status cancelado, informar o usuário o motivo do cancelamento do dado.

`REQ.DC-34000` Nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Ativo, exibir o nome do aprovador do consentimento.

![image-20261029-022056.png](images/image-20261029-022056.png)

**Cenário: Revogação do consentimento - Geral**

`REQ.DC-32900` Nos detalhes do consentimento, disponibilizar ao usuário a opção de revogar qualquer consentimento Ativo, Ativo/Dados em aprovação, Carregando dados ou Liberando acesso seja transmitido ou recebido.

`REQ.DC-01100` Antes da efetivação da revogação, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-01200` Garantir que a revogação do consentimento contemple todos os dados objeto do compartilhamento.

`REQ.DC-01300` Respeitar, no processo de revogação, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-01400` Após a revogação, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-01500` Notificar a outra instituição quando o usuário realizar a revogação do consentimento.

![image-20261029-022153.png](images/image-20261029-022153.png)

**Cenário: Alteração do consentimento - Geral**

`REQ.DC-03500` Não oferecer jornada de alteração do consentimento.

**Cenário: Renovação padrão do consentimento - Geral**

`REQ.DC-03600` Não oferecer jornada de renovação padrão do consentimento.

**Cenário: Renovação simplificada do consentimento - Geral**

`REQ.DC-03700` Não oferecer jornada de renovação simplificada do consentimento.

panel\_c1#F4F5F7

## Recomendações - IR

**Cenário: Onboarding Open Finance**

`REC.DC-00100` Na primeira utilização do usuário, realizar onboarding objetivo, apresentando as funcionalidades disponibilizadas pela instituição no ambiente Open Finance. Disponibilizar, também, link de acesso à **Área do Cidadão** para consulta de informações relacionadas ao Open Finance.

![image-20261113-004336.png](images/image-20261113-004336.png)

**Cenário: Ambiente Open Finance**

`REC.DC-00200` Disponibilizar ao usuário o acesso aos consentimentos logo após o usuário acessar a opção **Open Finance** ou por meio de **Meus compartilhamentos**, acessado pela **Open Finance**.

`REC.DC-00300` Disponibilizar o ambiente Open Finance em áreas dedicadas aos produtos nos canais da instituição para facilitar o acesso do usuário.

`REC.DC-00301` Na tela inicial da área de gestão do Open Finance, exibir opções como “O que é o Open Finance?” e “Ler Termos de Uso” facilitando o acesso a informações essenciais sobre o funcionamento e os direitos do usuário no Open Finance.

`REC.DC-00400` Permitir, de forma opcional para cada instituição, a seleção de mais de um consentimento para revogação, com o objetivo de facilitar a experiência do usuário.

`REC.DC-00500` Disponibilizar, de forma opcional para cada instituição, filtros de busca para facilitar a localização dos consentimentos.

![image-20261113-004414.png](images/image-20261113-004414.png)

**Cenário: Histórico dos consentimentos - Geral**

`REC.DC-00650` No histórico e nos detalhes de compartilhamento de dados, quando a solicitação estiver pendente, exibir contador regressivo do prazo para confirmação da solicitação de compartilhamento de dados.

`REC.DC-04500` Diferenciar os consentimentos conforme o status:

1.  1.  Liberando acesso - Carregando os dados enquanto o token de acesso é gerado.
        

panel\_c1

**Nota**

-   **Liberando acesso:** Esse status ocorre no período entre a aprovação do consentimento na IT e a geração do token de acesso da IR. Ele pode ser utilizado em jornadas com clientes MEI ou socio único utilizando CIBA.
    

**Cenário: Liberando acesso - CIBA PJ**

`REC.DC-04600` Utilizar o status Liberando acesso no período entre o consentimento aprovado na Instituição Transmissora e o tempo para carregamento os dados.

`REC.DC-04700` No histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário que o consentimento foi aprovado, porém, os dados estão sendo carregados.

`REC.DC-04800` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário sobre a necessidade de aguardar o carregamento dos dados.

`REC.DC-04900` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário que após o prazo de carregamento dos dados, o status será atualizado e os dados estarão disponíveis.

**Cenário: Renovação padrão do consentimento - Geral**

`REC.DC-00700` No caso de renovação padrão**,** comunicar o usuário sobre a proximidade da data de vencimento do consentimento, considerando a proporcionalidade em relação ao prazo total do compartilhamento.

`REC.DC-00800` No caso de renovação padrão, permitir a revogação do consentimento anterior após a renovação, caso ele ainda esteja vigente.

**Cenário: Renovação simplificada do consentimento - Geral**

`REC.DC-00900` No caso de renovação simplificada, comunicar o usuário sobre a proximidade da data de vencimento do consentimento, considerando a proporcionalidade em relação ao prazo total do compartilhamento.

**Cenário: Consentimento Ativo/Dados em aprovação - Geral**

`REC.DC-05100` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, caso o dado necessite de mais informações, deixar oculto, mas permitindo que ele permaneça acessível a partir da interação do usuário.

1.  1.  Ex.: Botão de ver detalhes.
        

panel\_c1#F4F5F7

## Recomendações - IT

**Cenário: Onboarding Open Finance**

`REC.DC-00100` Na primeira utilização do usuário, realizar onboarding objetivo, apresentando as funcionalidades disponibilizadas pela instituição no ambiente Open Finance. Disponibilizar, também, link de acesso à **Área do Cidadão** para consulta de informações relacionadas ao Open Finance.

**Cenário: Ambiente Open Finance**

`REC.DC-00200` Disponibilizar ao usuário o acesso aos consentimentos logo após o usuário acessar a opção **Open Finance** ou por meio de **Meus compartilhamentos**, acessado pela **Open Finance**.

`REC.DC-00300` Disponibilizar o ambiente Open Finance em áreas dedicadas aos produtos nos canais da instituição para facilitar o acesso do usuário.

`REC.DC-00301` Na tela inicial da área de gestão do Open Finance, exibir opções como “O que é o Open Finance?” e “Ler Termos de Uso” facilitando o acesso a informações essenciais sobre o funcionamento e os direitos do usuário no Open Finance.

![image-20261113-004505.png](images/image-20261113-004505.png)

`REC.DC-00400` Permitir, de forma opcional para cada instituição, a seleção de mais de um consentimento para revogação, com o objetivo de facilitar a experiência do usuário.

`REC.DC-00500` Disponibilizar, de forma opcional para cada instituição, filtros de busca para facilitar a localização dos consentimentos.

`REC.DC-00600` As ITs poderão, a seu critério, disponibilizar termos e condições referentes ao serviço de compartilhamento de dados, no Ambiente de Gestão de consentimento.

**Cenário: Histórico dos consentimentos - Geral**

`REC.DC-00650` No histórico e nos detalhes de compartilhamento de dados, quando a solicitação estiver pendente, exibir contador regressivo do prazo para confirmação da solicitação de compartilhamento de dados.

`REC.DC-04500` Diferenciar os consentimentos conforme o status:

1.  1.  Liberando acesso - Carregando os dados enquanto o token de acesso é gerado.
        

panel\_c1

**Nota**

-   **Liberando acesso:** Esse status ocorre no período entre a aprovação do consentimento na IT e a geração do token de acesso da IR. Ele pode ser utilizado em jornadas com clientes MEI ou socio único utilizando CIBA
    

**Cenário: Liberando acesso - CIBA PJ**

`REC.DC-04600` Utilizar o status Liberando acesso no período entre o consentimento aprovado na Instituição Transmissora e o tempo para carregamento os dados.

`REC.DC-04700` No histórico e nos detalhes de compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário que o consentimento foi aprovado, porém, os dados estão sendo carregados.

`REC.DC-04800` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário sobre a necessidade de aguardar o carregamento dos dados.

`REC.DC-04900` Nos detalhes do compartilhamento de dados, quando o compartilhamento estiver com status Liberando acesso, informar o usuário que após o prazo de carregamento dos dados, o status será atualizado e os dados estarão disponíveis.

**Cenário: Consentimento Ativo/Dados em aprovação - Geral**

`REC.DC-05100` Em jornada com múltiplos aprovadores, nos detalhes do compartilhamento de dados, quando o compartilhamento estiver Ativo/Dados em aprovação, caso o dado necessite de mais informações, deixar oculto, mas permitindo que ele permaneça acessível a partir da interação do usuário.

1.  1.  Ex.: Botão de ver detalhes.
        

* * *

# Status do Compartilhamento de dados

Para padronizar e facilitar o entendimento do usuário nas Jornadas de Compartilhamento de Dados e Iniciação de Pagamento, são apresentados a seguir os status que devem ser apresentados ao usuário.

As tabelas têm como objetivo deixar claro o De/Para entre o status apresentados para o usuário e os status técnicos das APIs.

panel\_c1#F4F5F7

## Requisitos - IR

**Cenário: Geral**

`REQ.DC-03800` O status do compartilhamento deve estar relacionado com a combinação do status do consentimento e, conforme aplicável, das `resources` associadas a ele e do efetivo compartilhamento de dados cadastrais.  
`PENDING AUTHORISATION` > `AVAILABLE` \> `TEMPORARILY UNAVAILABLE` > `UNAVAILABLE`

-   Por exemplo: se um consentimento vigente está compartilhando normalmente dados de cadastro e transacionais, mas tem algum recurso com status `UNAVAILABLE`, o status para o usuário deve ser **Ativo**, pois status `AVAILABLE` na ordem de precedência, vem antes do status `UNAVAILABLE` . Por outro lado, se algum recurso está com status `PENDING AUTHORISATION`, então o status para o usuário final deve ser **Pendente de autorização**.  
    Confira outros exemplos para casos de API com diferentes status a seguir.
    

**STATUS PARA USUÁRIO FINAL**

**CONSENTIMENTO**

**RECURSO DE SELEÇÃO AGRUPADA (OPERAÇÃO DE CRÉDITO, INVESTIMENTO, CÂMBIO)**

**RECURSOS DE SELEÇÃO INDIVIDUAL (CONTA OU CARTÃO)**

**PERMISSÃO PARA DADOS CADASTRAIS**

Ativo

AUTHORISED

AVAILABLE

UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

UNAVAILABLE

AVAILABLE

SIM/NÃO

Ativo

AUTHORISED

AVAILABLE

TEMPORARILY UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

NÃO SOLICITOU PERMISSÕES¹

NÃO SOLICITOU PERMISSÕES¹

SIM

Ativo²

AUTHORISED

UNAVAILABLE

UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

TEMPORARILY UNAVAILABLE

UNAVAILABLE

SIM

Temporariamente indisponível

AUTHORISED

TEMPORARILY UNAVAILABLE

UNAVAILABLE

NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

AVAILABLE

SIM/NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

TEMPORARILY UNAVAILABLE

SIM/NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

UNAVAILABLE

SIM/NÃO

panel\_c1#F4F5F7

1 Usuário não solicitou permissões dos produtos

2 Considerando que o usuário manteve relacionamento com a instituição transmissora

`REQ.DC-03900` Caso haja diferentes status de recursos em um mesmo consentimento (`AVAILABLE`, `PENDING_AUTHORISATION`, `TEMPORARILY UNAVAILABLE` e `UNAVAILABLE`) e considerando, também, se há ou não impedimento no tráfego de dados cadastrais (pois não geram recursos listáveis na API Resources) , o peso de cada status para consolidação e demonstração do status do consentimento deve observar o seguinte:

**STATUS PARA USUÁRIO FINAL**

**CONSENTIMENTO**

**RECURSO DE SELEÇÃO AGRUPADA (OPERAÇÃO DE CRÉDITO, INVESTIMENTO, CÂMBIO)**

**RECURSOS DE SELEÇÃO INDIVIDUAL (CONTA OU CARTÃO)**

**PERMISSÃO PARA DADOS CADASTRAIS**

Aguardando aprovação

AUTHORISED

AVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AUTHORISED

TEMPORARILY UNAVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AUTHORISED

UNAVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AWAITING\_AUTHORISATION

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

Vencido

REJECTED

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

Encerrado

REJECTED

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

`REQ.DC-03950` Os `rejections_reasons` podem ser utilizados para mostrar detalhes sobre os status. Para três deles, temos os seguintes requisitos:

1.  `INTERNAL_SECURITY_REASON`: por se tratar de um consentimento rejeitado devido às políticas de segurança aplicadas pela Instituição Transmissora (prevenção a fraudes), não deverão ser utilizados, na consulta do detalhamento do consentimento, termos que afirmem se tratar de fraude.
    
2.  `CONSENT_MAX_DATE_REACHED`: deve ser mostrado ao usuário com o status **Vencido.**
    
3.  `CONSENT_EXPIRED`, `CUSTOMER_MANUALLY_REJECTED` e `CONSENT_ TECHNICAL_ISSUE`: não precisam ser demonstrados na consulta dos consentimentos, pois o usuário não chegou a concluir sua solicitação.
    
4.  `CUSTOMER_MANUALLY_REVOKED`: deve ser mostrado ao usuário com o status **Encerrado**.
    

panel\_c1

**Nota**

Mais detalhes e informações técnicas sobre os status das APIs de dados cadastrais e transacionais do usuário podem ser encontrados na Área do Desenvolvedor.

panel\_c1#F4F5F7

## Requisitos - IT

**Cenário: Geral**

`REQ.DC-03800` O status do compartilhamento deve estar relacionado com a combinação do status do consentimento e, conforme aplicável, das `resources` associadas a ele e do efetivo compartilhamento de dados cadastrais.  
`PENDING AUTHORISATION` > `AVAILABLE` \> `TEMPORARILY UNAVAILABLE` > `UNAVAILABLE`

-   Por exemplo: se um consentimento vigente está compartilhando normalmente dados de cadastro e transacionais, mas tem algum recurso com status `UNAVAILABLE`, o status para o usuário deve ser **Ativo**, pois status `AVAILABLE` na ordem de precedência, vem antes do status `UNAVAILABLE` . Por outro lado, se algum recurso está com status `PENDING AUTHORISATION`, então o status para o usuário final deve ser **Pendente de autorização**.  
    Confira outros exemplos para casos de API com diferentes status a seguir.
    

**STATUS PARA USUÁRIO FINAL**

**CONSENTIMENTO**

**RECURSO DE SELEÇÃO AGRUPADA (OPERAÇÃO DE CRÉDITO, INVESTIMENTO, CÂMBIO)**

**RECURSOS DE SELEÇÃO INDIVIDUAL (CONTA OU CARTÃO)**

**PERMISSÃO PARA DADOS CADASTRAIS**

Ativo

AUTHORISED

AVAILABLE

UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

UNAVAILABLE

AVAILABLE

SIM/NÃO

Ativo

AUTHORISED

AVAILABLE

TEMPORARILY UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

NÃO SOLICITOU PERMISSÕES¹

NÃO SOLICITOU PERMISSÕES¹

SIM

Ativo²

AUTHORISED

UNAVAILABLE

UNAVAILABLE

SIM/NÃO

Ativo

AUTHORISED

TEMPORARILY UNAVAILABLE

UNAVAILABLE

SIM

Temporariamente indisponível

AUTHORISED

TEMPORARILY UNAVAILABLE

UNAVAILABLE

NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

AVAILABLE

SIM/NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

TEMPORARILY UNAVAILABLE

SIM/NÃO

Aguardando aprovação

AUTHORISED

PENDING AUTHORISATION

UNAVAILABLE

SIM/NÃO

panel\_c1#F4F5F7

1 Usuário não solicitou permissões dos produtos

2 Considerando que o usuário manteve relacionamento com a instituição transmissora

`REQ.DC-03900` Caso haja diferentes status de recursos em um mesmo consentimento (`AVAILABLE`, `PENDING_AUTHORISATION`, `TEMPORARILY UNAVAILABLE` e `UNAVAILABLE`) e considerando, também, se há ou não impedimento no tráfego de dados cadastrais (pois não geram recursos listáveis na API Resources) , o peso de cada status para consolidação e demonstração do status do consentimento deve observar o seguinte:

**STATUS PARA USUÁRIO FINAL**

**CONSENTIMENTO**

**RECURSO DE SELEÇÃO AGRUPADA (OPERAÇÃO DE CRÉDITO, INVESTIMENTO, CÂMBIO)**

**RECURSOS DE SELEÇÃO INDIVIDUAL (CONTA OU CARTÃO)**

**PERMISSÃO PARA DADOS CADASTRAIS**

Aguardando aprovação

AUTHORISED

AVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AUTHORISED

TEMPORARILY UNAVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AUTHORISED

UNAVAILABLE

PENDING AUTHORISATION

SIM/NÃO

Aguardando aprovação

AWAITING\_AUTHORISATION

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

Vencido

REJECTED

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

Encerrado

REJECTED

NÃO SE APLICA

NÃO SE APLICA

NÃO SE APLICA

`REQ.DC-03950` Os `rejections_reasons` podem ser utilizados para mostrar detalhes sobre os status. Para três deles, temos os seguintes requisitos:

1.  `INTERNAL_SECURITY_REASON`: por se tratar de um consentimento rejeitado devido às políticas de segurança aplicadas pela Instituição Transmissora (prevenção a fraudes), não deverão ser utilizados, na consulta do detalhamento do consentimento, termos que afirmem se tratar de fraude.
    
2.  `CONSENT_MAX_DATE_REACHED`: deve ser mostrado ao usuário com o status **Vencido.**
    
3.  `CONSENT_EXPIRED`, `CUSTOMER_MANUALLY_REJECTED` e `CONSENT_ TECHNICAL_ISSUE`: não precisam ser demonstrados na consulta dos consentimentos, pois o usuário não chegou a concluir sua solicitação.
    
4.  `CUSTOMER_MANUALLY_REVOKED`: deve ser mostrado ao usuário com o status **Encerrado**.
    

panel\_c1

**Nota**

Mais detalhes e informações técnicas sobre os status das APIs de dados cadastrais e transacionais do usuário podem ser encontrados na Área do Desenvolvedor.

panel\_c1#F4F5F7

## Recomendações - IR

**Cenário: Geral**

`REC.DC-01000` Para consentimentos encerrados, apresentar o detalhamento do motivo do encerramento, conforme o `rejection_reason` associado.

`REC.DC-01100` Caso o compartilhamento esteja com status ativo, porém, com algum recurso não acessível, a Instituição Receptora dos Dados pode, a seu critério, sinalizar a existência da pendência na lista de consentimento e sugerir que o usuário verifique o detalhamento do consentimento. Fica a critério da instituição apresentar o status isolado por `resource` na consulta do usuário.

panel\_c1#F4F5F7

## Recomendações - IT

**Cenário: Geral**

`REC.DC-01000` Para consentimentos encerrados, apresentar o detalhamento do motivo do encerramento, conforme o `rejection_reason` associado.
