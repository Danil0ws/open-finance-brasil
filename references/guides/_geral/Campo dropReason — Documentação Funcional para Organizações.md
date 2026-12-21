# Campo dropReason — Documentação Funcional para Organizações

v 2.0.0

## **Objetivo**

Este documento descreve a definição funcional, os valores aceitos e as regras de classificação do campo `dropReason` no contexto do reporte de monitoramento da PCM (Plataforma de Coleta de Métricas) do Open Finance Brasil.

Destina-se às organizações participantes que atuam no papel SERVER e são responsáveis por reportar o motivo pelo qual um fluxo de consentimento não foi concluído com sucesso (drop).

## **Escopo**

**Regulação aplicável:** IN BCB nº 706, §2.6.2

**Papel responsável pelo reporte:** SERVER (detentora)

## **Diretrizes de preenchimento**

O campo `dropReason` deve ser adicionado nas informações do campo `additionalInfo` que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER). O campo deverá ser preenchido com um dos seguintes valores:

-   **NONE:** O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono).
    
-   **NO\_CREDENTIAL:** Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2.
    
-   **CREDENTIAL\_UNAVAILABLE (novo):** Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial.
    
-   **NO\_AUTHORITY:** Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços.
    
-   **NO\_AUTHORITY\_PERSON\_MISMATCH:** Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow.
    

## **Matriz semântica dos enums**

Tabela de referência consolidando, para cada valor, a definição operacional, quando usar e quando não usar. A coluna _Não usar quando_ explicita a fronteira com os enums vizinhos e deve ser usada para desambiguar os casos de maior risco de classificação cruzada.

**Enum**

**Definição operacional**

**Quando usar**

**Não usar quando**

**NONE**

O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir no fluxo e que as alçadas são suficientes para o fluxo solicitado, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono).

-   Cliente PF autenticou e seguiu até a conclusão do consentimento.
    
-   Cliente PF com credencial válida e alçadas verificadas que abandonou voluntariamente na tela de consentimento (após login bem-sucedido).
    
-   Cliente PJ cujo CPF representante autenticou, cujas alçadas foram verificadas como suficientes, e completou o fluxo.
    
-   Cliente cuja credencial e alçadas foram verificadas pela instituição (via pré-checagem proativa do loggedUser) e que abandonou antes de autenticar.
    

-   O servidor verificou credencial mas não verificou alçadas → use NO\_AUTHORITY se alçada insuficiente.
    
-   A verificação de poderes não foi possível por restrição operacional → reclassificar conforme o caso real.
    
-   Houve falha técnica em etapa anterior à verificação da credencial, que impeça determinar o estado → CREDENTIAL\_UNAVAILABLE. Se a credencial já foi verificada e a falha ocorreu depois, reportar o estado real (NONE) e tratar a falha por observabilidade, fora do dropReason.
    

**NO\_CREDENTIAL**

Consulta na base confirmou que o CPF/CNPJ não possui credencial autenticadora cadastrada — ausência comprovada, não presumida. Trata-se de não-cliente nos termos da definição regulatória.

-   PF sem qualquer relacionamento com a instituição (cenário canônico).
    
-   Correntista PF que nunca habilitou acesso digital (canal nunca foi ativado).
    
-   CPF que aparece na base apenas em registros transacionais (contraparte de operações), sem cadastro de credencial.
    
-   CPF (loggedUser) que se apresenta como representante de um CNPJ, mas o próprio CPF não possui credencial pessoal na instituição.
    
-   CNPJ não consta na base do transmissor (jornada PJ em que o businessEntity informado não corresponde a nenhuma entidade cliente).
    

-   Cliente possui credencial cadastrada mas ela está bloqueada/expirada/indisponível → CREDENTIAL\_UNAVAILABLE.
    
-   Não foi possível consultar a base de credenciais por falha técnica → CREDENTIAL\_UNAVAILABLE, sem presumir ausência de vínculo. A indisponibilidade da consulta não autoriza tratar o usuário como não-cliente.
    
-   O CPF é cliente, mas usou credencial de terceiros na autenticação → NO\_AUTHORITY\_PERSON\_MISMATCH.
    

**CREDENTIAL\_UNAVAILABLE**

O CPF/CNPJ é cliente, possui credencial autenticadora, mas ela está indisponível para uso imediato, ou não foi tecnicamente possível verificar seu estado. Em ambos os casos permanece cliente para fins da definição regulatória. Na dúvida técnica sobre o estado, classifica-se aqui; NO\_CREDENTIAL exige ausência comprovada de credencial.

-   Senha bloqueada por excesso de tentativas.
    
-   Senha expirada aguardando renovação.
    
-   2FA/token configurado mas indisponível no momento (app/dispositivo perdido, SMS não chegando).
    
-   Credencial inativada por inatividade prolongada.
    
-   Bloqueio cautelar (investigação de fraude, ordem judicial), credencial suspensa, não deletada.
    
-   Cliente em recadastramento KYC com acesso temporariamente suspenso.
    
-   Falha técnica impediu verificar o estado da credencial e há indício de que o CPF/CNPJ é cliente (ex.: relacionamento conhecido, credencial previamente existente).
    

-   CPF/CNPJ nunca teve credencial cadastrada → NO\_CREDENTIAL.
    
-   Há ausência comprovada de credencial (a consulta foi possível e retornou negativa) → NO\_CREDENTIAL. A simples impossibilidade de consultar não é caso de NO\_CREDENTIAL; havendo indício de cliente, permanece aqui.
    
