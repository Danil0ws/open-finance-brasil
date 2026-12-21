# v.25.00.00 Casos de erro de Pix Automático

Esta página reúne os requisitos e recomendações aplicáveis ao tratamento e a comunicação de erros na **jornada de pagamento com Pix Automático com e sem redirecionamento** via Open Finance. 

* * *

# Mensagem de erro

A mensagem de erro deve **comunicar** o erro **com clareza**, **explicar** o que ocasionou o erro com **linguagem simples** e **fornecer orientação** e **opções de ação** para que o usuário consiga continuar.

Boas práticas de experiência considerando os pilares:

-   O que houve?
    
-   O que ocasionou o erro?
    
-   Orientações ao usuário.
    
-   Ação necessária para prosseguir.
    

**Exemplo de erro:**  
**QR Code inválido.** O QR Code informado é inválido ou não pôde ser lido corretamente.

-   **O que houve?**
    
    -   A solicitação de pagamento não pode ser iniciada.
        
-   **O que ocasionou o erro?**
    
    -   O QR Code informado é inválido.
        
-   **Orientações ao usuário**
    
    -   Tentar novamente com outro QR Code ou usar outra forma de pagamento. 
        
-   **Ações para prosseguir**
    
    -   Tentar novamente.
        
-   **Mensagem de erro**
    
    -   **QR Code inválido.** O QR Code informado é inválido ou não pôde ser lido corretamente.
        

Sempre que possível, identificar se o problema ocorreu na Instituição Iniciadora de Transação de Pagamento (ITP) ou na Instituição Detentora de Conta (ID), além do tipo de erro.  
Quando o erro acontecer em ambiente da ID, esta deverá redirecionar o usuário ao ambiente da ITP junto com o código do erro específico, conforme as possibilidades descritas no **Diagrama de Sequência — Momento 3 - Etapa de Autorização do Cliente**, disponível no Portal do Desenvolvedor, onde deverá ocorrer a tratativa.  
A tratativa na ITP deverá ser o mais específica possível a fim de evitar erros genéricos.  
Os casos de erros devem ser tratados conforme previsto nos regulamentos dos arranjos.

Os requisitos estão organizados por **cenário,** **ações necessárias** **para resolver o erro** e **exemplos de mensagem para comunicar o erro** de forma clara. 

Para casos que não estejam cobertos nesta página, as instituições devem garantir que, diante de qualquer erro, o usuário seja sempre informado com clareza, sobre o que ocorreu e o que pode fazer a seguir. 

* * *

# Geral

#F4F5F7

## Requisitos - ITP

**Cenário: Erros na ITP**

-   `REQ.PG-09100` Informar ao usuário sobre erros na ITP e orientá-lo sobre como prosseguir.
    

![image-20251120-185401.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433920/download)

* * *

# Etapa 1: Solicitação

#F4F5F7

## Requisitos - ITP

**Cenário: Erros na solicitação**

-   `REQ.PG-09200` Informar ao usuário sobre a invalidade do QR Code e impedir a confirmação da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente com outro QR Code ou usar outra forma de pagamento. 
        
    -   **Exemplo de mensagem: QR Code inválido.** O QR Code informado é inválido ou não pôde ser lido corretamente.
        

![image-20251120-185748.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433917/download)REQ.PG-09203

-   `REQ.PG-09203` Se o usuário tentar fazer a leitura de um QR Code de Pix Automático em uma ITP que também não seja uma ID, informá-lo que o tipo de QR Code informado não pode ser lido na ITP.
    
    -   **Ações para prosseguir:** utilizar os canais disponíveis para pagamento com Pix Automático acessando a opção diretamente na Detentora.   
        
    -   **Exemplo de mensagem: Esse tipo de QR Code não pode ser lido neste canal.** Faça a leitura do QR Code na sua instituição bancária para realizar o pagamento.
        

![image-20251124-182440.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433932/download)

* * *

# Etapa 2: Direcionamento

#F4F5F7

## Requisitos - ITP

**Cenário: Erros no direcionamento ITP > ID**

