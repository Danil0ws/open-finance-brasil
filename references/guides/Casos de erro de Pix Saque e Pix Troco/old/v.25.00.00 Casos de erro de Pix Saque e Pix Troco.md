# v.25.00.00 Casos de erro de Pix Saque e Pix Troco

Esta página reúne os requisitos e recomendações aplicáveis ao tratamento e a **comunicação de erros na** **jornada de pagamento com Pix Saque e Pix Troco com e sem redirecionamento** via Open Finance. 

* * *

Introdução - Mensagem de errotrue

* * *

# Geral

REQ.PG-09100true

![image-20251120-185401.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435471/download)

* * *

# Etapa 1: Solicitação

REQ.PG-09200true

![image-20251120-185748.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435438/download)

* * *

# Etapa 2: Direcionamento

REQ.PG-09300true

![image-20251123-175537.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435666/download)

* * *

# Etapa 3: Confirmação

REQ.PG-09400true

![image-20251120-183955.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435444/download)

REQ.PG-09500true

![image-20251123-175846.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435567/download)

REQ.PG-09600true  
 

![image-20251121-195418.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435564/download)

REQ.PG-09700true

![image-20251120-193343.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435507/download)

REQ.PG-09800true

![image-20251124-175319.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435426/download)![image-20251120-193636.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435423/download)

REQ.PG-09900true

![image-20251121-191400.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435435/download)

REQ.PG-10000true

![image-20251121-191632.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435429/download)

REQ.PG-10100true

![image-20251121-141915.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435537/download)

REQ.PG-10200true

![image-20251121-144823.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435543/download)

REQ.PG-10201

-   `REQ.PG-10201` Ao identificar tentativa de iniciação de Pix Saque ou Pix Troco em conta que exija múltiplas aprovações, informar ao usuário que a operação não pode ser realizada nesse contexto.
    
    -   **Ações para prosseguir:** \- 
        
    -   **Exemplo de mensagem:** **Não foi possível concluir a transação**
        
        Esta operação não é permitida porque sua conta requer múltiplas aprovações.
        

REQ.PG-10400true

![image-20260323-170003.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435642/download)

  

REQ.PG-10500true

![image-20251124-184027.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435579/download)

* * *

# Etapa 4: Redirecionamento

REQ.PG-10600true

![image-20260323-165706.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435660/download)

* * *

# Etapa 5: Efetivação

REQ.PG-10700true

![image-20251120-185316.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435483/download)REQ.PG-10702

-   `REQ.PG-10702` Ao receber o usuário da ID após erro decorrente de uma solicitação que exija múltiplas aprovações, informar que a transação não foi concluída.
    
    -   **Exemplo de mensagem detalhada:** **Não foi possível concluir a transação**  
        Esta operação não é permitida porque sua conta requer múltiplas aprovações.
        
    -   **Exemplo de mensagem genérica: Transação não concluída.**  
        Não conseguimos processar seu pagamento.
        

**Nota**

Na Jornada Com Redirecionamento, como o usuário já foi informado do erro de forma detalhada na ID, fica a critério da ITP exibir uma mensagem de erro de forma detalhada ou uma mensagem genérica de falha da transação.

![image-20260622-203458.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435417/download)

REC.PG-02600true

![image-20251125-215521.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435594/download)REC.PG-02601

**Cenário: Erros na efetivação**

-   `REC.PG-02601` Ao receber o usuário da ID após erro decorrente de uma solicitação que exija múltiplas aprovações, caso a ITP exiba uma mensagem genérica de falha da transação, orientar o usuário a entrar em contato com a ID para obter mais detalhes.
    
    -   **Ações para prosseguir:** \- 
        
    -   **Exemplo de mensagem genérica: Transação não concluída.**  
        Não conseguimos processar seu pagamento. Entre em contato com seu banco para mais detalhes.
        

![image-20260622-203927.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435411/download)

* * *

# Casos de erro - Pix Saque e Pix Troco Sem Redirecionamento (JSR)

Esta seção descreve os requisitos e recomendações para tratar erros que ocorrem somente nas jornada de Pix Saque e Pix Troco Sem Redirecionamento (JSR)

# Etapa 3: Efetivação

wide760#F4F5F7

## Requisitos - ITP

REQ.PG-10703

**Cenário: Erros na efetivação**

-   `REQ.PG-10703` Ao ser informada pela ID sobre a impossibilidade de iniciação de Pix Saque ou Pix Troco em conta que exija múltiplas aprovações, informar ao usuário que a operação não pode ser realizada nesse contexto.
    
    -   **Ações para prosseguir:** \- 
        
    -   **Exemplo de mensagem detalhada:** **Transação não concluída.**  
        Esta operação não é permitida porque sua conta requer múltiplas aprovações.
        

**Nota**

Na Jornada Sem Redirecionamento, como o usuário não foi informado do erro na ID, a ITP deve exibir uma mensagem de erro de forma detalhada.

![image-20260622-203607.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435420/download)

wide760#F4F5F7

## Recomendações - ITP

REC.PG-02602

**Cenário: Erros na efetivação**

-   `REC.PG-02602` Na mensagem de erro sobre a impossibilidade de iniciação de Pix Saque ou Pix Troco em conta que exija múltiplas aprovações, orientar o usuário a entrar em contato com a ID para obter mais detalhes.
    
    -   **Ações para prosseguir:** \- 
        
    -   **Exemplo de mensagem genérica: Transação não concluída.**  
        Esta operação não é permitida porque sua conta requer múltiplas aprovações. Entre em contato com seu banco para mais detalhes.
        

![image-20260622-203703.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435408/download)

REC.PG-02700true

![image-20251125-221528.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172435389/child/attachment/att2172435609/download)

* * *

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Saque e Pix Troco

**Jornada**

Casos de erro (Hybrid Flow)

**Proposta**

**Instituição**

ID

**Justificativa**

Transparência e clareza, Conveniência e controle, Segurança e privacidade - IN BCB 637

**ID**

`REQ.PG-10201`

**Texto**

Ao identificar tentativa de iniciação de Pix Saque ou Pix Troco em conta que exija múltiplas aprovações, informar ao usuário que a operação não pode ser realizada nesse contexto.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Saque e Pix Troco

**Jornada**

Casos de erro (Hybrid Flow)

**Proposta**

**Instituição**

ITP

**Justificativa**

Transparência e clareza, Conveniência e controle, Segurança e privacidade - IN BCB 637

**ID**

`REQ.PG-10702`

**Texto**

Ao receber o usuário da ID após erro decorrente de uma solicitação que exija múltiplas aprovações, informar que a transação não foi concluída.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Saque e Pix Troco

**Jornada**

Casos de erro (JSR)

**Proposta**

**Instituição**

ITP

**Justificativa**

Transparência e clareza, Conveniência e controle, Segurança e privacidade - IN BCB 637

**ID**

`REQ.PG-10703`

**Texto**

Ao ser informada pela ID sobre a impossibilidade de iniciação de Pix Saque ou Pix Troco em conta que exija múltiplas aprovações, informar ao usuário que a operação não pode ser realizada nesse contexto.
