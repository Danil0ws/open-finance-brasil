# Qualidade de Dados

v 1.0.1

## **Objetivo**   

Apontar os casos em que a qualidade dos dados dos reportes enviados pelas organizações dentro de um determinado período não cumpriu as regras definidas.

Para melhor visualização dos dados, é possível consultar os detalhes no Dashboard de Monitoramento Operacional - Aba Qualidade de Reportes

## **Escopo**   

São analisados os dados (comuns e additionalinfo) dos reportes de Dados Transacionais e Cadastrais (fases 2 e 4b) e Dados de Pagamentos (Fase 3), Hybridflow, Segurança, Portabilidade de Crédito, Estados de Pagamento e Estoque de Consentimentos.

## **Terminologia**   

Os termos abaixo estão no contexto da Plataforma de Coleta de Métricas, que por sua vez está no contexto do Open Finance Brasil.  

**Client e Server**  

Em uma interação, a parte que solicita os dados é chamada de _client_, ao passo que a parte que devolve os dados é _server_. Portanto, supondo que A faça uma consulta em B pelos dados de uma conta, esses dados serão transmitidos por quem recebeu a solicitação, e recebidos por quem a fez. Neste caso, A é o _client_ e B é o _server_.  

## **Motivos da crítica de qualidade**

Os motivos de crítica de qualidade de um reporte dependem de regras específicas para cada campo de cada API. As regras de validação para cada campo podem ser consultadas em em cada domínio: Especificações por domínio

## **Arquivo de evidências**

Todo ticket aberto possui anexado um arquivo de evidências, onde são listados até 5 fapiInteractionId para cada caso encontrado por dia, para facilitar a investigação das causas pelas organizações.

**Campos do arquivo de qualidade (**`[<domínio>]-qualidade-de-dados-mr`**, para clients, payments, security, credit-portability e hybridflow)**

-   orgid, organisationname, parent\_orgid: informações da organização que enviou os dados (parent\_orgid quando existir)ts\_to\_date\_gmt: data GMT do reporte
    
-   role: role do reporte (client ou server)
    
-   endpoint, httpmethod, statuscode, api\_family, api\_version: identificação do reporte enviado
    
-   clientorgid e serverorgid: dados das organizações envolvidas na comunicação
    
-   message: mensagem da crítica
    
-   fapi\_ids: lista de fapiInteractionId criticados. No caso de Hybridflow, são os reportId relacionados
    

**Estados de Pagamento**

-   organisationid, organisationname, parent\_orgid: informações da organização que enviou os dados
    
-   data\_ref: data de referência do reporte
    
-   clientorgid\_status, qtd\_paymentid\_status, paymenttype\_status, rejectionreason\_status, cancellationreason\_status, paymentstatus\_status, consentid\_status, paymentid\_status: crítica de qualidade encontrada em cada campo
    
-   evidencias\_consentid\_qtd\_paymentid: evidências de consentId relacionadas à quantidade de paymentId
    
-   evidencias\_reports: reportId de exemplo
    

**Estoque de Consentimentos**

-   id\_org, organisationname: organização que enviou os dados
    
-   mensagem: motivo da crítica de qualidade
    
-   data\_referencia: data de referência
    
-   nm\_role: role da organização no consentimento
    
-   org\_invalida: organização inválida identificada no estoque
    
-   qtd\_unico: quantidade de consentimentos únicos afetados
    
-   total\_ativo: total de consentimentos ativos