-   Cliente conseguiu autenticar mas faltam poderes → NO\_AUTHORITY.
    

**NO\_AUTHORITY**

Autenticação concluída com sucesso, mas a verificação de poderes/alçadas retornou insuficiente para o fluxo de compartilhamento solicitado.

-   PJ em múltipla alçada: representante legal autenticou, mas o consentimento exige aprovação adicional de segundo signatário ainda pendente.
    
-   PJ em que o CPF logado possui poderes apenas para consulta, mas o consentimento exige autorização de compartilhamento.
    
-   Conta em regime de "consulta apenas" (restrição operacional vigente) impedindo autorização de compartilhamento.
    
-   Procurador com poderes limitados, não cobrindo o escopo solicitado no consentimento.
    
-   Restrições judiciais sobre operações específicas da PJ (ex.: ordem judicial restringindo compartilhamento de dados sem afetar credencial).
    

-   Falta de credencial ou credencial indisponível → NO\_CREDENTIAL ou CREDENTIAL\_UNAVAILABLE.
    
-   CPF logado não tem relação com a entidade do consentimento → NO\_AUTHORITY\_PERSON\_MISMATCH.
    
-   Cliente PJ cujo representante legal único autenticou e tem alçada plena → NONE.
    

**NO\_AUTHORITY\_PERSON\_MISMATCH**

Autenticação concluída com sucesso, mas a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow.

-   Consentimento criado para CPF A, login realizado por CPF B.
    
-   Consentimento criado para CNPJ, autenticado por CPF sem vínculo formal (não é representante legal nem procurador) com aquele CNPJ.
    
-   Tentativa explícita de uso da credencial de terceiros (potencial fraude/engenharia social).
    

-   CPF é de fato representante legal/procurador da PJ do consentimento, autenticando-se como tal → NONE ou NO\_AUTHORITY (conforme alçada).
    
-   CPF não foi reconhecido por ausência comprovada de credencial → NO\_CREDENTIAL.
    
-   Atualização cadastral legítima (mesmo CPF, dados de credencial atualizados) não é mismatch.
    

## **Regras complementares**

O provedor do serviço deverá verificar a existência de credencial autenticadora cadastrada para o CPF/CNPJ antes de classificar entre NO\_CREDENTIAL e CREDENTIAL\_UNAVAILABLE. Quando a verificação não for tecnicamente possível, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado à ausência comprovada de credencial, nunca presumida a partir de falha técnica.

Falhas técnicas ocorridas após a verificação bem-sucedida da credencial devem ser reportadas com o estado real do usuário (NONE, NO\_AUTHORITY etc.). A ocorrência da falha não altera a classificação do `dropReason` e é acompanhada por observabilidade da própria instituição (logs/APM/SLA), fora do reporte da PCM.

Esta proposta substitui a regra atual de utilizar NO\_CREDENTIAL para falhas técnicas: a impossibilidade técnica de verificação passa a ser classificada como CREDENTIAL\_UNAVAILABLE, mantendo o usuário reconhecido como cliente e sanando a contaminação do indicador de não-cliente por problemas de infraestrutura, sem criar um novo motivo de drop específico para indisponibilidade.

O reporte deverá continuar sendo feito por todos os provedores.

## **Casos de fronteira e classificação recomendada**

Situações que historicamente geram divergência interpretativa entre instituições. Sugestão de classificação para padronização:

-   Falha técnica após verificação bem-sucedida da credencial e alçadas (ex.: timeout em passo posterior à autenticação): reportar com o estado real do usuário (NONE, NO\_AUTHORITY etc.). A ocorrência técnica é acompanhada por observabilidade da instituição (disponibilidade de APIs, subseção 2.1 da IN 706), fora do `dropReason`. Não há enum de falha técnica: quando a credencial não pôde ser verificada e há indício de cliente, usa-se CREDENTIAL\_UNAVAILABLE.
    
-   Erro HTTP 4xx por payload mal formado vindo do iniciador/receptor, antes de qualquer lookup: não é estado do usuário nem motivo de `dropReason`.
    
-   Cliente em encerramento dentro do prazo de vínculo: CREDENTIAL\_UNAVAILABLE se a credencial foi suspensa em razão do encerramento; NONE/NO\_AUTHORITY se ainda funcional, conforme alçada vigente. O reporte reflete o estado real da credencial, não o status administrativo do relacionamento.
    
-   CPF nunca foi cliente PF mas é representante legal de uma PJ cliente: na jornada PF, NO\_CREDENTIAL. Na jornada PJ, depende do estado da credencial vinculada à PJ (a credencial é sempre da pessoa física que opera; o contexto define qual é avaliada).
    
-   Cliente PJ em que o CPF autenticador é representante legal, mas a aprovação do consentimento (1ª etapa) exige assinatura adicional ainda pendente: NO\_AUTHORITY. Distingue-se da liberação de recursos (2ª etapa, após consentimento já aprovado), que não é `dropReason`.
    
-   Senha esquecida (cliente não consegue lembrar): CREDENTIAL\_UNAVAILABLE — a credencial existe e está ativa, apenas inacessível ao titular sem fluxo de recuperação completo.
    
-   Dispositivo/canal não autorizado para a operação: CREDENTIAL\_UNAVAILABLE quando a credencial principal existe mas o canal específico exige reconhecimento adicional não satisfeito (ex.: novo dispositivo sem habilitação prévia).
