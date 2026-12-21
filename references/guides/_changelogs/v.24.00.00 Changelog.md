# v.24.00.00 Changelog

# Resumo da versão

-   **Propostas deliberadas:** PUX-292, PUX-293 e PUX-294.
    
-   **Produtos atualizados:** Pix, Pix com vencimento através de QR Code dinâmico, Pix Agendado, Pix Automático, Pix Saque e Pix Troco e Crédito Pessoal sem Consignação.
    
-   **Jornadas atualizadas ou criadas:** Jornada Pix via Hybrid Flow, Jornada Pix com vencimento através de QR Code dinâmico via hybrid flow, Jornada de Pix Saque e Pix Troco via Hybrid Flow, Gestão de Pix Saque e Pix Troco, Jornada Casos de erro de Pix Agendado, Jornada Pix Automático via hybrid flow, e Jornada de Crédito Pessoal sem Consignação.
    
-   **Requisitos adicionados:** 4
    
-   **Requisitos atualizados:** 14
    
-   **Requisitos removidos do catálogo:** 1
    

* * *

# Resumo das propostas

-   **PUX-292**
    
    -   Atualização de requisitos para a IP na etapa 4 (Oferta) na Jornada de Crédito Pessoal sem Consignação para adaptação à IN BCB 760 (inclusão do sistema de amortização).
        
-   **PUX-293**
    
    -   Atualização de requisitos para a IP na etapa 4 (Oferta) da Jornada de Crédito Pessoal sem Consignação;
        
    -   Atualização de requisitos para a IC na etapa 4 (Oferta) da Jornada de Crédito Pessoal sem Consignação.
        
-   **PUX-294**
    
    -   Atualização de requisito para a ITP na Etapa 1 das jornadas Pix via Hybrid Flow, Pix com vencimento através de QR Code dinâmico via hybrid flow e Pix Saque e Pix Troco via hybrid flow;
        
    -   Atualização de requisito para a ID na Etapa 3 da jornada Pix via Hybrid Flow, Pix com vencimento através de QR Code dinâmico via hybrid flow e Pix Saque e Pix Troco via hybrid flow;
        
    -   Atualização de requisito para a ID na Etapa 5 da jornada Pix com vencimento através de QR Code dinâmico via hybrid flow e Pix Saque e Pix Troco via hybrid flow;
        
    -   Atualização de requisitos para a ITP na Gestão de Pix Saque e Pix Troco; Atualização de requisito para a ID na Etapa 3 da Jornada Casos de erro de Pix Agendado;
        
    -   Atualização de requisito para a ITP na Etapa 5 da Jornada Pix Automático via hybrid flow.
        

* * *

# Pix

## Jornada Pix via Hybrid Flow > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

## Jornada Pix via Hybrid Flow > Etapa 3

### Requisitos - ID

**Cenário: Revisão e confirmação da transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-04900` Exibir a descrição do pagamento quando informada pela ITP.

N/A

* * *

# Pix com vencimento através de QR Code dinâmico

## Jornada Pix com vencimento através de QR Code dinâmico via hybrid flow > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

## Jornada Pix com vencimento através de QR Code dinâmico via hybrid flow > Etapa 3

### Requisitos - ID

**Cenário: Revisão e confirmação da transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-04900` Exibir a descrição do pagamento quando informada pela ITP.

N/A

## Jornada Pix com vencimento através de QR Code dinâmico via hybrid flow > Etapa 5

### Requisitos - ID

**Cenário: Revisão e confirmação da transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-07500` Exibir a descrição do pagamento, quando preenchida.

N/A

* * *

# Pix agendado

## Jornada Casos de erro de Pix Agendado > Etapa 3

### Requisitos - ID

**Cenário: Erros na autenticação/confirmação**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-09800` Informar ao usuário se a conta selecionada não possuir saldo nem limite de crédito pré-aprovado suficientes para a solicitação e impedir a confirmação da solicitação.

N/A

Remoção da jornada

`REQ.PG-09900` Informar ao usuário se o valor da solicitação ultrapassar o limite transacional disponível da conta selecionada e impedir a confirmação da solicitação.

N/A

* * *

# Pix automático

## Jornada Pix Automático via hybrid flow > Etapa 5

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Inclusão

N/A

`REQ.PG-01008` Exibir o identificador do objeto da cobrança. Ex.: Número do contrato, código do usuário etc.

Inclusão

N/A

`REQ.PG-01009` Exibir a data de início do ciclo de cobrança da recorrência.

Inclusão

N/A

`REQ.PG-01010` Exibir a periodicidade dos pagamentos futuros conforme estabelecido pelo recebedor (Semanal, Mensal, Trimestral, Semestral ou Anual).

* * *

# Pix Saque e Pix Troco

## Jornada Pix Saque e Pix Troco via hybrid flow > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

