# FAQ - JSR - v2.3.0-rc.1 - [SV] Vínculo de dispositivo

**Esse conteúdo está em evolução e pode receber atualizações a qualquer momento.**

**Pergunta**

**Resposta**

**Categoria**

**Subcategoria**

A revogação de um vínculo implica no cancelamento de pagamentos agendados onde o consentimento foi autorizado a partir desse vínculo?

O vínculo foi utilizado para autorizar o consentimento, o consentimento permitiu a realização dos pagamentos. Como o vínculo e o consentimento são entidades separadas, a revogação do vínculo não deve implicar no cancelamento dos pagamentos agendados a partir do consentimento autorizado.

Fluxo

Operação

Existe algum tratamento específico a ser dado para algum dos diferentes motivos de rejeição? (Ex: Fraude, Revogação feita pelo cliente)

Não está previsto nenhum tratamento específico para rejeições de solicitações provenientes da Jornada sem redirecionamento, os motivos de rejeição de pagamentos e consentimento devem ser aplicados conforme previstos na versão corrente da API de Pagamentos. Para os motivos de rejeição dos vínculos deve-se seguir os motivos presentes na versão corrente da API de vínculo. 

Fluxo

Operação

Como funciona a múltiplas alçadas para solicitações de pagamento via Jornada sem redirecionamento?

O vínculo é utilizado para aprovação do consentimento. Se o consentimento em si possuir múltiplas alçadas aprovadoras, a aprovação via jornada representará apenas o primeiro aprovador, sendo necessário recolher as demais aprovações conforme processo interno de cada detentora

Fluxo

Operação

É necessário disponibilizar ao cliente um ambiente de gestão de vínculos de dispositivo tanto na detentora quanto na iniciadora, já que ambas devem possibilitar a revogação de um vínculo?

Sim. A detentoras de contas e iniciadoras de pagamentos devem prover um ambiente para gestão dos vínculos dos dispositivos de modo a facilitar a interação do cliente. Maiores informações podem ser consultadas no Guia de experiência do usuário do Open Finance.

Fluxo

Operação

Em que momento a detentora tem visão de qual plataforma o usuário está utilizando?

No momento do Vínculo de dispositivo, a plataforma é enviada no endpoint POST /enrollments/{enrollmnentId}/fido-registration-options. Durante o pagamento é registrada no POST /enrollments/{enrollmnentId}/fido-sign-options, ambos endpoints da família enrollments.O processo pode ser observado no diagrama de sequência da API de vínculo.

Fluxo

Operação

Posso rejeitar uma tentativa de vínculo de maneira síncrona?

Sim. É possível retornar qualquer um dos erros presentes na especificação, atentando-se sempre em ser coerente entre as razões e os códigos. Para o código HTTP 422, recomendamos o uso com cautela do motivo "CONTA\_INVALIDA", uma vez que esta pode ser alterada pelo usuário durante o processo de autorização, recomendamos seu uso para casos mais extremos, como ISPB não pertencente a instituição, por exemplo.

Fluxo

Operação

Como eu valido as "origin" para os endpoints  /enrollments/{enrollmentId/}fido-registration e consents/{consentId}/authorise?

Durante o cadastro do cliente (DCR/DCM), o software statement assertion possui um atributo nomeado software\_origin\_uris. Esse atributo armazena as origens permitidas para utilização do protocolo FIDO. Nas chamadas que possuem o argumento clientDataJSON (fido-registration e authorise), o atributo origin deve ser extraído do clientDataJSON e deve ser realizada a verificação se a origin do mesmo está contida no software\_origin\_uris informado no momento do DCR/DCM. Caso a instituição iniciadora altere ou inclua o valor do atributo software\_origin\_uris, será necessária realização de um novo processo de DCM com as detentoras.

Caso a validação da "origin" falhe:

-   Para o endpoint /enrollments/{enrollmentId}/fido-registration, deve rejeitar a solicitação com o código de erro ORIGEM\_FIDO\_INVALIDA.
    
-   Para o endpoint /consents/{consentId}/authorise, deve rejeitar a solicitação com o código de erro ORIGEM\_FIDO\_INVALIDA.
    
