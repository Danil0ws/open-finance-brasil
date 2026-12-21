# Consentimento - Regras de Obrigatoriedade (additionalInfo)

v 1.0.9

**Guia de leitura**

1.  Se o campo não está listado, é porque não existe a obrigatoriedade de enviá-lo.
    
2.  Nos endpoints, a referência “v_x_” indica que se aplicam às versões listadas na coluna “Versões”. Por exemplo, Endpoint “open-banking/automatic-payments/v_x_/recurring-consents/{recurringConsentId}” e Versões “v1 v2” significa que o endpoint é válido para as versões 1 e 2.
    

Dica: para rolar a tabela horizontalmente, segure SHIFT e utilize o botão de rolagem do mouse.

Dica: não existe a opção de exportar as tabelas para Excel, porém pode-se selecionar o conteúdo da página com CTRL+A, copiar e colar no Excel.

# **Dados Cadastrais e Transacionais**

### Consentimento

**Campo**

**Definição**

**Regra de preenchimento**

**Tipo**

**Roles**

**Http code**

**Métodos**

**Domínio**

**Endpoints**

**Versões**

**Tamanho máximo**

**Padrão**

**Exemplo**

authorisationFlowIntent

Intenção de início da jornada Hybrid flow ou CIBA pela instituição receptora

O campo deve ser preenchido obrigatoriamente com um dos valores do enum: HYBRID\_FLOW, CIBA

Nota técnica: Esta informação não existe tecnicamente na API de Consentimento; caberá a instituição receptora, por seu conhecimento prévio, reportar sua intenção de fluxo que será efetivamente utilizado.

string

CLIENT

Todos

POST

HYBRID\_FLOW, CIBA

/open-banking/consents/v_x_/consents

v3

CIBA

companyProfileInfo

Objeto JSON que representa o perfil da Pessoa Jurídica (PJ) do cliente, contendo informações como a natureza jurídica e o porte da empresa, conforme a classificação oficial da Receita Federal do Brasil.

**Obrigatório para clientes PJ**. O objeto deve conter um objeto de perfil da empresa. As informações de natureza jurídica e porte devem ser obtidas prioritariamente da **API oficial Consulta CNPJ (RFB/SERPRO) ou dos Dados Abertos do CNPJ (RFB)**, conforme o Dicionário de Dados do CNPJ da Receita Federal. Este objeto deve ser enviado como parte do additionalInfo ao consumir as APIs de criação de consentimento para dados e serviços.

