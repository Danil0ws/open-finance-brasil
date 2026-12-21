# v.25.00.00 Gestão de Compartilhamento de Dados PJ

A seção **Meus Compartilhamentos**, disponível no ambiente Open Finance das Instituições Receptoras e Transmissoras de Dados, permite consultar os dados recebidos e enviados, além dos detalhes e status dos compartilhamentos (ativos, cancelados ou expirados).

Nesse ambiente, também é possível realizar a gestão dos compartilhamentos, com opções para revogar, alterar ou renovar o compartilhamento de dados, conforme as diretrizes específicas de cada ação.

As **Instituições Receptoras de Dados** devem disponibilizar a ação de **revogação** do consentimento. Também podem disponibilizar, de forma opcional, as ações de **alteração e renovação** (padrão ou simplificada). Apesar de opcionais, quando implementadas, essas ações devem seguir os requisitos definidos neste Guia de UX.

As **Instituições Transmissoras de Dados** devem disponibilizar **apenas a ação de revogação** do consentimento. As ações de alteração e renovação devem ser realizadas exclusivamente nas Instituições Receptoras.

![image-20260826-165222.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423827/download)

* * *

#F4F5F7

## Requisitos - IR

**Cenário: Acesso ao Open Finance**

`REQ.DC-00100` Disponibilizar o ambiente Open Finance nos seus canais, incluindo-o no primeiro nível do menu principal, para garantir acesso rápido e fácil ao usuário.

`REQ.DC-00101` Quando aplicável disponibilizar termos e condições de uso somente na área de gestão.

![image-20260826-152404.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423830/download)

**Cenário: Histórico de consentimentos**

`REQ.DC-00200` Disponibilizar, no ambiente Open Finance, uma seção dedicada à exibição do histórico completo de compartilhamentos.

`REQ.DC-00300` Diferenciar claramente os consentimentos transmitidos e recebidos para fins de consulta.

`REQ.DC-00400` Diferenciar claramente os consentimentos conforme o status: ativos, pendentes e inativos (revogados ou expirados).

`REQ.DC-00500` Disponibilizar acesso aos detalhes de cada consentimento no histórico.

`REQ.DC-00600` Nos detalhes do consentimento, exibir a validade do consentimento com o prazo ou data final. No caso de prazo indeterminado, identificar para o usuário como “Indeterminado” ou termo similar.

`REQ.DC-00700` Nos detalhes do consentimento, exibir o escopo dos dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito etc.

`REQ.DC-00710` Nos detalhes do consentimento, exibir a identificação do usuário solicitante em consentimentos com múltiplos aprovadores.

`REQ.DC-00800` Nos detalhes do consentimento, exibir a finalidade do compartilhamento.

`REQ.DC-00900` Quando o consentimento tiver sido renovado por meio da jornada de renovação simplificada, nos detalhes do consentimento, exibir o histórico completo de prazos anteriores.

![image-20260622-035441.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423800/download)

**Cenário: Revogação do consentimento**

`REQ.DC-01000` No histórico e nos detalhes dos consentimentos, disponibilizar ao usuário a opção de revogar qualquer consentimento ativo, seja transmitido ou recebido.

`REQ.DC-01100` Antes da efetivação da revogação, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-01200` Garantir que a revogação do consentimento contemple todos os dados objeto do compartilhamento.

**Nota**

Fica a cargo das Instituições Receptoras de Dados tratar e/ou excluir os dados de acordo com a legislação vigente, incluindo a LGPD.

`REQ.DC-01300` Respeitar, no processo de revogação, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-01400` Após a revogação, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-01500` Notificar a outra instituição quando o usuário realizar a revogação do consentimento.

![image-20260622-035551.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423815/download)

**Cenário: Alteração do consentimento**

> A **alteração do consentimento** é uma experiência facilitada para criação de um novo consentimento com base nos dados de um consentimento prévio. Alterar um consentimento ativo implica revogar o consentimento existente para criar um novo em seu lugar.

**Atenção**

A jornada de alteração do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-03500` Não oferecer jornada de alteração do consentimento.

**Cenário: Renovação padrão do consentimento**

> A **renovação padrão do consentimento** é uma experiência facilitada para criação de um novo consentimento com base nos dados de um consentimento prévio. Caso o consentimento prévio esteja ativo, renová-lo implica revogar o consentimento existente para criar um novo em seu lugar.

**Atenção**