-   `REQ.PG-09300` Informar ao usuário sobre a impossibilidade de redirecioná-lo para a ID.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde. 
        
    -   **Exemplo de mensagem:** Não foi possível te direcionar para a \[Detentora\] para confirmar a transação**.** Você pode tentar novamente.
        

![image-20260615-211322.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433929/download)

* * *

# Etapa 3: Confirmação

#F4F5F7

## Requisitos - ID

**Cenário: Erro genérico na ID**

-   `REQ.PG-09400` Informar ao usuário sobre erros na ID e orientá-lo sobre como prosseguir.
    

![image-20251120-183955.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433926/download)

**Cenário: Erros na autenticação/confirmação**

-   `REQ.PG-09500` Se houver falha de infraestrutura, informar ao usuário sobre a impossibilidade de concluir a autenticação ou confirmação.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde.  
        
    -   **Exemplo de mensagem:  Tivemos um problema com sua autenticação.** Tente novamente mais tarde.
        

![image-20251123-175846.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433938/download)

-   `REQ.PG-09600` Se os dados do usuário informados na ID forem diferentes dos dados informados na ITP, informar ao usuário sobre a impossibilidade de concluir a autenticação.
    
    -   **Ações para prosseguir:** tentar novamente com os dados corrigidos. / Alterar a conta de origem, se necessário.
        
    -   **Exemplo de mensagem:** Não foi possível prosseguir com a solicitação. Os dados informados não coincidem com os registrados na sua instituição. Verifique e tente novamente com as informações corretas. 
        

![image-20260615-211639.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433935/download)

-   `REQ.PG-09700` Se a conta do usuário estiver indisponível, impedir que a conta seja selecionada para a solicitação. Ex.: desabilitar a seleção da conta.
    
    -   **Ações para prosseguir:** tentar novamente com outra conta de origem ou outra ID. 
        
    -   **Exemplo de mensagem:** Conta indisponível. (Ex.: tag) 
        

![image-20260615-211748.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433941/download)

-   `REQ.PG-09900` Informar ao usuário se o valor da solicitação ultrapassar o limite transacional disponível da conta selecionada e impedir a confirmação da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente com outra conta de origem ou outra Detentora. / Ajustar o valor e tentar novamente. 
        
    -   **Exemplo de mensagem:** **Limite excedido.** Ajuste o valor da transação e tente novamente.
        

![image-20260615-212038.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433989/download)

-   `REQ.PG-10000` Informar ao usuário se o valor exibido na ID for diferente do valor informado na ITP e impedir a confirmação da solicitação.
    
    -   **Ações para prosseguir:** iniciar nova solicitação. 
        
    -   **Exemplo de mensagem: Valor divergente.** Não podemos prosseguir com a solicitação pois o valor informado na \[Iniciadora\] está divergente. Tente novamente.
        

![image-20260615-212145.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433947/download)

-   `REQ.PG-10100` Informar ao usuário se o prazo para confirmação da solicitação expirar.
    
    -   **Ações para prosseguir:** iniciar nova solicitação. 
        
    -   **Exemplo de mensagem: Sessão expirada.** A solicitação não foi realizada pois o tempo expirou. Tente novamente. 
        

![image-20260616-140642.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433944/download)

-   `REQ.PG-10200` Informar ao usuário se ele não possuir poderes de representação (PJ) suficientes para confirmar a solicitação e impedir a confirmação da solicitação.
    
    -   **Ações para prosseguir:** contatar a ID. / Contatar o titular principal da conta. 
        
    -   **Exemplo de mensagem: Você não tem autorização para concluir essa ação.** Entre em contato conosco ou com o titular principal da conta para mais informações.
        

![image-20260616-140752.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433959/download)

**Cenário: Tratativa de erro pós-cancelamento por parte do usuário** 

-   `REQ.PG-10400` Redirecionar o usuário para a ITP se ele cancelar a solicitação mesmo após a identificação de um erro (ex.: conta indisponível).
    
    -   **Ações para prosseguir:** \-
        
    -   **Exemplo de mensagem:** \-
        

![image-20260616-141346.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433956/download)

**Cenário: Erros na tentativa de confirmação**