-   Para o endpoint /recurring-consents/{recurringConsentId}/authorise, deve rejeitar a solicitação com o código de erro ORIGEM\_FIDO\_INVALIDA.
    

Fluxo

Operação

Durante a coleta dos sinais de riscos é possível retornar algum erro síncrono no POST /enrollment/{id}/risk-signals?

Sim, é possível! Em linhas gerais, recomenda-se que o processamento de sinais de riscos ocorra de forma assíncrona, favorecendo o cumprimento dos requisitos não funcionais de desempenho dos endpoints de recursos.

Fluxo

Sinais de riscos

A detentora de contas pode negar algum pagamento caso não tenha recebido todos ou um dos Sinais de risco opcionais?

Sim, o apetite a risco fica a cargo da instituição detentora, caso entenda que as informações não são o suficiente para viabilizar o pagamento. 

Fluxo

Sinais de riscos

Quais certificações são necessárias para a detentora participante da Jornada Sem redirecionamento?

1.1 Certificação Funcional JSR (API de Vínculo de Conta) via Open Finance;  
1.2 Certificação Funcional Pagamentos (API de Pagamentos) via Open Finance;  
1.3 Certificação de Segurança FAPI OpenID Providers via OIDF;  
1.4 Certificação FIDO Server via FIDO Alliance:  
 1.4.1 Se a instituição já utiliza FIDO Server certificado, não é necessário obter outra certificação;  
 1.4.2 Se a instituição não possui ou utiliza FIDO Server certificado, a instituição deve obtê-las conforme passos descritos nesse link ([https://fidoalliance.org/certification/functional-certification/](https://fidoalliance.org/certification/functional-certification/) ).

Regulatório

Certificação

Quais certificações são necessárias para a Iniciadora que deseja participar da Jornada Sem redirecionamento?

Certificação de Segurança FAPI Relying Party.

Regulatório

Certificação

As Detentoras de Conta são obrigadas implementar a Jornada Sem Redirecionamento?

Sim. Com base na Instrução Normativa, [https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=406](https://www.bcb.gov.br/estabilidadefinanceira/exibenormativo?tipo=Resolu%C3%A7%C3%A3o%20BCB&numero=406) . Essa Instrução Normativa apresenta as datas da obrigatoriedade.

Regulatório

Obrigatoriedade

Existe algum prazo máximo que pode ser aplicado para o vínculo da conta dentro do campo data/expirationDateTime no fluxo da jornada sem Redirecionamento?

Não, o campo /data/expirationDateTime consiste na data de expiração do vínculo da conta de fato e não é alterado em cada transição de status definido na máquina de estados do vínculo da conta.

Regulatórios

Prazo

Com relação aos limites definidos para vínculo do dispositivo, é permitido o ajuste para um valor menor ou maior?

Embora não exista no manual de UX, não é vedada a implementação por parte da detentora de conta. Existe liberdade para a implementação deste fluxo, de maneira não obrigatória.

Limites

Existe um limite de vínculo de dispositivo(s) ativo(s) para mesmo CPF, instituição iniciadora, e conta de débito?

Não existe limites de dispositivos que podem ser vínculados entre a ITP, cliente e detentora

Limites

Em qual momento o ITP informar ao detentor os limites e prazo de expiração do vínculo?

Essa informação não é enviada da ITP para detentora de contas. Os limites e prazo devem ser definidos pelo usuário em momento de autorização do vínculo

Limites

Onde o iniciador consegue consultar os limites estabelecidos pelo cliente?

No retorno da consulta de vínculo (GET /enrollments/{enrollmnentId}), pós autorização do consentimento, estarão presentes os campos "dailyLimit" e "transactionLimit", preenchidos com os valores definidos pelo usuário durante autorização do vínculo.

Limites

Como funciona a convivência entre limite do arranjo e do dispositivo vinculado?

Ambos limites precisam ser respeitados, ou seja, para uma transação ser permitida, deverá respeitar tanto o limite do arranjo Pix definido entre cliente e detentora, quanto o limite do vínculo definido durante a autorização do vínculo, também entre o cliente e a detentora. Os momentos de validação e erros relacionados a limites devem ser consultados na documentação da versão vigente da API de Pagamentos.

Limites

Haverá algum valor máximo de limites para o vínculo durante o periodo de piloto?

Não. Considerando que o público inicial do piloto deve ser de usuários selecionados pelas próprias instituições e buscando permitir que as instituições testem o máximo de cenários possíveis, a estrutura optou por não definir este teto. Ressaltamos que todo vínculo realizado obrigatoriamente terá um limite, apenas não estamos limitando até quanto pode ser definido. Detalhes sobre a definição de limites podem ser encontrados no Guia de Experiencia do Usuário.

Limites

Existe algum procedimento para manter atualizada a informação dos status dos vínculos, já que eles podem ser revogados tanto na detentora quanto na iniciadora?

Os procedimentos passiveis de serem realizados para manter a informação do vínculo sincronizada, são o polling e Webhook. 

Outros

O que é o campo "Dispositivo Autorizado" presente na tela de autorização de vínculo?

O campo deve permitir que o cliente defina um nome amigável para esse vínculo, permitindo que ele se recorde mais facilmente sobre do que se trata aquela autorização em específico. 

Outros

Existe alguma implementação de referência para ser utilizada no desenvolvimento?

Sim. o próprio motor utiliza o mockback.

Outros

Qual seria a orientação para uma instituição participar de forma voluntário do piloto da Jornada Sem Redirecionamento?

A instituição pode entrar em contato diretamente com o BC e com a DTO pelos e-mails [openfinance.denor@bcb.gov.br](mailto:openfinance.denor@bcb.gov.br), [gp\_aceleracao\_interoperabilidade@openfinancebrasil.org.br](mailto:gp_aceleracao_interoperabilidade@openfinancebrasil.org.br) e [gp\_servicos@chicagoadvisory.com.br](mailto:gp_servicos@chicagoadvisory.com.br),  indicando que tem interesse em participar do Piloto de forma voluntária como detentora de conta.

Outros

Qual é o funcionamento esperado no ambiente das detentoras de conta durante a jornada de vínculo de conta?

A partir de 1º de outubro de 2026, durante a jornada de vínculo de conta, a instituição detentora deve observar as seguintes regras:

1.  Os campos de valor máximo por transação e de valor máximo por dia devem ser apresentados sem preenchimento prévio;
    
2.  O cliente deve ter a opção de estabelecer um valor para cada um dos limites;
    
3.  O cliente deve ser informado de que permanecem aplicáveis os limites para transações Pix estabelecidos na instituição detentora da conta vinculada;
    
4.  Os valores definidos durante o vínculo constituem limites adicionais para as transações realizadas com aquela conta vinculada e não alteram nem substituem os limites do Pix;
    
5.  Quando houver um limite definido durante o vínculo, a transação deverá respeitar simultaneamente esse valor e os demais limites aplicáveis ao Pix, prevalecendo o limite mais restritivo;
    
6.  A conclusão do vínculo não deve ser impedida apenas porque o valor informado pelo cliente é superior ao limite Pix vigente. Nesse caso, o limite Pix continuará sendo observado na execução das transações;
    
7.  Caso o cliente não estabeleça um dos limites, deve ser considerado que não há limite adicional definido para o vínculo, permanecendo aplicáveis os limites Pix da instituição detentora;
    
8.  A ausência de preenchimento não deve ser interpretada como limite igual a zero nem resultar na rejeição das transações.
    

Não deve mais ser apresentado o valor padrão de R$ 500,00 para o limite por transação. Consequentemente, também deixa de ser aplicável, para fins de preenchimento prévio desse campo, a diferenciação baseada na existência de contrato bilateral entre a iniciadora e a detentora.

Limites

As regras atualizadas pela IN 746 são aplicáveis para vínculos previamente existentes a data de vigência da IN (01/10/26)?

Sim, a área de gestão de vínculos dos detentores deve permitir a atualização dos limites associados a cada um dos vinculos criados previamente a data de vigencia da IN 746, sem distinção entre “novos e antigos”. A funcionalidade deve ser habilitada para todos os vínculos autorizados.

Limites