## Jornada Pix Saque e Pix Troco via hybrid flow > Etapa 3

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-04900` Exibir a descrição do pagamento quando informada pela ITP.

N/A

## Jornada Pix Saque e Pix Troco via hybrid flow > Etapa 5

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção da jornada

`REQ.PG-07500` Exibir a descrição do pagamento, quando preenchida.

N/A

## Gestão de Pix Saque e Pix Troco

### Requisitos - ITP

**Cenário: Acesso à gestão de pagamentos**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Alteração

`REQ.PG-08300` Disponibilizar, dentro do ambiente Open Finance, ambiente para gestão de autorizações de pagamentos e pagamentos quando oferecer serviços de Pix Saque e Pix Troco, Pix Agendado, Pix Automático e/ou Transferências Inteligentes.

`REQ.PG-08300` Disponibilizar, dentro do ambiente Open Finance, ambiente para gestão de autorizações de pagamentos e pagamentos quando oferecer serviços de Pix Agendado, Pix Automático e/ou Transferências Inteligentes.

**Cenário: Acesso à gestão de pagamentos - ITP**

-   Reaproveitamento de 1 requisito: `REQ.PG-08600`.
    

* * *

# Crédito Pessoal sem Consignação

## Jornada de Crédito Pessoal sem Consignação > Etapa 4

### Requisitos - IP

**Cenário: Apresentação da proposta**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Alteração

`REQ.PC-01500` O comparativo dos novos valores da proposta feita pela Proponente versus os valores da Credora deve conter:  
• Saldo devedor  
• Para (indicando a instituição de destino)  
• De (indicando a instituição de origem)  
• Diferença mensal (indicando o valor de redução/aumento mensal em relação ao contrato de origem)  
• Diferença total (indicando o valor de redução/aumento total em relação ao contrato de origem)  
• Novo prazo (indicando a quantidade de parcelas até o fim do novo contrato)  
• Prazo remanescente (indicando a quantidade de parcelas remanescentes até o fim do contrato de origem)  
• Nova parcela (indicando o valor da parcela do novo contrato)  
• Parcela atual (indicando o valor da parcela do contrato de origem)  
• Nova taxa de juros (indicando a taxa de juros do novo contrato)  
• Taxa de juros atual (indicando a taxa de juros do contrato de origem)  
• Novo CET (indicando o Custo Efetivo Total do novo contrato)  
• CET atual (indicando o Custo Efetivo Total do contrato de origem)  
• Data da primeira parcela do novo contrato  
• Data da última parcela do novo contrato

`REQ.PC-01500` No comparativo dos contratos, exibir:  
• Saldo devedor  
• Para (indicando a instituição de destino)  
• De (indicando a instituição de origem)  
• Diferença mensal (indicando o valor de redução/aumento mensal em relação ao contrato de origem)  
• Diferença total (indicando o valor de redução/aumento total em relação ao contrato de origem)  
• Novo prazo (indicando a quantidade de parcelas até o fim do novo contrato)  
• Prazo remanescente (indicando a quantidade de parcelas remanescentes até o fim do contrato de origem)  
• Nova parcela (indicando o valor da parcela do novo contrato)  
• Parcela atual (indicando o valor da parcela do contrato de origem)  
• Nova taxa de juros (indicando a taxa de juros do novo contrato)  
• Taxa de juros atual (indicando a taxa de juros do contrato de origem)  
• Novo CET (indicando o Custo Efetivo Total do novo contrato)  
• CET atual (indicando o Custo Efetivo Total do contrato de origem)  
• Data da primeira parcela do novo contrato  
• Data da última parcela do novo contrato  
• Sistema de amortização

Alteração

`REQ.PC-02400` Disponibilizar em tela, conforme estratégia da instituição, as condições operacionais do contrato conforme descrito no cenário de Apresentação da proposta.

`REQ.PC-02400` Disponibilizar em tela, conforme estratégia da instituição, as condições operacionais do contrato.

### Requisitos - IC

**Cenário: Apresentação da contraproposta**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Alteração

`REQ.PC-03600` Seguir os requisitos complementares descritos no cenário de Apresentação da Proposta.

`REQ.PC-03600` Exibir de forma comparativa os valores da contraproposta feita pela Credora versus os valores da proposta feita Proponente.

-   Reaproveitamento de 1 requisito: `REQ.PC-01500`.
    

**Cenário: Aceite ou recusa da contraproposta**

Tipo

De (v. 23.00.00)

Para (v. 24.00.00)

Remoção total do catálogo

`REQ.PC-03700` Nos casos em que a credora oferece a contraproposta, seguir os requisitos descritos no cenário de Aceite ou Recusa da Proposta.

N/A

Inclusão

N/A

`REQ.PC-02801` Se o usuário recusar a contraproposta, informá-lo que a portabilidade de crédito seguirá com a Proponente.

-   Reaproveitamento de 5 requisitos: `REQ.PC-02300`, `REQ.PC-02400`, `REQ.PC-02500`, `REQ.PC-02600`, `REQ.PC-02800`.