-   `REQ.PG-10500` Informar ao usuário que a solicitação não foi concluída devido à expiração do prazo para confirmação da ITP.
    
    -   **Ações para prosseguir:** iniciar nova solicitação. 
        
    -   **Exemplo de mensagem: Falha na solicitação.** Sua solicitação falhou devido a problemas internos na \[Iniciadora\]. Tente novamente.
        

![image-20260616-142011.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433953/download)

* * *

# Etapa 4: Redirecionamento

#F4F5F7

## Requisitos - ID

**Cenário: Erros no redirecionamento ID > ITP**

-   `REQ.PG-10600` Redirecionar o usuário para a ITP se houver erro na confirmação da solicitação decorrente de indisponibilidade da conta, saldo insuficiente, falha de infraestrutura ou outros impedimentos.
    
    -   **Ações para prosseguir:** \-
        
    -   **Exemplo de mensagem:** \-
        

![image-20260323-165706.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433968/download)

* * *

# Etapa 5: Efetivação

#F4F5F7

## Requisitos - ITP

**Cenário: Erros na efetivação**

-   `REQ.PG-10700` Informar ao usuário sobre a indisponibilidade do sistema e sobre a possibilidade de a solicitação ter sido processada (no backend), mesmo sem confirmação do resultado.
    
    -   **Ações para prosseguir:** verificar se a solicitação foi efetivada na ID./Tentar novamente mais tarde caso a solicitação não tenha sido efetivada. 
        
    -   **Exemplo de mensagem: Sistema indisponível.** Verifique na sua instituição se a solicitação foi concluída. Caso não tenha sido, tente novamente mais tarde.
        

![image-20260616-142127.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433965/download)REQ.PG-10701

-   `REQ.PG-10701` Informar ao usuário sobre a falha do pagamento inicial avulso e a necessidade de contatar o recebedor ou ITP para regularizar a situação, sobre a manutenção da autorização de Pix Automático e sobre a possibilidade, a critério do recebedor, de cancelamento posterior da autorização.
    
    -   **Ações para prosseguir:** contatar o recebedor ou ITP para regularizar o pagamento pendente.  
        
    -   **Exemplo de mensagem: Saldo insuficiente!** Não foi possível concluir o pagamento de adesão com Pix, por falta de saldo na sua conta. A autorização de Pix Automático para \[Empresa X\] foi criada e poderá, a critério do recebedor, ser encerrada posteriormente. Entre em contato com o recebedor para regularizar o pagamento de adesão.
        

![image-20251120-194355.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433962/download)

#F4F5F7

## Recomendações - ITP

**Cenário: Otimização da solicitação em caso de erro** 

-   `REC.PG-02600` Ao receber o usuário de volta após a identificação do erro, otimizar a nova solicitação, mantendo os dados corretos já preenchidos e indicando a alteração apenas da informação que causou o erro.
    

![image-20260616-142234.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433977/download)

* * *

# Gestão na ITP

wide760#F4F5F7panel\_c1

## Requisitos - ITP

**Cenário: Erros na gestão**

-   `REQ.PG-10900` Se o usuário tentar cancelar uma solicitação que já está cancelada ou liquidada na ID, informar o usuário sobre a impossibilidade de cancelar a solicitação e o motivo.
    
    -   **Ações para prosseguir:** verificar na ID o estado atual do pagamento. 
        
    -   **Exemplo de mensagem: Cancelamento não permitido.** Este pagamento já foi processado/cancelado. Verifique o status na sua instituição para confirmar a situação da transação.
        

![image-20251121-192636.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433974/download)

-   `REQ.PG-11000` Informar ao usuário sobre falha no cancelamento da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde. 
        
    -   **Exemplo de mensagem:  Falha no cancelamento.** Não foi possível cancelar \[a solicitação\]. Tente novamente mais tarde.
        

![image-20260625-132528.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433971/download)REQ.PG-11001-   `REQ.PG-11001` Informar ao usuário se houver erro na alteração de algum parâmetro da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde. 
        
    -   **Exemplo de mensagem: Falha na alteração.** Não foi possível realizar essa alteração. Tente novamente mais tarde. ![image-20260625-132619.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433986/download)

* * *

# Gestão na ID

wide760#F4F5F7panel\_c1

## Requisitos - ID