-   [Consulta CNPJ — Catálogo de APIs governamentais](https://www.gov.br/conecta/catalogo/apis/consulta-cnpj) (API/Swagger)
    
-   [Portal de Dados Abertos](https://dados.gov.br/dados/conjuntos-dados/cadastro-nacional-da-pessoa-juridica---cnpj) (arquivo de dados)
    
-   [Consulta CNPJ](https://www.loja.serpro.gov.br/consulta-cnpj/product/consultacnpj) (API Consulta CNPJ)
    

Para mais detalhes, consulte nosso FAQ.

object

CLIENT

Todos

POST

/open-banking/consents/v_x_/consents

v3

N/A

Objeto JSON

{ "naturezaJuridica": "2135", "porteEmpresa": "01" }

naturezaJuridica

Código que identifica a constituição jurídico-institucional da entidade, conforme a Tabela de Natureza Jurídica do IBGE, categorizando-a em: Administração pública; Entidades empresariais; Entidades sem fins lucrativos; Pessoas físicas e organizações internacionais; e Outras instituições extraterritoriais.

**Obrigatório para clientes PJ.** O cliente (receptor/iniciador) deve obter essa informação a partir de fontes oficiais (ex., Governo Federal/Dados Abertos/Base CNPJs ou API do SERPRO), com base no CNPJ do usuário, e reportá-la como parte do additionalInfo quando houver consumo as APIs de criação de consentimento para compartilhamento de dados e serviços.

string

CLIENT

Todos

POST

/open-banking/consents/v_x_/consents

v3

4

^\\d{4}$

2135

porteEmpresa

Código numérico que identifica o porte da empresa do cliente Pessoa Jurídica (PJ), conforme a classificação oficial da Receita Federal do Brasil.

**Obrigatório para clientes PJ**. O receptor/iniciador, que detém o CNPJ do usuário, é responsável por obter o código do porte da empresa. Esta informação deve ser consultada e validada a partir de fontes oficiais, como a base de Dados Abertos do CNPJ ou a API do SERPRO, ambas mantidas pelo Governo Federal, e conforme o Dicionário de Dados do CNPJ da Receita Federal. O valor deve ser enviado como parte do additionalInfo quando houver consumo as APIs de criação de consentimento para compartilhamento de dados e serviços.

string

CLIENT

Todos

POST

/open-banking/consents/v_x_/consents

v3

2

^\\d{2}$

01

consentId

O consentId é o identificador único do consentimento e deverá ser um URN - Uniform Resource Name.

Deve ser preenchido com a mesma string obtida no campo .data.consentId retornado após a chamada inicial na API “POST /consents”

string

CLIENT

Todos menos 4xx e 5xx para o método POST

POST  
GET  
DELETE

/open-banking/consents/v_x_/consents  
/open-banking/consents/v_x_/consents/{consentId}  
/open-banking/consents/v_x_/consents/{consentId}/extensions  
/open-banking/consents/v_x_/consents/{consentId}/extends

v3

100

^urn:\[a-zA-Z0-9\]\[a-zA-Z0-9-\]{0,31}:\[a-zA-Z0-9()+,\\-.:=@;$\_!\*'%\\/?#\]+$

urn:bancoex:C1DD33123

dropReason

Razão pela qual um usuário não conseguiu prosseguir em uma jornada, especificamente no contexto de consentimentos

O campo dropReason deve ser adicionado nas informações do campo additionalInfo que deverá ser enviado no reporte do provedor do serviço consumido (papel SERVER)

-   **NONE:** O servidor confirmou que o CPF/CNPJ possui credencial autenticadora apta a prosseguir e alçadas suficientes para o fluxo, seja por verificação na sessão, seja por checagem em seus registros. O drop, se houve, ocorreu por razão alheia a credencial e alçadas, incluindo a não-conclusão ou não-resposta do usuário dentro do prazo (abandono).
    
-   **NO\_CREDENTIAL:** Quando o CPF/CNPJ não possui credencial autenticadora cadastrada na instituição, por inexistência de relacionamento ou por nunca ter habilitado credencial, alinhado à definição de cliente da IN 706, §2.6.2.
    
-   **CREDENTIAL\_UNAVAILABLE:** Quando o CPF/CNPJ possui credencial autenticadora cadastrada mas ela está temporariamente indisponível para uso (bloqueio por tentativas, expiração, inativação, 2FA indisponível, bloqueio cautelar, KYC pendente), ou quando uma falha técnica impede verificar o estado da credencial. Em ambos os casos o usuário permanece reconhecido como cliente para fins da IN 706, §2.6.2. Na impossibilidade técnica de determinar o estado, classifica-se CREDENTIAL\_UNAVAILABLE; NO\_CREDENTIAL fica reservado aos casos de ausência comprovada de credencial.
    
-   **NO\_AUTHORITY:** Quando o CPF/CNPJ possui credencial autenticadora e consegue se autenticar, mas não dispõe de poderes ou alçadas suficientes para prosseguir no fluxo de compartilhamento de dados e serviços.
    
-   **NO\_AUTHORITY\_PERSON\_MISMATCH:** Quando a identidade autenticada não corresponde àquela para a qual o consentimento foi criado. Aplica-se ao Hybrid Flow.
    

string

SERVER

Todos

POST

CREDENTIAL\_UNAVAILABLE, NO\_AUTHORITY, NO\_AUTHORITY\_PERSON\_MISMATCH, NO\_CREDENTIAL, NONE

/open-banking/consents/v_x_/consents

v3

NO\_CREDENTIAL

expirationDateTime

Data e hora de expiração da permissão. Reflete a data limite de validade do consentimento. Uma string com data e hora conforme especificação RFC-3339, sempre com a utilização de timezone UTC(UTC time format).

De preenchimento obrigatório nos casos em que houver validade determinada. Em casos de consentimento com prazo indeterminado o campo não deve ser preenchido.

string

CLIENT

Todos exceto 4xx e 5xx

POST  
GET

/open-banking/consents/v_x_/consents  
/open-banking/consents/v_x_/consents/{consentId}  
/open-banking/consents/v_x_/consents/{consentId}/extends  
/open-banking/consents/v_x_/consents/{consentId}/extensions

v3

20

(^(\\d{4})-(1\[0-2\]|0?\[1-9\])-(3\[01\]|\[12\]\[0-9\]|0?\[1-9\])T(?:\[01\]\\d|2\[0123\]):(?:\[012345\]\\d):(?:\[012345\]\\d)Z$)

2021-05-21T08:30:00Z

journeyIsLinked

Indica que o consentimento é vinculado a outro em uma Jornada Otimizada

Deve ser preenchido com a mesma string enviada ou recebida no campo “.data.journey.isLinked”, retornado após a chamada inicial na API “POST /consents” (Pagamentos Automáticos) ou “POST /enrollments” (Jornada Sem Redirecionamento) em caso de Jornada Otimizada  
Em casos em que a informação não está disponível espera-se o envio do valor “false”.

string

CLIENT

Todos

POST  
GET

true, false

/open-banking/consents/v_x_/consents  
/open-banking/consents/v_x_/consents/{consentId}

v3

false

personType

Identifica a natureza do solicitante em uma transação ou consentimento.

Se .data.businessEntity estiver preenchido no payload, se estiver então preencher com "PJ", se não estiver então preencher com "PF"

string

CLIENT

Todos

POST

PESSOA\_JURIDICA, PESSOA\_NATURAL, PF, PJ

/open-banking/consents/v_x_/consents

v3

PJ

rejectedBy

Informar usuário responsável pela rejeição.

Deve ser enviado quando o status for REJECTED

USER - usuário

ASPSP - instituição transmissora

TPP - instituição receptora

string

CLIENT

Todos exceto 4xx e 5xx

GET

USER, ASPSP, TPP

/open-banking/consents/v_x_/consents/{consentId}

v3

ASPSP

rejectionReasonCode

Define o código da razão pela qual o consentimento foi rejeitado.

Deve ser enviado quando o status for REJECTED

CONSENT\_EXPIRED – consentimento que ultrapassou o tempo limite para autorização.

CUSTOMER\_MANUALLY\_REJECTED – cliente efetuou a rejeição do consentimento manualmente através de interação nas instituições participantes.

CUSTOMER\_MANUALLY\_REVOKED – cliente efetuou a revogação após a autorização do consentimento.

CONSENT\_MAX\_DATE\_REACHED – consentimento que ultrapassou o tempo limite de compartilhamento.

CONSENT\_TECHNICAL\_ISSUE – consentimento que foi rejeitado devido a um problema técnico que impossibilita seu uso pela instituição receptora, por exemplo: falha associada a troca do AuthCode pelo AccessToken, durante o processo de Hybrid Flow.

INTERNAL\_SECURITY\_REASON – consentimento que foi rejeitado devido as políticas de segurança aplicada pela instituição transmissora.

CONSENT\_MISSING\_INFORMATION - rejeição por falta do nome do usuário PJ no CIBA.

string

CLIENT

Todos exceto 4xx e 5xx

GET

CONSENT\_EXPIRED, CUSTOMER\_MANUALLY\_REJECTED, CUSTOMER\_MANUALLY\_REVOKED, CONSENT\_MAX\_DATE\_REACHED, CONSENT\_TECHNICAL\_ISSUE, INTERNAL\_SECURITY\_REASON, CONSENT\_MISSING\_INFORMATION

/open-banking/consents/v_x_/consents/{consentId}

v3

CONSENT\_EXPIRED

status

Identifica o status atual do recurso (como um consentimento ou um pagamento) que está sendo reportado.

Deve ser preenchido com a mesma string obtida no ".data.status". Caso a informação esteja em formato de lista, enviar apenas o valor do primeiro item da lista

string

CLIENT

Todos menos 4xx e 5xx

GET

AUTHORISED, AWAITING\_AUTHORISATION, REJECTED

/open-banking/consents/v_x_/consents/{consentId}

v3

AUTHORISED

tokenId

Identificador único e criptograficamente seguro do token utilizado no consumo da API.  
A implementação do tokenId preencherá a lacuna de rastreabilidade, permitindo vincular a emissão de cada token (incluindo os de CLIENT\_CREDENTIALS) às suas respectivas jornadas, mesmo quando múltiplos consentimentos forem iniciados por um único token. Isso resultará em uma visão mais completa da jornada do token, aprimorando a capacidade de rastreabilidade e análise operacional para as instituições e do ecossistema

O tokenId será gerado pelo cliente (role CLIENT) no momento do reporte para a PCM, aplicado um hash SHA256 sobre o token recebido e um Pepper (segredo) gerenciado internamente pela instituição. Este tokenId deve ser reportado na PCM, complementando as informações já existentes de grant\_type e consentId (onde aplicável). Para garantir a robustez criptográfica do hash, o Pepper utilizado deverá ser um valor aleatório e criptograficamente forte, gerenciado internamente pela instituição. Recomenda-se um tamanho de 128 a 256 bits para o Pepper, aplicado no cálculo do tokenId, como por exemplo, SHA256 (token + Pepper). O tokenId será composto pelos 72 bits iniciais do hash Base64URL-safe encoded. 

 **Importante:** O tokenId será gerado apenas quando o token for recebido com sucesso na resposta do POST /token. Em casos nos quais a requisição ao POST /token resultar em erros 4xx ou 5xx, o token não será obtido e, consequentemente, o tokenId não poderá ser gerado. Nessas situações, o campo tokenId deve ser omitido do reporte à PCM.

string

CLIENT

Todos exceto 4xx e 5xx

Todos

/open-banking/consents/v_x_/consents  
/open-banking/consents/v_x_/consents/{consentId}  
/open-banking/consents/v_x_/consents/{consentId}/extends  
/open-banking/consents/v_x_/consents/{consentId}/extensions

v3

**Dados de entrada**

-   Token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' (JWT completo)
    
-   Pepper: '\[valor secreto da instituição\]'
    

**Processo**  
Concatenar: token + pepper  
Hash SHA256: da string concatenada  
Truncar: primeiros 72 bits (9 bytes)  
Codificar: Base64URL-safe  
**Resultado**  
{  
"additionalInfo": {  
"tokenId": "c9ng8aKzxNXm"  
}  
}
