# Changelog - [DC] Consentimento - v3.4.0 - v3.4.0-rc.1

none

## POST /consents

### Request

**Campo**

**O que foi alterado?**

**Tipo da Alteração**

**Antes**

**Depois**

post/responses/422/errors/items/code

Alterado - "description"

Alteração

-   SEM\_PERMISSOES\_FUNCIONAIS\_RESTANTES
    
-   INFORMACOES\_PJ\_NAO\_INFORMADAS
    
-   PERMISSOES\_PJ\_INCORRETAS
    
-   PERMISSAO\_PF\_PJ\_EM\_CONJUNTO
    
-   COMBINACAO\_PERMISSOES\_INCORRETA
    
-   DATA\_EXPIRACAO\_INVALIDA
    
-   ERRO\_NAO\_MAPEADO
    

A opção “ERRO\_NAO\_MAPEADO” só deve ser utilizada caso não haja um code especifico mapeado para o erro.  

Código que identifica de forma específica o motivo pelo qual a requisição não pôde ser processada. A instituição deve utilizar o código correspondente à causa efetivamente identificada, conforme as opções abaixo: 

-   \`SEM\_PERMISSOES\_FUNCIONAIS\_RESTANTES\`: indica que a receptora enviou uma solicitação de consentimento contendo apenas permissões relativas a produtos de seleção individual (como Contas de Depósito/Cartão de Crédito) que a Transmissora não oferece no seu portfólio, incluindo casos onde são solicitadas permissões PF onde só suportam contas PJ e vice versa;
    

-   \`INFORMACOES\_PJ\_NAO\_INFORMADAS\`: indica foi solicitado permissões exclusivas do segmento Pessoa Jurídica (agrupamentos de permissões \`CUSTOMERS\_BUSINESS\` / Dados Cadastrais PJ), mas a Receptora não enviou o bloco de dados ou identificação do titular PJ (\`businessEntity\`) na requisição
    

-   \`PERMISSOES\_PJ\_INCORRETAS\` Ocorre quando a Receptora inclui o bloco de identificação de Pessoa Jurídica (\`businessEntity\`), porém solicita permissões exclusivas de cadastro de Pessoa Física (agrupamentos \`CUSTOMERS\_PERSONAL\`)
    

-   \`PERMISSAO\_PF\_PJ\_EM\_CONJUNTO\`: Ocorre quando a Receptora envia no mesmo payload de consentimento permissões de dados cadastrais de Pessoa Física (\`CUSTOMERS\_PERSONAL\`) e de Pessoa Jurídica (\`CUSTOMERS\_BUSINESS\`) misturadas
    

-   \`COMBINACAO\_PERMISSOES\_INCORRETA\`: Ocorre quando a Receptora envia uma combinação ou agrupamento de permissões (\*permissions\*) desalinhado com a matriz oficial de agrupamentos mínimos de produtos exigida pelas especificações do Open Finance Brasil
    

-   \`DATA\_EXPIRACAO\_INVALIDA\`: Ocorre quando a data limite de expiração (\`expirationDateTime\`) informada no pedido de criação ou renovação do consentimento é inválida, estando situada no passado, sendo menor ou igual à expiração atual, ou ultrapassando o limite máximo permitido pelas regras vigentes (ex.: superior a 1 ano quando não for prazo indeterminado)
    

-   \`ERRO\_NAO\_MAPEADO\`: deve ser utilizado exclusivamente quando a causa do erro não possuir um código específico previamente mapeado entre as opções disponíveis. A instituição não deve utilizar este código quando houver uma opção específica aplicável ao erro identificado. 
    

  

## DELETE /consents/{consentId}

### Request

**Campo**

**O que foi alterado?**

**Tipo da Alteração**

**Antes**

**Depois**

delete/responses/422/errors/items/code

Alterado - "description"

Alteração

-   CONSENTIMENTO\_EM\_STATUS\_REJEITADO
    

  

Código de erro específico de negócio retornado no status HTTP 422 durante a tentativa de exclusão ou revogação do consentimento (DELETE /consents/{consentId}) no Open Finance Brasil.

Valores possíveis e seus contextos de ocorrência:  
 

-   \`CONSENTIMENTO\_EM\_STATUS\_REJEITADO\`: Ocorre quando a Instituição Receptora dispara uma requisição de exclusão/revogação para um consentimento que já se encontra no estado final \`REJECTED\`.
    

  
   
Como o estado \`REJECTED\` é um estado terminal e imutável na máquina de estados do Open Finance Brasil, nenhuma transição ou alteração adicional é permitida, resultando na rejeição da requisição com erro funcional HTTP 422.   

## POST /consents/{consentId}/extends

### Request

**Campo**

**O que foi alterado?**

**Tipo da Alteração**

**Antes**

**Depois**

post/responses/422/errors/items/code

Alterado - "description"

Alteração

Códigos de erros previstos na durante o processo de extensão do consentimento:

-   DEPENDE\_MULTIPLA\_ALCADA: Necessário aprovação de múltipla alçada.
    
-   ESTADO\_CONSENTIMENTO\_INVALIDO: Estado inválido do consentimento.
    
-   DATA\_EXPIRACAO\_INVALIDA: Nova data para expiração do consentimento é inválida.
    
-   ERRO\_NAO\_MAPEADO: Utilizado quando não houver um code de erro definido.
    

  

Código de erro específico de negócio retornado no status HTTP 422 durante o processo de renovação simplificada / extensão do consentimento (POST /consents/{consentId}/extends) no Open Finance Brasil. Valores possíveis e seus contextos de ocorrência:  
 

-   \`DEPENDE\_MULTIPLA\_ALCADA\`: Ocorre quando é solicitada a extensão do consentimento de um cliente Pessoa Jurídica (PJ) que exige alçadas de aprovação ou assinaturas de múltiplos representantes legais/sócios na instituição transmissora. Como a renovação simplificada é executada exclusivamente via backend (sem redirecionamento do usuário ao canal da transmissora), a extensão direta não é permitida para este perfil, devendo a criação de um novo consentimento com redirecionamento ou via protocolo desacoplado (CIBA).
    

  
 

-   \`ESTADO\_CONSENTIMENTO\_INVALIDO\`: Ocorre na tentativa de estender a validade de um consentimento que não se encontra ativo no status \`AUTHORISED\` (por exemplo, quando o consentimento já está em um estado final como \`REJECTED\`, expirado ou revogado pelo cliente).
    

  
 

-   \`DATA\_EXPIRACAO\_INVALIDA\`: Ocorre quando o parâmetro de nova data de expiração (\`expirationDateTime\`) fornecido na requisição é semanticamente inválido — por estar situado no passado em relação à data atual da requisição (\`currentDateTime\`), por ser menor ou igual à data de expiração atual do consentimento, ou por não seguir as especificações formais do perfil FAPI .
    

  
 

-   \`ERRO\_NAO\_MAPEADO\`: Código reservado e utilizado exclusivamente como fallback para indicar cenários de falhas de validação semântica ou funcional no HTTP 422 durante o processo de extensão que ainda não possuam um código específico formalmente enum-mapeado nesta versão da especificação (não devendo ser utilizado para mascarar erros de segurança HTTP 401/403 ou erros de transporte).