-   `REQ.PG-11000` Informar ao usuário sobre falha no cancelamento da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde. 
        
    -   **Exemplo de mensagem:  Falha no cancelamento.** Não foi possível cancelar \[a solicitação\]. Tente novamente mais tarde.
        

![image-20251126-201508.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433983/download)

-   `REQ.PG-11001` Informar ao usuário se houver erro na alteração de algum parâmetro da solicitação.
    
    -   **Ações para prosseguir:** tentar novamente mais tarde. 
        
    -   **Exemplo de mensagem: Falha na alteração.** Não foi possível realizar essa alteração. Tente novamente mais tarde. 
        

![image-20251126-201853.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433980/download)

REQ.PG-11002

**Cenário: Erros na liquidação do pagamento**

-   `REQ.PG-11002` Se após a última tentativa de liquidação, um pagamento da recorrência falhar, informar ao usuário sobre a falha sem oferecer outros meios de pagamento.
    
    -   **Ações para prosseguir:** contatar o recebedor ou ITP para regularizar a situação. 
        
    -   **Exemplo de mensagem: Pagamento não realizado.** Não foi possível realizar o pagamento com Pix Automático para **Telefonia S/A** por falha de comunicação. Contate o recebedor para regularizar. 
        

![image-20251120-194639.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433995/download)

* * *

# Casos de erro de Pix Automático Sem Redirecionamento (JSR)

Esta seção descreve os requisitos e recomendações para tratar erros que ocorrem somente na jornada de Pix Automático Sem Redirecionamento (JSR)

# Etapa 3: Efetivação

#F4F5F7

## Recomendações - ITP

**Cenário: Erros na liquidação do pagamento** 

-   `REC.PG-02700` Informar ao usuário se o valor do pagamento realizado por meio de um vínculo de conta ultrapassar o limite definido para o vínculo e impedir a confirmação do pagamento.
    
    -   **Ações para prosseguir:** ajustar o valor do pagamento e tentar novamente. / Tentar novamente com outro vínculo de conta que possua limite disponível. 
        
    -   **Exemplo de mensagem: Limite do vínculo excedido.** O valor da transação excede o limite diário/por transação definido para este vínculo de conta. Altere o valor da transação ou use outra conta para concluir o pagamento. 
        

![image-20251125-221528.png](https://openfinancebrasil.atlassian.net/wiki/rest/api/content/2172433700/child/attachment/att2172433992/download)

* * *

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Automático

**Jornada**

Casos de erro

**Proposta**

**Instituição**

ITP

**Justificativa**

Arranjo de pagamento, IN BCB 760

**ID**

`REQ.PG-09203`

**Texto**

Se o usuário tentar fazer a leitura de um QR Code de Pix Automático em uma ITP que também não seja uma ID, informá-lo que o tipo de QR Code informado não pode ser lido na ITP.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Automático

**Jornada**

Casos de erro

**Proposta**

**Instituição**

ITP

**Justificativa**

Arranjo de pagamento, IN BCB 760

**ID**

`REQ.PG-10701`

**Texto**

Informar ao usuário sobre a falha do pagamento inicial avulso e a necessidade de contatar o recebedor ou ITP para regularizar a situação, sobre a manutenção da autorização de Pix Automático e sobre a possibilidade, a critério do recebedor, de cancelamento posterior da autorização.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Automático

**Jornada**

Casos de erro

**Proposta**

**Instituição**

ITP, ID

**Justificativa**

Arranjo de pagamento, IN BCB 760

**ID**

`REQ.PG-11001`

**Texto**

Informar ao usuário se houver erro na alteração de algum parâmetro da solicitação.

true

Liste as "chaves" nesta coluna — elas vão ser os títulos das colunas na tabela de relatório

Liste o "valor" de cada chave nesta coluna — eles vão preencher as linhas na tabela de relatório

**Produto**

Pix Automático

**Jornada**

Casos de erro

**Proposta**

**Instituição**

ID

**Justificativa**

Arranjo de pagamento, IN BCB 760

**ID**

`REQ.PG-11002`

**Texto**

Se após a última tentativa de liquidação, um pagamento da recorrência falhar, informar ao usuário sobre a falha sem oferecer outros meios de pagamento.
