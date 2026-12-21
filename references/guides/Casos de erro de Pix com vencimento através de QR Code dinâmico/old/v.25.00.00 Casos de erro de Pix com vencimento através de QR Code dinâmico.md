# v.25.00.00 Casos de erro de Pix com vencimento através de QR Code dinâmico

Esta seção reúne os requisitos e recomendações aplicáveis ao tratamento e a comunicação de erros na **jornada de pagamento com Pix com vencimento através de QR Code dinâmico com e sem redirecionamento** via Open Finance. 

* * *

Introdução - Mensagem de errotrue

* * *

# Geral

REQ.PG-09100true

![image-20260618-181703.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428309/download)

* * *

# Etapa 1: Solicitação

REQ.PG-09200true

![image-20260618-181727.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428312/download)

REQ.PG-09201

-   `REQ.PG-09201` Caso o QR Code não aceite pagamento após o vencimento, informar o usuário sobre o motivo da não conclusão do pagamento.
    
    -   **Ações para prosseguir:** contatar o recebedor para mais informações.   
        
    -   **Exemplo de mensagem:** Esse QR Code não aceita pagamento após o vencimento. Contate o recebedor para mais informações.
        

![image-20260618-182227.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428306/download)

REQ.PG-09202

-   `REQ.PG-09202` Em caso de erro na leitura de QR Code com chave vinculada a uma conta ou usuário com restrição para recebimento de transação Pix por envolvimento em fraude, informar o usuário que a conta de destino ou o usuário recebedor esteve envolvido em transação com fundada suspeita de fraude e que não é possível concluir a transação.
    
    -   **Ações para prosseguir:** \-  
        
    -   **Exemplo de mensagem: Pix não realizado.** Conta de destino envolvida em transação com suspeita de fraude.
        

![image-20260619-204323.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428249/download)

* * *

# Etapa 2: Direcionamento

REQ.PG-09300true

![image-20260618-182630.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428300/download)

* * *

# Etapa 3: Confirmação

REQ.PG-09400true

![image-20260618-183152.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428303/download)

REQ.PG-09500true

![image-20260618-183238.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428291/download)

REQ.PG-09600true

![image-20260618-183323.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428294/download)

REQ.PG-09700true

![image-20260618-183457.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428288/download)

REQ.PG-09800true

![image-20260618-183822.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428279/download)

REQ.PG-09900true

![image-20260618-183857.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428282/download)

REQ.PG-10000true

![image-20260618-184052.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428273/download)

REQ.PG-10100true

![image-20260618-184117.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428261/download)

REQ.PG-10200true

![image-20260618-184147.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428264/download)

REQ.PG-10400true

![image-20260618-184408.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428267/download)

  

REQ.PG-10500true

![image-20260618-184441.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428252/download)

* * *

# Etapa 4: Redirecionamento

REQ.PG-10600true

![image-20260323-165706.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428543/download)

* * *

# Etapa 5: Efetivação

REQ.PG-10700true

![image-20260618-184534.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428255/download)

REC.PG-02600true

* * *

# Casos de erro de Pix com vencimento através de QR Code dinâmico Sem Redirecionamento (JSR)

Esta seção descreve os requisitos e recomendações para tratar erros que ocorrem somente nas jornada de Pix com vencimento através de QR Code dinâmico Sem Redirecionamento (JSR)

# Etapa 3: Efetivação

REC.PG-02700true

![image-20260618-184607.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172428233/child/attachment/att2172428258/download)

* * *

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix com vencimento através de QR Code dinâmico

**Jornada**

Hybrid Flow, Hybrid Flow com Hand-off, CIBA, JSR

**Proposta**

PUX - 279

**Instituição**

ITP

**Justificativa**

Arranjo de pagamento, IN BCB 637

**ID**

`REQ.PG-09201`

**Texto**

Caso o QR Code não aceite pagamento após o vencimento, informar o usuário sobre o motivo da não conclusão do pagamento.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix com vencimento através de QR Code dinâmico

**Jornada**

Hybrid Flow, Hybrid Flow com Hand-off, CIBA, JSR

**Proposta**

PUX - 279

**Instituição**

ITP

**Justificativa**

Arranjo de pagamento, IN BCB 637

**ID**

`REQ.PG-09202`

**Texto**

Em caso de erro na leitura de QR Code com chave vinculada a uma conta ou usuário com restrição para recebimento de transação Pix por envolvimento em fraude, informar o usuário que a conta de destino ou o usuário recebedor esteve envolvido em transação com fundada suspeita de fraude e que não é possível concluir a transação.