A jornada de renovação padrão do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-03600` Não oferecer jornada de renovação padrão do consentimento.

![image-20260622-035642.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423641/download)

**Nota**

As jornadas de alteração e de renovação padrão são uma forma de otimizar etapas, criando um consentimento com base em informações de outro já existente. São ações tecnicamente idênticas, logo cabe à interface da Instituição Receptora de Dados desenhar cada jornada com a narrativa condizente com as opções de edição oferecidas, como permitir apenas incrementos de prazo em jornadas apresentadas como renovação ou permitir inclusão de mais escopo em jornadas apresentadas como alteração.

**Cenário: Renovação simplificada do consentimento**

> A **renovação simplificada** é uma ação complementar similar à renovação padrão, porém restrita a consentimentos ativos, já que trata da atualização do prazo, sem a substituição do consentimento atual por um novo. É dita simplificada pois dispensa a necessidade de redirecionamento e confirmação na Instituição Transmissora de Dados.

**Aviso**

A jornada de renovação simplificada do consentimento é opcional para as receptoras. No entanto, uma vez que ofereça essa jornada, a IR deve seguir os requisitos abaixo.

`REQ.DC-03700` Não oferecer jornada de renovação simplificada do consentimento.

![image-20260622-035746.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423632/download)#F4F5F7

## Requisitos - IT

**Cenário: Acesso ao Open Finance**

`REQ.DC-00100` Disponibilizar o ambiente Open Finance nos seus canais, incluindo-o no primeiro nível do menu principal, para garantir acesso rápido e fácil ao usuário.

![image-20260826-143114.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423824/download)

`REQ.DC-00101` Quando aplicável disponibilizar termos e condições de uso somente na área de gestão.

![image-20260826-143413.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423821/download)

**Cenário: Histórico de consentimentos**

`REQ.DC-00200` Disponibilizar, no ambiente Open Finance, uma seção dedicada à exibição do histórico completo de compartilhamentos.

`REQ.DC-00300` Diferenciar claramente os consentimentos transmitidos e recebidos para fins de consulta.

`REQ.DC-00400` Diferenciar claramente os consentimentos conforme o status: ativos, pendentes e inativos (revogados ou expirados).

`REQ.DC-00500` Disponibilizar acesso aos detalhes de cada consentimento no histórico.

`REQ.DC-00600` Nos detalhes do consentimento, exibir a validade do consentimento com o prazo ou data final. No caso de prazo indeterminado, identificar para o usuário como “Indeterminado” ou termo similar.

`REQ.DC-00700` Nos detalhes do consentimento, exibir o escopo dos dados compartilhados, como dados cadastrais, contas, cartões de crédito, investimentos e operações de crédito etc.

`REQ.DC-00710` Nos detalhes do consentimento, exibir a identificação do usuário solicitante em consentimentos com múltiplos aprovadores.

**Cenário: Revogação do consentimento**

`REQ.DC-00800` Nos detalhes do consentimento, exibir a finalidade do compartilhamento.

`REQ.DC-00900` Quando o consentimento tiver sido renovado por meio da jornada de renovação simplificada, nos detalhes do consentimento, exibir o histórico completo de prazos anteriores.

`REQ.DC-01000` No histórico e nos detalhes dos consentimentos, disponibilizar ao usuário a opção de revogar qualquer consentimento ativo, seja transmitido ou recebido.

`REQ.DC-01100` Antes da efetivação da revogação, exibir uma tela de confirmação, informando de forma clara as consequências da ação.

`REQ.DC-01200` Garantir que a revogação do consentimento contemple todos os dados objeto do compartilhamento.

`REQ.DC-01300` Respeitar, no processo de revogação, as regras de poderes já estabelecidas nas instituições.

`REQ.DC-01400` Após a revogação, manter o consentimento e seus detalhes acessíveis no histórico, com status e informações devidamente atualizados.

`REQ.DC-01500` Notificar a outra instituição quando o usuário realizar a revogação do consentimento.

**Cenário: Alteração do consentimento**

`REQ.DC-03500` Não oferecer jornada de alteração do consentimento.

**Cenário: Renovação padrão do consentimento**

`REQ.DC-03600` Não oferecer jornada de renovação padrão do consentimento.

**Cenário: Renovação simplificada do consentimento**

`REQ.DC-03700` Não oferecer jornada de renovação simplificada do consentimento.

#F4F5F7

## Recomendações - IR

**Cenário: Onboarding Open Finance**

`REC.DC-00100` Na primeira utilização do usuário, realizar onboarding objetivo, apresentando as funcionalidades disponibilizadas pela instituição no ambiente Open Finance. Disponibilizar, também, link de acesso à **Área do Cidadão** para consulta de informações relacionadas ao Open Finance.

![image-20260826-150939.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423833/download)

**Cenário: Ambiente Open Finance**

`REC.DC-00200` Disponibilizar ao usuário o acesso aos consentimentos logo após o usuário acessar a opção **Open Finance** ou por meio de **Meus compartilhamentos**, acessado pela **Open Finance**.

`REC.DC-00300` Disponibilizar o ambiente Open Finance em áreas dedicadas aos produtos nos canais da instituição para facilitar o acesso do usuário.

`REC.DC-00301` Na tela inicial da área de gestão do Open Finance, exibir opções como “O que é o Open Finance?” e “Ler Termos de Uso” facilitando o acesso a informações essenciais sobre o funcionamento e os direitos do usuário no Open Finance.

`REC.DC-00400` Permitir, de forma opcional para cada instituição, a seleção de mais de um consentimento para revogação, com o objetivo de facilitar a experiência do usuário.

`REC.DC-00500` Disponibilizar, de forma opcional para cada instituição, filtros de busca para facilitar a localização dos consentimentos.

**Cenário: Renovação padrão do consentimento**

`REC.DC-00700` No caso de renovação padrão**,** comunicar o usuário sobre a proximidade da data de vencimento do consentimento, considerando a proporcionalidade em relação ao prazo total do compartilhamento.

`REC.DC-00800` No caso de renovação padrão, permitir a revogação do consentimento anterior após a renovação, caso ele ainda esteja vigente.

**Cenário: Renovação simplificada do consentimento**

`REC.DC-00900` No caso de renovação simplificada, comunicar o usuário sobre a proximidade da data de vencimento do consentimento, considerando a proporcionalidade em relação ao prazo total do compartilhamento.

![image-20260121-172143.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423623/download)#F4F5F7

## Recomendações - IT

**Cenário: Onboarding Open Finance**

`REC.DC-00100` Na primeira utilização do usuário, realizar onboarding objetivo, apresentando as funcionalidades disponibilizadas pela instituição no ambiente Open Finance. Disponibilizar, também, link de acesso à **Área do Cidadão** para consulta de informações relacionadas ao Open Finance.

**Cenário: Ambiente Open Finance**

`REC.DC-00600` As ITs poderão, a seu critério, disponibilizar termos e condições referentes ao serviço de compartilhamento de dados, no Ambiente de Gestão de consentimento.

`REC.DC-00300` Disponibilizar o ambiente Open Finance em áreas dedicadas aos produtos nos canais da instituição para facilitar o acesso do usuário.

`REC.DC-00301` Na tela inicial da área de gestão do Open Finance, exibir opções como “O que é o Open Finance?” e “Ler Termos de Uso” facilitando o acesso a informações essenciais sobre o funcionamento e os direitos do usuário no Open Finance.

![image-20260826-151725.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423818/download)

`REC.DC-00400` Permitir, de forma opcional para cada instituição, a seleção de mais de um consentimento para revogação, com o objetivo de facilitar a experiência do usuário.

`REC.DC-00500` Disponibilizar, de forma opcional para cada instituição, filtros de busca para facilitar a localização dos consentimentos.

`REC.DC-00600` As ITs poderão, a seu critério, disponibilizar termos e condições referentes ao serviço de compartilhamento de dados, no Ambiente de Gestão de consentimento.

* * *

# Status do Compartilhamento de dados

Para padronizar e facilitar o entendimento do usuário nas Jornadas de Compartilhamento de Dados e Iniciação de Pagamento, são apresentados a seguir os status que devem ser apresentados ao usuário.

As tabelas têm como objetivo deixar claro o De/Para entre o status apresentados para o usuário e os status técnicos das APIs.

![image-20260121-172407.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423620/download)#F4F5F7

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

#F4F5F7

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
    

**Nota**

Mais detalhes e informações técnicas sobre os status das APIs de dados cadastrais e transacionais do usuário podem ser encontrados na Área do Desenvolvedor.

#F4F5F7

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

#F4F5F7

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
    

**Nota**

Mais detalhes e informações técnicas sobre os status das APIs de dados cadastrais e transacionais do usuário podem ser encontrados na Área do Desenvolvedor.

#F4F5F7

## Recomendações - IR

**Cenário: Geral**

`REC.DC-01000` Para consentimentos encerrados, apresentar o detalhamento do motivo do encerramento, conforme o `rejection_reason` associado.

`REC.DC-01000` Para consentimentos encerrados, apresentar o detalhamento do motivo do encerramento, conforme o `rejection_reason` associado.

![image-20260121-172443.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172423602/child/attachment/att2172423626/download)#F4F5F7

## Recomendações - IT

**Cenário: Geral**

`REC.DC-01100` Caso o compartilhamento esteja com status ativo, porém, com algum recurso não acessível, a Instituição Receptora dos Dados pode, a seu critério, sinalizar a existência da pendência na lista de consentimento e sugerir que o usuário verifique o detalhamento do consentimento. Fica a critério da instituição apresentar o status isolado por `resource` na consulta do usuário.
