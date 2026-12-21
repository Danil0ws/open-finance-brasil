# v.25.00.00 Changelog

# Resumo da versão

-   **Propostas deliberadas:** PJR - 162.
    
-   **Produtos atualizados:** Pix, Pix com vencimento através de QR Code dinâmico, Pix Automático, Pix Saque e Pix Troco e Vinculação de Conta
    
-   **Jornadas atualizadas ou criadas:** Jornada Pix via JSR, Jornada Pix com vencimento através de QR Code dinâmico via JSR, Jornada de Pix Saque e Pix Troco via JSR, Jornada Pix Automático via JSR e Gestão de Vinculação de Conta
    
-   **Requisitos adicionados:** 3
    
-   **Requisitos atualizados:** 0
    
-   **Requisitos removidos do catálogo:** 3
    

* * *

# Resumo das propostas

-   **PUX-292**
    
    -   Remoção de requisito para a ID na Gestão de Vinculação de Conta;
        
    -   Remoção de requisito para a ITP na Etapa 1 das jornadas Pix via JSR, Pix com vencimentro através de QR Code dinâmico via JSR e Pix Saque e Pix Troco via JSR;
        
    -   Remoção de requisito para a ITP na Etapa 3 das jornadas Pix com vencimentro através de QR Code dinâmico via JSR e Pix Saque e Pix Troco via JSR;
        
    -   Adição de requisitos para a ITP na Etapa 3 da jornada Pix Automático via JSR.
        

* * *

# Pix

## Jornada Pix via JSR > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

* * *

# Pix com vencimento através de QR Code dinâmico

## Jornada Pix com vencimento através de QR Code dinâmico via JSR > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

## Jornada Pix com vencimento através de QR Code dinâmico via JSR > Etapa 3

### Requisitos - ID

**Cenário: Revisão e confirmação da transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PG-07500` Exibir a descrição do pagamento, quando preenchida.

N/A

* * *

# Pix automático

## Jornada Pix Automático via JSR > Etapa 3

### Requisitos - ITP

**Cenário: Efetivação de transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Inclusão

N/A

`REQ.PG-07205` Exibir a data de início do ciclo de cobrança da recorrência.

Inclusão

N/A

`REQ.PG-07206` Exibir a periodicidade dos pagamentos futuros conforme estabelecido pelo recebedor (Semanal, Mensal, Trimestral, Semestral ou Anual).

Inclusão

N/A

`REQ.PG-07207` Exibir a data de validade da autorização, inclusive quando for indeterminada.

* * *

# Pix Saque e Pix Troco

## Jornada Pix Saque e Pix Troco via JSR > Etapa 1

### Requisitos - ITP

**Cenário: Solicitação de transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PG-01500` Exibir a descrição automaticamente conforme a forma de iniciação do pagamento.

N/A

## Jornada Pix Saque e Pix Troco via JSR > Etapa 3

### Requisitos - ITP

**Cenário: Efetivação de transação de pagamento**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PG-07500` Exibir a descrição do pagamento, quando preenchida.

N/A

* * *

# Vinculação de Conta (JSR)

## Gestão de Vinculação de Conta

### Requisitos - ID

**Cenário: Alteração dos vínculos de conta ativos**

Tipo

De (v. 24.00.00)

Para (v. 25.00.00)

Remoção da jornada

`REQ.PC-08405` Impedir a alteração do limite por transação com valor superior a R$ 500,00, salvo quando houver previsão diversa em contrato bilateral entre ITP e ID.

N/A
