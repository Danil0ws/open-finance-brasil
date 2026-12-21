# FAQ - PCM

#### O que significa a sigla P.C.M.?

PCM significa Plataforma de Coleta de Métricas.

#### Onde podemos acessar a documentação da PCM?

A documentação está publicada na Área do Desenvolvedor dentro do portal Open Finance Brasil. Link direto: Plataforma de Coleta de Métricas

#### Qual é o SLA para envio de reportes à PCM?

Diariamente é necessário enviar, até às 08:00 do dia seguinte (D+1) no horário padrão do Brasil (BRT), pelo menos 95% dos reportes referentes ao dia atual (D zero). Demais reportes devem ser enviados até “D+7” a partir do _timestamp_ da transação. A PCM não aceitará reportes enviados após decorrido este prazo. A meta diária pode ser infringida em uma janela de 30 dias corridos por até 4 vezes, e em uma janela de 90 dias por até 10 vezes.

Para os envios até D+7 o SLA é de 99%.

#### Preciso enviar dados da versão 1 da Fase 2?

Não. Esta versão está sendo depreciada.

#### Precisarei enviar dados referentes a futuras APIs em estado deprecated?

Sim. A única exceção é a versão 1.x.x da Fase 2.

#### Como faço para referenciar as marcas acionadas?

Atualmente os dados enviados à PCM não são diferenciados por marcas, estão à nível da organização (organization-org-id).

#### Havia um problema em minha integração e eu enviei um dado errado. Consigo corrigir?

Está previsto um método PUT para que o participante corrija algum dado de sua responsabilidade, entretanto o processo administrado de resolução de divergências será definido futuramente, após aprendizados baseados nos eventos observados no MVP.

#### Qual é o escopo de endpoints que a PCM vai receber?

São todas as APIs hoje disponíveis no Open Finance Brasil. Elas são separadas nas seguintes categorias:

**Private APIs:** que são as que possuem Dados de Cliente (fase 2), Serviços (fase 3) e Segurança (FAPI/OAUTH).

**OpenData APIs**: que são as APIs não autenticadas, que respondem por Dados Abertos (fase 1).

**Credit Portability API**: que são referentes ao produto Portabilidade de Crédito

**Hybrid Flow API**: que são para registro dos reportes de Hybrid Flow

**Payment Status API**: que são para envio dos reportes de Estados de Pagamentos, reportados pela Detentora

**Consents API**: que são para envio dos dados de Estoque de Consentimentos ativos das organizações

Você encontra na especificação técnica da PCM uma lista detalhada com todos os endpoints e que quais papéis necessitam realizar envio quais tipos de telemetria. Saiba mais

#### Temos a necessidade de teste funcional ou certificação específica dos participantes para a PCM?

Não há pré-certificação. Está previsto para que a FVP (Ferramenta de Validação em Produção) envie telemetria à PCM sobre todas as requisições feitas, e, desta forma, será possível ter métricas relativas à conformidade da integração feita pelo participante em ambiente produtivo.

#### Podemos enviar dados de sandbox para a PCM?

Nós recomendamos que sejam enviados dados produtivos, a fim de se colaborar para testarmos a capacidade de pareamento real da plataforma.

#### Quais são os padrões de certificado de segurança que precisam ser adotados para se integrar à PCM?

A PCM utiliza o padrão de tokens OAuth2, na modalidade client\_credentials. Deve-se utilizar, para tal, um certificado de transporte (mTLS) padrão Open Finance Brasil (BRCAC) atrelado a sua organização. Para detalhes, consulte a documentação técnica da PCM.

#### Minha instituição não possui BRCAC. Como faço para me integrar à PCM?

Você poderá utilizar o certificado emitido pelo Diretório de sandbox. Para sua plena operação e 1/2/23, uma alternativa está em definição pelo GT Arquitetura.

#### Qual é o prazo para se integrar à PCM?

Prazo estabelecido, conforme Open Finance Informa #282, para 1/Fev/2023.

#### Qual é o processo para correção de eventos com divergência de reportes com status PAIRED\_INCONSISTENT ou UNPAIRED?

Está previsto um método PUT para que o participante corrija algum dado de sua responsabilidade, entretanto o processo administrado de resolução de divergências será definido futuramente, após aprendizados baseados nos eventos observados no MVP.

#### Como é contabilizada a paginação?

Atualmente não é feita contabilização de paginações pela PCM. Será feito um estudo para adição do pagination-key como campo no additionalInfo.

#### Estou com uma dúvida que não está explicada nem na documentação neste FAQ. Como faço para fazer perguntas para especialistas em PCM?

Utilize o Service Desk, reportando através de tickets suas dúvidas para análise e reposta pela equipe de apoio do Open Finance.

#### Não há incoerência entre falar para não criticar a criação do consentimento, e informar se é ou não é cliente?

Os impedimentos colocados na API de pagamentos dizem respeito ao que não informar ao iniciador no momento de criação de consentimento e, portanto, não se aplicam ao processo de reporte, que ocorre de forma assíncrona à criação do consentimento, e reporta-se ao perímetro central. Por este motivo, entendemos não haver incoerência entre as recomendações.  
O consentimento é criado sem qualquer crítica e, depois, em tempo de reporte, eventuais críticas ou complementação de dados são executadas para enviar o reporte apenas ao perímetro central.

#### Como deve ser feito o envio do additionalInfo companyProfileInfo?

Neste campo devem ser informados o porte da empresa e a natureza jurídica das transações envolvendo PJ. As informações de natureza jurídica e porte devem ser obtidas prioritariamente da **API oficial Consulta CNPJ (RFB/SERPRO) ou dos Dados Abertos do CNPJ (RFB)**, conforme o Dicionário de Dados do CNPJ da Receita Federal. Este objeto deve ser enviado como parte do additionalInfo ao consumir as APIs de criação de consentimento para dados e serviços.

-   -   [Consulta CNPJ — Catálogo de APIs governamentais](https://www.gov.br/conecta/catalogo/apis/consulta-cnpj) (API/Swagger)
        
    -   [Portal de Dados Abertos](https://dados.gov.br/dados/conjuntos-dados/cadastro-nacional-da-pessoa-juridica---cnpj) (arquivo de dados)
        

Existem situações em relação à defasagem de atualização dos Dados Abertos do CNPJ e reconhecemos que a utilização dessa fonte pode implicar indisponibilidade temporária de informações referentes a empresas constituídas após sua última publicação. Entretanto, é importante esclarecer que o preenchimento do campo companyProfileInfo é necessário para a composição das informações de telemetria da PCM, conforme os requisitos estabelecidos pela Estrutura. Trata-se de uma informação necessária ao monitoramento, cuja disponibilização é acompanhada também pelo Banco Central e pela área de Produtos.

Nesse contexto, embora a regulamentação do Banco Central não estabeleça diretamente a obrigatoriedade de contratação de uma fonte específica, a instituição deve assegurar o fornecimento das informações requeridas pela Estrutura. Assim, quando a informação não estiver disponível na fonte gratuita utilizada, cabe à instituição buscar os meios necessários para obtê-la, inclusive por meio de fontes alternativas, como a API Consulta CNPJ.

-   -   [Consulta CNPJ](https://www.loja.serpro.gov.br/consulta-cnpj/product/consultacnpj) (API Consulta CNPJ)
        

Dessa forma, não há previsão de dispensa do preenchimento do campo ou de tratamento da sua ausência como uma situação de conformidade. Consequentemente, os apontamentos realizados no monitoramento permanecem sujeitos aos critérios atualmente estabelecidos.
