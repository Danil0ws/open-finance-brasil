# [PT] Padrão de Certificados Open Finance Brasil 3.0

13falsenonelisttrue

## Prefácio

This document is also available in English.

A Associação Open Finance Brasil é responsável por criar os padrões e especificações necessários para atender aos requisitos e obrigações da regulamentação do Open Finance Brasil.

Esta especificação define os perfis de certificados utilizados no ecossistema Open Finance Brasil e os requisitos adicionais necessários para interoperabilidade entre participantes.

É possível que alguns elementos deste documento estejam sujeitos a direitos de patente. A Associação Open Finance Brasil não se responsabiliza pela identificação de qualquer ou todos os direitos de patente.

## Objetivo

Especificar o conjunto de certificados necessários que devem ser utilizados pelas entidades participantes do Open Finance Brasil para garantir interoperabilidade para autenticação, confidencialidade, integridade e não repúdio entre os participantes, bem como para os usuários e consumidores destas entidades. O público desta especificação são entidades participantes do Open Finance Brasil que necessitam fazer a emissão de certificados para se autenticar junto a outras entidades, bem como oferecer a seus clientes um canal de autenticação seguro.

Esta especificação complementa os requisitos da ICP-Brasil. O Open Finance Brasil não redefine políticas, perfis, algoritmos, extensões, cadeia de certificação, procedimentos de emissão ou requisitos mínimos definidos pela ICP-Brasil.

## Convenções Notacionais

As palavras-chave "deve" (shall), "não deve" (shall not), "deveria" (should), "não deveria" (should not) e "pode" (may) presentes nesse documento devem ser interpretadas conforme as diretrizes descritas em \[ISO Directive Part 2\]\[ISODIR2\] observando seguinte equivalência:

-   "deve" => equivalente ao termo "shall" e expressa um requerimento definido no documento (nas traduções é similar ao termo "must", que pode denotar um requerimento externo ao documento);
    
-   "não deve" => equivalente ao termo "shall not" e também expressa um requerimento definido no documento;
    
-   "deveria" e "não deveria"=> equivalente ao termo "should" e "should not" e expressa uma recomendação
    
-   "pode" => equivalente ao termo "may" indica uma permissão
    

Estas palavras-chave não são usadas como termos de dicionário, de modo que qualquer ocorrência deles deve ser interpretada como palavras-chave e não devem ser interpretados com seus significados de linguagem natural.

## 1\. Escopo

Esta especificação se aplica aos certificados utilizados no Open Finance Brasil para:

-   Autenticar mutuamente (MTLS - Mutual TLS) as aplicações dos participantes;
    
-   Assinatura de Mensagens (JWS - JSON Web Signature) de aplicações para garantir a autenticidade e não repúdio de mensagens entre os participantes;
    
-   Apresentar um canal seguro e confiável para clientes do Open Finance Brasil;
    
-   Autenticar participantes no Diretório de participantes do Open Finance Brasil.
    
-   Compatibilidade com perfis de certificado atualmente aceitos.
    

## 2\. Referências Normativas

Os documentos abaixo são indispensáveis para aplicação desta especificação. Para referências não datadas, aplica-se a edição vigente do documento referenciado, incluindo emendas e atualizações.

-   \[ISODIR2\] ISO/IEC Directives Part 2: [ISO/IEC Directives, Part 2 — Principles and rules for the structure and drafting of ISO and IEC documents](https://www.iso.org/sites/directives/current/part2/index.xhtml)
    
-   \[RFC5280\] Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile: [https://datatracker.ietf.org/doc/html/rfc5280](https://datatracker.ietf.org/doc/html/rfc5280)
    
-   \[RFC4514\] Lightweight Directory Access Protocol (LDAP): String Representation of Distinguished Names: [https://datatracker.ietf.org/doc/html/rfc4514](https://datatracker.ietf.org/doc/html/rfc4514)
    
-   \[RFC6749\] The OAuth 2.0 Authorization Framework: [https://datatracker.ietf.org/doc/html/rfc6749](https://datatracker.ietf.org/doc/html/rfc6749)
    
-   \[RFC7515\] JSON Web Signature (JWS): [https://datatracker.ietf.org/doc/html/rfc7515](https://datatracker.ietf.org/doc/html/rfc7515)
    
-   \[RFC7519\] JSON Web Token (JWT): [https://datatracker.ietf.org/doc/html/rfc7519](https://datatracker.ietf.org/doc/html/rfc7519)
    
-   \[RFC7591\] OAuth 2.0 Dynamic Client Registration Protocol: [https://datatracker.ietf.org/doc/html/rfc7591](https://datatracker.ietf.org/doc/html/rfc7591)
    
-   \[RFC7592\] OAuth 2.0 Dynamic Client Registration Management Protocol: [https://datatracker.ietf.org/doc/html/rfc7592](https://datatracker.ietf.org/doc/html/rfc7592)
    
-   \[RFC8705\] OAuth 2.0 Mutual-TLS Client Authentication and Certificate-Bound Access Tokens: [https://datatracker.ietf.org/doc/html/rfc8705](https://datatracker.ietf.org/doc/html/rfc8705)
    
-   \[BCP195\] Recommendations for Secure Use of Transport Layer Security (TLS) and Datagram Transport Layer Security (DTLS): [https://datatracker.ietf.org/doc/html/bcp195](https://datatracker.ietf.org/doc/html/bcp195)
    
-   \[OFB-FAPI\] Open Finance Brasil Financial-grade API Security Profile.
    
-   \[OFB-FAPI-DCR\] Open Finance Brasil Financial-grade API Dynamic Client Registration Profile.
    
-   \[DOC-ICP-01\] Declaração de Práticas de Certificação da Autoridade Certificadora Raiz da ICP-Brasil.
    
-   \[DOC-ICP-01.01\] Padrões e Algoritmos Criptográficos da ICP-Brasil.
    
-   \[DOC-ICP-04\] Requisitos Mínimos para as Políticas de Certificado na ICP-Brasil.
    
-   \[DOC-ICP-04.01\] Atribuição de OID na ICP-Brasil.
    
-   Resolução CG ICP-Brasil nº 211.
    
-   Resolução CG ICP-Brasil nº 212.
    
-   Resolução CG ICP-Brasil nº 215.
    
-   Instrução Normativa BCB que disponha sobre o Manual de Segurança do Open Finance Brasil.
    

## 3\. Termos e Definições

Para os fins desta especificação, aplicam-se os termos definidos na regulamentação do Open Finance Brasil, na ICP-Brasil, na RFC 5280, na RFC 4514, na RFC 8705 e nos demais documentos normativos referenciados.

**BRSeal**: Perfil de Certificados Digitais Open Finance Brasil utilizado para assinatura de mensagens e objetos digitais por pessoa jurídica participante, quando houver necessidade de identificar a organização responsável pela assinatura.

**OrganizationId**: Identificador da organização participante no Diretório do Open Finance Brasil, utilizado para correlacionar certificados, cadastros, aplicações e permissões da organização no ecossistema.

**Software Statement ID**: Identificador do Software Statement emitido pelo Diretório do Open Finance Brasil para uma aplicação, utilizado para vincular a aplicação cliente ao seu cadastro e à organização participante responsável.

**Subject DN**: Subject Distinguished Name do certificado, campo que identifica o titular do certificado e pode conter atributos necessários para interoperabilidade no Open Finance Brasil.

**RDN**: Relative Distinguished Name, componente do Subject DN utilizado para representar atributos individuais do titular do certificado, conforme representação textual definida na RFC 4514.

## 4\. Glossário

-   **AC**: Autoridade Certificadora
    
-   **API**: Application Programming Interface
    
-   **CSR**: Certificate Signing Request
    
-   **DCR**: Dynamic Client Registration
    
-   **DN**: Distinguished Name
    
-   **HTTP**: Hyper Text Transfer Protocol
    
-   **ICP**: Infraestrutura de Chaves Públicas
    
-   **JWS**: JSON Web Signature
    
-   **mTLS**: Mutual Transport Layer Security
    
-   **OID**: Object Identifier
    
-   **RDN**: Relative Distinguished Name
    
-   **SS**: Software Statement
    
-   **SSA**: Software Statement Assertion
    
-   **TLS**: Transport Layer Security
    

## 5\. Padrão de Certificados Open Finance Brasil

### 5.1. Introdução

O ecossistema Open Finance Brasil utiliza certificados digitais e o protocolo TLS para garantir confidencialidade, autenticação e integridade nas comunicações entre participantes, incluindo as APIs expostas pelas instituições participantes.

Os certificados também são utilizados para autenticação de aplicações cliente, inclusive em fluxos baseados em mTLS e autenticação de cliente com chave privada, para assinatura de mensagens e objetos digitais, e para validação de vínculos entre organização, aplicação e Diretório.

Quando aplicável, certificados também protegem interfaces acessadas por usuários finais, conforme a finalidade do certificado e o ambiente de confiança utilizado.

### 5.2. O que muda na versão 3.0

Esta versão estabelece a evolução do perfil BRCAC, utilizado para autenticação de aplicações cliente, para certificados da Família AE da ICP-Brasil.

A mudança será realizada de forma faseada, permitindo a coexistência temporária entre:

-   certificados BRCAC emitidos segundo o padrão anteriormente adotado no ecossistema; e
    
-   certificados BRCAC emitidos segundo o novo padrão baseado na Família AE.
    

As regras e os marcos aplicáveis a cada fase são apresentados no capítulo 6 desta especificação.

O perfil BRSeal não é alterado nesta etapa. Permanecem vigentes os requisitos e certificados atualmente admitidos para assinatura de mensagens e objetos digitais no Open Finance Brasil.

A futura evolução do BRSeal para certificados da Família SE integra o direcionamento de adequação aos novos tipos de certificados da ICP-Brasil, mas será realizada em fase posterior. A adoção da Família SE somente se tornará obrigatória após a publicação dos requisitos definitivos, do cronograma de implantação e das regras de compatibilidade correspondentes.

Não há alteração, nesta versão, nos atributos Open Finance exigidos para identificação da organização, da aplicação e dos vínculos junto ao Diretório.

BRCAC e BRSeal permanecem como perfis definidos pelo Open Finance Brasil, implementados por meio de certificados ICP-Brasil compatíveis. Eles não constituem tipos próprios de certificado da ICP-Brasil.

### 5.3. Estratégia de evolução e mapeamento por fase

Perfil Open Finance

Situação nesta versão

Padrão aplicável

Evolução prevista

BRCAC

Transição iniciada

Família AE, observadas as regras de compatibilidade temporária com certificados anteriores

Adoção exclusiva da Família AE após o encerramento da transição

BRSeal

Padrão atual mantido

Perfil atualmente admitido no ecossistema

Migração futura para a Família SE, em fase e cronograma próprios

Para o BRCAC, certificados da Família AE devem atender ao perfil ICP-Brasil aplicável e aos requisitos adicionais de interoperabilidade definidos nesta especificação.

Durante a transição, certificados BRCAC emitidos segundo o padrão anterior podem continuar a ser aceitos conforme o capítulo 6.

Para o BRSeal, permanece aplicável o padrão atualmente admitido no ecossistema. A referência à Família SE representa direcionamento futuro e não altera, nesta versão, os requisitos de emissão, aceitação ou validação dos certificados BRSeal atualmente utilizados.

Os certificados utilizados no ecossistema devem:

-   conter os atributos Open Finance exigidos;
    
-   permitir validação conforme as regras desta especificação;
    
-   observar as regras de compatibilidade e transição aplicáveis.
    

### 5.4. Separação de responsabilidades

A ICP-Brasil define os perfis, políticas, campos, extensões, algoritmos, cadeias, validade, mídias de armazenamento, emissão, revogação e demais requisitos mínimos dos certificados.

O Open Finance Brasil define somente requisitos adicionais necessários para interoperabilidade no ecossistema:

-   associação vigente ou futura entre perfil Open Finance e família ICP-Brasil, com indicação expressa de sua fase de aplicação;
    
-   atributos Open Finance exigidos no certificado;
    
-   validações junto ao Diretório;
    
-   finalidade de uso no ecossistema;
    
-   regras de compatibilidade com perfis anteriores.
    

Os atributos Open Finance aplicáveis a cada perfil são definidos nos capítulos específicos de BRCAC e BRSeal.

### 5.5. Autoridades Certificadoras

Os certificados ICP-Brasil utilizados no Open Finance Brasil devem ser emitidos por Autoridades Certificadoras admitidas pela ICP-Brasil para o perfil de certificado correspondente.

Os processos de emissão, renovação, revogação, identificação, validação cadastral e suporte operacional são de responsabilidade das Autoridades Certificadoras, sendo regulamentados por Declarações de Prática de Certificação, e supervisionadas pelo Comitê Gestor da Infraestrutura de Chaves Públicas Brasileira

As práticas, processos, disponibilização e valores praticados pelas Autoridades Certificadoras não são de responsabilidade da Associação Open Finance.

### 5.6. Cadeia intermediária e validação

Certificados apresentados em conexões TLS ou mTLS devem ser enviados com a cadeia intermediária necessária para validação pelo participante recebedor.

Participantes devem validar a cadeia de certificação, o período de validade e o estado de revogação do certificado apresentado.

Participantes não devem aceitar certificados expirados, revogados ou incompatíveis com a finalidade de uso.

### 5.7. Certificados ICP-Brasil

#### 5.7.1. Certificado Servidor

O certificado servidor deve ser utilizado para autenticar o servidor e proteger o canal TLS das APIs expostas por participantes do Open Finance Brasil.

O certificado servidor deve ser certificado digital destinado à autenticação de servidor SSL/TLS, emitido conforme o perfil ICP-Brasil aplicável para esse fim.

Quando emitido no âmbito da ICP-Brasil, o certificado servidor deve observar as regras aplicáveis à cadeia mantida para certificados SSL/TLS de uso restrito em aplicações específicas, conforme normas vigentes da ICP-Brasil.

O certificado servidor deve ser apresentado com a cadeia intermediária necessária para validação pelo participante cliente, conforme [RFC5246](https://openbanking-brasil.github.io/specs-seguranca/itens%207.4.2).

Esta especificação não redefine atributos, extensões, algoritmos, cadeia de certificação ou demais requisitos técnicos de certificado servidor, que devem seguir o perfil ICP-Brasil aplicável.

Durante o período em que certificados servidor emitidos em cadeias ou perfis anteriores permanecerem válidos e admitidos no ecossistema, esses certificados podem continuar a ser aceitos, desde que compatíveis com a finalidade de autenticação de servidor, com as normas vigentes da ICP-Brasil e com as regras de interoperabilidade desta especificação.

#### 5.7.2. Certificado de Aplicação Cliente - BRCAC

##### 5.7.2.1. Finalidade

O BRCAC é o perfil de certificado de aplicação cliente utilizado para transporte e autenticação da aplicação no ecossistema Open Finance Brasil.

O BRCAC deve ser utilizado em fluxos nos quais a aplicação cliente precise ser autenticada, incluindo:

-   mTLS;
    
-   autenticação de cliente baseada em chave privada;
    
-   vinculação de credenciais de cliente ao cadastro da aplicação;
    
-   demais mecanismos previstos no perfil de segurança do Open Finance Brasil.
    

O BRCAC não deve ser utilizado como BRSeal, certificado servidor ou certificado front-end.

##### 5.7.2.2. Pré-requisito de Diretório

Para emissão e uso de BRCAC, a instituição participante deve possuir cadastro da aplicação no Diretório.

A aplicação deve possuir Software Statement ID emitido pelo Diretório.

O Software Statement ID utilizado no certificado deve pertencer ao OrganizationId indicado no certificado.

##### 5.7.2.3. Família ICP-Brasil e requisitos criptográficos

O BRCAC deve ser implementado por certificado da Família AE que atenda ao perfil correspondente definido pela ICP-Brasil.

Além dos requisitos do perfil ICP-Brasil aplicável, o Open Finance Brasil estabelece requisitos criptográficos específicos para interoperabilidade do BRCAC.

Para BRCAC, os certificados devem utilizar:

-   algoritmo de chave: RSA com chave de 2048 bits;
    
-   função de resumo criptográfico: SHA-256.
    

Parâmetros criptográficos adicionais, requisitos de geração de chave, assinatura, armazenamento, mídia criptográfica e demais restrições técnicas devem observar o perfil ICP-Brasil aplicável e o DOC-ICP-01.01 vigente.

Durante o período de compatibilidade, certificados emitidos em perfis anteriores, incluindo certificados da Família A admitidos no ecossistema, podem continuar a ser aceitos conforme as regras do capítulo 6.

##### 5.7.2.4. Atributos Open Finance Brasil

O BRCAC deve permitir a extração, a partir do Subject DN, dos atributos necessários para identificação da organização e da aplicação cliente.

Os atributos Open Finance exigidos para BRCAC são:

-   `organizationIdentifier`: OrganizationId, associado ao CNPJ, da organização participante no Diretório
    
-   `UID`: Software Statement ID da aplicação no Diretório, que deve estar vinculado ao OrganizationId informado no certificado.
    
-   `serialNumber`: Cadastro Nacional da Pessoa Jurídica (CNPJ) da pessoa jurídica titular do certificado e associado ao atributo UID e Software Statement ID durante a validação junto ao Serviço de Diretório do Open Finance Brasil;
    

**Distinguished Name**

-   `businessCategory` (`2.5.4.15`): tipo de categoria comercial, devendo conter: "Private Organization" ou "Government Entity" ou "Business Entity" ou "Non-Commercial Entity"
    
-   `jurisdictionCountryName` (`1.3.6.1.4.1.311.60.2.1.3`): BR
    
-   `serialNumber` (`2.5.4.5`): CNPJ
    
-   `countryName` (`2.5.4.6`): BR
    
-   `organizationName` (`2.5.4.10`): Razão Social
    
-   `stateOrProvinceName` (`2.5.4.8`): Unidade da federação do endereço físico do titular
    
-   `localityName` (`2.5.4.7`): município do endereço físico do titular
    
-   `organizationIdentifier` `(2.5.4.97)`: OrganizationId
    
-   `UID (0.9.2342.19200300.100.1.1)`**:** SoftwareStatementId
    
-   `commonName` (`2.5.4.3`): FQDN ou Wildcard associado à aplicação
    

**Certificate Extensions**

-   `keyUsage`**:** critical,digitalSignature,keyEncipherment
    
-   `extendedKeyUsage`**:** clientAuth
    

**Subject Alternative Name**

-   `DNSName`**:** FQDN ou Wildcard, observados o perfil ICP-Brasil aplicável e os propósitos definidos na RFC 5280.
    

##### 5.7.2.5. Representação do Subject DN

O BRCAC deve permitir a extração dos atributos Open Finance a partir do Subject DN do certificado.

A representação textual do Subject DN, o uso de RDN conforme RFC 4514, a claim `x5dn`, exemplos de JWKS e cuidados com comparação textual são tratados no capítulo 8.

##### 5.7.2.6. Validação mínima

Um certificado deve ser aceito como BRCAC somente se:

-   pertencer à Família AE ou a perfil anterior admitido durante o período de compatibilidade;
    
-   estiver válido e não revogado;
    
-   contiver `organizationIdentifier` e `UID`;
    
-   o OrganizationId existir no Diretório;
    
-   o Software Statement ID existir no Diretório;
    
-   o Software Statement ID estiver vinculado ao OrganizationId;
    
-   a chave pública ou o certificado corresponder ao material registrado ou publicado para a aplicação, quando aplicável.
    

Participantes não deveriam depender de detalhes não normativos de formatação textual do Subject DN quando houver alternativa baseada nos atributos normalizados do certificado, na chave pública, na impressão digital do certificado ou em metadados do Diretório.

#### 5.7.3. Certificado de Assinatura - BRSeal

##### 5.7.3.1. Finalidade

O BRSeal é o perfil de certificado de assinatura utilizado para assinatura de mensagens e objetos digitais no ecossistema Open Finance Brasil.

O BRSeal deve ser utilizado quando as especificações de segurança aplicáveis exigirem assinatura digital de mensagens, objetos digitais ou payloads, incluindo mensagens assinadas por JWS.

O BRSeal deve identificar a pessoa jurídica participante responsável pela assinatura.

O BRSeal não deve ser utilizado como manifestação de vontade de pessoa jurídica.

O BRSeal não deve ser utilizado como BRCAC, certificado servidor ou certificado front-end.

##### 5.7.3.2. Pré-requisito de Diretório

Para emissão e uso de BRSeal, a instituição participante deve possuir cadastro da organização no Diretório.

A organização indicada no certificado deve corresponder à pessoa jurídica participante responsável pela assinatura.

O BRSeal não depende de cadastro de aplicação nem de Software Statement ID.

##### 5.7.3.3. Perfil vigente e evolução futura

Nesta versão, o BRSeal deve continuar utilizando o perfil de certificado atualmente admitido no ecossistema Open Finance Brasil, observadas as regras vigentes de emissão, uso e validação.

Até que a Associação Open Finance Brasil publique instrução específica estabelecendo o início da transição, novos certificados BRSeal e suas renovações devem continuar sendo emitidos na cadeia V5 atualmente adotada pelo ecossistema. A publicação desta especificação, por si só, não autoriza nem exige a emissão de BRSeal na Família SE ou na cadeia V12.

A Família SE constitui o padrão previsto para a evolução futura do BRSeal. Sua utilização como novo padrão Open Finance dependerá de publicação específica que estabeleça os requisitos técnicos, o cronograma e as regras de transição.

Até a entrada em vigor dessa fase:

-   certificados BRSeal atualmente admitidos devem continuar sendo aceitos enquanto válidos e admitidos no ecossistema;
    
-   participantes não devem exigir certificado da Família SE;
    
-   novas emissões e renovações de BRSeal devem permanecer na cadeia V5 atualmente adotada pelo ecossistema;
    
-   Autoridades Certificadoras e participantes podem realizar atividades preparatórias e testes, sem que isso altere o padrão obrigatório vigente.
    

Além dos requisitos do perfil ICP-Brasil atualmente aplicável, o Open Finance Brasil estabelece requisitos criptográficos específicos para interoperabilidade do BRSeal.

Para BRSeal, os certificados devem utilizar:

-   algoritmo de chave: RSA com chave de 2048 bits;
    
-   função de resumo criptográfico: SHA-256.
    

Parâmetros criptográficos adicionais, requisitos de geração de chave, assinatura, armazenamento, mídia criptográfica e demais restrições técnicas devem observar o perfil ICP-Brasil vigente e o DOC-ICP-01.01 aplicável.

##### 5.7.3.4. Atributos Open Finance Brasil

O BRSeal deve permitir a extração, a partir do Subject DN, dos atributos necessários para identificação da organização responsável pela assinatura.

Os atributos Open Finance exigidos para BRSeal são:

-   `UID`: OrganizationId, associado ao CNPJ, da organização participante no Diretório
    
-   `commonName`: Razão Social cadastrado no Serviço de Diretório do Open Finance Brasil e pertencente ao CNPJ e Código de Participante.
    

**Distinguished Name**

-   `UID` (`0.9.2342.19200300.100.1.1`): Código de Participante (OrganizationId) da organização associado ao CNPJ listado no Serviço de Diretório do Open Finance Brasil
    
-   `countryName` (`2.5.4.6`): BR
    
-   `organizationName` (`2.5.4.10`): ICP-Brasil
    
-   `organizationalUnitName` (`2.5.4.11`): Nome da Autoridade Certificadora
    
-   `organizationalUnitName` (`2.5.4.11`): CNPJ da Autoridade de Registro
    
-   `organizationalUnitName` (`2.5.4.11`): Tipo de identificação utilizada (presencial, videoconferência ou certificado digital)
    
-   `commonName` (`2.5.4.3`): Nome da Razão Social
    

**Certificate Extensions**

`keyUsage`_:_ critical,digitalSignature

O Open Finance Brasil não redefine o uso de `nonRepudiation` ou `contentCommitment`; esses parâmetros devem seguir o perfil ICP-Brasil aplicável.

**Subject Alternative Name**

O BRSeal emitido segundo o padrão vigente deve conter os atributos `otherName` previstos para a cadeia atual:

-   `otherName` (`2.16.76.1.3.2` — ICP-Brasil): nome do responsável pelo certificado;
    
-   `otherName` (`2.16.76.1.3.3` — ICP-Brasil): Cadastro Nacional da Pessoa Jurídica (CNPJ) da pessoa jurídica titular do certificado;
    
-   `otherName` (`2.16.76.1.3.4` — ICP-Brasil): dados do responsável pelo certificado da pessoa jurídica titular, contemplando data de nascimento, CPF, PIS/PASEP/CI e RG; e
    
-   `otherName` (`2.16.76.1.3.7` — ICP-Brasil): número do Cadastro Específico do INSS (CEI) da pessoa jurídica titular do certificado.
    

O conteúdo, a codificação e o preenchimento desses atributos devem observar o perfil ICP-Brasil aplicável à cadeia V5.

Esses `otherName` descrevem o padrão vigente do BRSeal. Eles não são automaticamente transportados para o futuro perfil baseado na Família SE, cujo formato de referência é apresentado no apêndice 7.5.

##### 5.7.3.5. Representação do Subject DN

O BRSeal deve permitir a extração do OrganizationId a partir do atributo `UID`.

A representação textual do Subject DN, o uso de RDN conforme RFC 4514 e cuidados com comparação textual são tratados no capítulo 8.

Participantes não devem interpretar `UID` em BRSeal como Software Statement ID.

##### 5.7.3.6. Validação mínima

Um certificado deve ser aceito como BRSeal somente se:

-   pertencer ao perfil atualmente admitido para BRSeal no ecossistema;
    
-   estiver válido e não revogado;
    
-   contiver `UID` com o Código de Participante da organização responsável pela assinatura;
    
-   o OrganizationId existir no Diretório;
    
-   a organização estiver habilitada para o contexto funcional da assinatura.
    

Participantes não devem exigir Software Statement ID em BRSeal.

##### 5.7.3.7. Manutenção do padrão atual e direcionamento futuro

O BRSeal permanece como perfil Open Finance Brasil para assinatura de mensagens e objetos digitais por pessoa jurídica participante.

Esta versão não altera o padrão obrigatório do BRSeal. A futura associação do BRSeal à Família SE da ICP-Brasil é apresentada como direcionamento de evolução, em alinhamento à revisão dos tipos de certificados digitais estabelecida pela Resolução CG ICP-Brasil nº 211.

Para preservar compatibilidade com o modelo já utilizado no ecossistema, o `UID` permanece como atributo Open Finance exigido para identificação da organização responsável pela assinatura no BRSeal.

No BRSeal, o `UID` representa o Código de Participante (OrganizationId) da organização responsável pela assinatura e não representa Software Statement ID.

Atributos, extensões e campos como `nonRepudiation`, `contentCommitment`, `Subject Alternative Name` e `otherName` devem seguir o perfil ICP-Brasil vigente. Esta especificação não os redefine como requisitos Open Finance para BRSeal.

A migração para a Família SE somente produzirá efeitos normativos após a publicação formal dos requisitos definitivos, do cronograma e das regras de coexistência correspondentes.

O apêndice 7.5 apresenta, exclusivamente como referência futura, uma proposta de organização dos atributos Open Finance para o BRSeal baseado na Família SE. Esse conteúdo não deve ser utilizado para emissão de certificados em produção antes de instrução específica da Associação Open Finance Brasil.

#### 5.7.4. Certificado Front-End

Os certificados para Front-End são utilizados para disponibilizar serviços, em geral páginas Web, com uso de TLS, que são acessados pelo usuário final. Dado a sua finalidade, e para garantir maior interoperabilidade, os certificados devem ser do tipo EV (Extended Validation) e devem ser ser gerados através de uma autoridade certificadora válida, seguindo as regras definidas na RFC 5280 e RFC 2818, em conformidade com os princípios e critérios WebTrust.

#### 5.7.5. Sobre certificados para troca de informações entre instituições autorizadas e parceiros

De acordo com a seção IV da Resolução Conjunta nº 1 de 4 de maio de 2020, o estabelecimento de parcerias bilaterais entre instituições autorizadas e parceiros é um arranjo previsto na regulação e que deve observar, no que couber, inclusive os mesmos padrões e certificados de segurança que são aplicáveis para a troca de informações entre as instituições participantes.

Em consonância com o §2º do Art. 10 da Medida Provisória 2.200-2 de 24 de agosto de 2001 e com o disposto no item 3.12 na Instrução Normativa BCB Nº 134, para a comunicação bilateral entre as instituições e parceiros fica autorizado o uso, em comum acordo entre as partes, de uma PKI privada desde que observados os requisitos deste perfil para os certificados segurança, o que inclui sua formatação, os algoritmos e os atributos estabelecidos.

Os valores para o preenchimento dos atributos exigidos nessa especificação, mas não aplicáveis ao parceiro, deveriam ser definidos em comum acordo entre a instituição autorizada e o parceiro, o que não isenta da instituição autorizada a responsabilidade pelo preenchimento.

## 6\. Estratégia de transição

A evolução dos certificados será conduzida em fases, com tratamento independente para BRCAC e BRSeal. Os marcos temporais de cada fase devem ser definidos no cronograma oficial de implantação do Open Finance Brasil.

Para evitar ambiguidades, o cronograma deve distinguir, quando aplicável:

-   o início da emissão do novo certificado;
    
-   o início da obrigatoriedade de aceitação do novo certificado;
    
-   o encerramento da emissão do padrão anterior; e
    
-   o encerramento da aceitação dos certificados anteriores ainda válidos.
    

Esses marcos não são necessariamente coincidentes.

### 6.1. Fase 1 — Preparação do BRCAC

Nesta fase:

-   as Autoridades Certificadoras realizam as adequações necessárias para emissão do novo BRCAC;
    
-   os participantes preparam aplicações, trust stores e processos operacionais para reconhecimento da Família AE;
    
-   os certificados BRCAC atualmente válidos continuam sendo utilizados conforme as regras aplicáveis ao período;
    
-   podem ser realizados testes de emissão e interoperabilidade com certificados da Família AE; e
    
-   o padrão vigente do BRSeal permanece inalterado.
    

### 6.2. Fase 2 — Coexistência do BRCAC

Nesta fase:

-   certificados BRCAC do padrão anterior e certificados da Família AE podem coexistir;
    
-   participantes devem aceitar ambos os padrões enquanto estiverem válidos e admitidos;
    
-   novos certificados da Família AE podem ser utilizados sem necessidade de migração simultânea de todos os participantes;
    
-   participantes não devem implementar validações que rejeitem a nova cadeia ou certificados da Família AE que atendam a esta especificação; e
    
-   devem ser mantidas as validações dos atributos Open Finance aplicáveis a cada certificado.
    

### 6.3. Fase 3 — Adoção exclusiva do novo BRCAC

Após o encerramento do período de transição:

-   novas emissões e renovações de BRCAC devem utilizar certificados da Família AE;
    
-   certificados anteriores ainda válidos podem permanecer aceitos até o marco formalmente definido, quando aplicável;
    
-   participantes devem manter seus repositórios de confiança atualizados para as cadeias correspondentes à Família AE; e
    
-   após o encerramento formal da compatibilidade, devem ser aceitos como BRCAC apenas os certificados conformes ao novo padrão.
    

### 6.4. Evolução futura do BRSeal

O BRSeal permanece, nesta versão, sujeito aos requisitos atualmente vigentes no ecossistema.

A migração para a Família SE será conduzida em fase posterior e deverá ser precedida pela publicação de:

-   perfil definitivo do novo BRSeal;
    
-   atributos Open Finance aplicáveis;
    
-   cadeias e requisitos de validação;
    
-   regras de coexistência entre o padrão atual e a Família SE;
    
-   cronograma de emissão, aceitação e descontinuidade; e
    
-   procedimentos de integração ou homologação das Autoridades Certificadoras.
    

Até essa publicação, participantes não devem exigir certificados da Família SE para usos associados ao BRSeal.

Até que a Associação Open Finance Brasil comunique formalmente o início da transição, Autoridades Certificadoras devem continuar emitindo novos certificados BRSeal e suas renovações na cadeia V5 atualmente adotada pelo ecossistema.

### 6.5. Visão consolidada das fases

Etapa

BRCAC

BRSeal

Situação inicial

Padrão anterior aceito

Padrão atual mantido

Preparação

Adequações e testes com a Família AE

Sem alteração

Coexistência do BRCAC

Padrão anterior e Família AE

Sem alteração

Após a transição do BRCAC

Família AE

Padrão atual mantido

Fase futura do BRSeal

Família AE

Coexistência a ser definida entre o padrão atual e a Família SE

Estado-alvo

Família AE

Família SE, após entrada em vigor de especificação própria

## 7\. Apêndices

Os exemplos desta seção são informativos. Em caso de conflito entre exemplo e requisito normativo, prevalece o requisito normativo.

### 7.1. Exemplo de configuração de CSR para BRCAC

O exemplo abaixo apresenta apenas os atributos Open Finance relevantes. Os demais campos e extensões devem seguir o perfil ICP-Brasil aplicável à Família AE e as instruções da Autoridade Certificadora.

wide1800true jurisdictionCountryName = BR serialNumber = countryName = BR organizationName = stateOrProvinceName = localityName = organizationIdentifier = OFBBR- UID = commonName = \[ req\_cert\_extensions \] basicConstraints = CA:FALSE subjectAltName = @alt\_name keyUsage = critical,digitalSignature,keyEncipherment extendedKeyUsage = clientAuth \[ alt\_name \] DNS.1 = DNS.2 = \]\]>

### 7.2. Exemplo do padrão vigente do BRSeal

O exemplo abaixo apresenta os atributos Open Finance relevantes para o BRSeal atualmente admitido no ecossistema. Os demais campos, extensões e procedimentos de geração do CSR devem seguir o perfil ICP-Brasil vigente e as instruções da Autoridade Certificadora.

Este é o padrão que deve continuar sendo utilizado nas emissões e renovações de BRSeal na cadeia V5 até que a Associação Open Finance Brasil publique instrução específica estabelecendo o início da transição para a Família SE.

Este exemplo não representa o futuro perfil da Família SE ou a cadeia V12.

wide1800true organizationalUnitName.2 = organizationalUnitName.3 = UID = commonName = \[ req\_cert\_extensions \] basicConstraints = CA:FALSE subjectAltName = @alt\_name keyUsage = critical,digitalSignature,nonRepudiation \[ alt\_name \] otherName.0 = 2.16.76.1.3.2;PRINTABLESTRING: otherName.1 = 2.16.76.1.3.3;PRINTABLESTRING: otherName.2 = 2.16.76.1.3.4;PRINTABLESTRING: otherName.3 = 2.16.76.1.3.7;PRINTABLESTRING:\]\]>

A geração e a codificação ASN.1 desses campos devem seguir as instruções da Autoridade Certificadora e o perfil ICP-Brasil aplicável à cadeia V5.

### 7.3. Tabela resumida de uso por tipo de certificado

**Uso**

**Certificado esperado**

**Observação**

Autenticação de aplicação cliente

BRCAC

Deve utilizar Família AE e conter OrganizationId e Software Statement ID, observadas as regras de transição

Assinatura de mensagens ou objetos digitais

BRSeal

Permanece no padrão atualmente admitido e deve conter OrganizationId; a Família SE será adotada em fase futura

TLS de APIs expostas por servidores de participantes

Certificado servidor

Deve proteger o canal e apresentar cadeia intermediária

Interfaces web acessadas por usuários finais

Certificado front-end

Deve ser compatível com o ambiente de confiança do usuário final

Troca bilateral com parceiros

Conforme arranjo aplicável

Deve manter interoperabilidade e responsabilidade da instituição participante

### 7.4. Guia curto para troca de certificado

Na troca de certificado, participantes devem:

-   conferir os atributos Open Finance antes de ativar o certificado;
    
-   registrar ou publicar a nova chave pública quando aplicável;
    
-   atualizar metadados de cliente quando exigido;
    
-   validar a nova cadeia nos ambientes aplicáveis;
    
-   atualizar repositórios de confiança, trust stores e cadeias intermediárias quando aplicável;
    
-   manter interoperabilidade com certificados anteriores durante o período de compatibilidade;
    
-   monitorar falhas de autenticação, assinatura e validação após a ativação.
    

### 7.5. Referência futura — BRSeal baseado na Família SE

#### 7.5.1. Natureza informativa

Esta seção é exclusivamente informativa e apresenta a direção prevista para a futura evolução do BRSeal para certificados da Família SE, associados à cadeia V12.

O conteúdo desta seção:

-   não altera o padrão vigente do BRSeal;
    
-   não autoriza a emissão de BRSeal na Família SE ou na cadeia V12 para uso em produção;
    
-   não cria obrigação de aceitação da Família SE pelos participantes; e
    
-   pode ser alterado antes da publicação da especificação definitiva.
    

Até que a Associação Open Finance Brasil publique instrução específica, novos certificados BRSeal e suas renovações devem continuar sendo emitidos na cadeia V5 e conforme o padrão apresentado nas seções 5.7.3 e 7.2.

#### 7.5.2. Formato de referência futura

No formato futuro em avaliação, o BRSeal deverá ser implementado por certificado da Família SE e identificar diretamente a organização participante responsável pela assinatura.

Os atributos Open Finance previstos para esse formato são:

-   `organizationIdentifier` (`2.5.4.97`): OrganizationId da organização participante, no formato `OFBBR-<OrganizationId>`;
    
-   `serialNumber` (`2.5.4.5`): CNPJ da pessoa jurídica titular do certificado;
    
-   `organizationName` (`2.5.4.10`): razão social da pessoa jurídica titular;
    
-   `countryName` (`2.5.4.6`): BR;
    
-   `stateOrProvinceName` (`2.5.4.8`): unidade da federação do endereço físico do titular;
    
-   `localityName` (`2.5.4.7`): município do endereço físico do titular; e
    
-   `commonName` (`2.5.4.3`): nome ou razão social definido pelo perfil ICP-Brasil aplicável.
    

No formato futuro, o `organizationIdentifier` deverá substituir o uso do `UID` como atributo Open Finance para identificação da organização. O futuro BRSeal não deverá conter Software Statement ID, pois representa a organização responsável pela assinatura e não uma aplicação específica.

Os `otherName` `2.16.76.1.3.2`, `2.16.76.1.3.4` e `2.16.76.1.3.7`, utilizados no padrão atual, não integram esta referência futura. O tratamento do CNPJ deverá observar o perfil definitivo da Família SE, incluindo sua representação no atributo `serialNumber` (`2.5.4.5`) do Subject DN e eventuais regras transitórias aplicáveis ao `otherName` `2.16.76.1.3.3`.

Os demais atributos, extensões, algoritmos, usos de chave, cadeia de certificação e regras de emissão deverão seguir o perfil definitivo da Família SE e a instrução de implantação que vier a ser publicada.

#### 7.5.3. Exemplo meramente ilustrativo

O exemplo abaixo não deve ser utilizado para solicitar ou emitir certificados em produção.

wide1800true localityName = organizationName = serialNumber = organizationIdentifier = OFBBR- commonName = \]\]>

## 8\. Padrão de Subject DN e RDN

### 8.1. Uso do Subject DN

O Subject DN identifica o titular do certificado conforme o perfil ICP-Brasil aplicável. No Open Finance Brasil, o Subject DN também deve permitir a extração dos atributos Open Finance exigidos para BRCAC ou BRSeal. Esta especificação não redefine a sequência completa de atributos do Subject DN definida pela ICP-Brasil.

### 8.2. Representação textual e RFC 4514

Quando o Subject DN for representado em formato textual, participantes deveriam utilizar representação compatível com a RFC 4514.

A representação textual pode variar entre bibliotecas e ferramentas. Participantes não deveriam implementar bloqueios baseados apenas em diferenças de caixa, espaçamento, nomes curtos de atributos, uso de OID textual, codificação ASN.1 ou ordem de apresentação.

Em caso de dúvida:

-   consulte o JWKS do seu aplicativo `software-id`
    
-   verifique qual é o KID do certificado que deseja o Subject DN, customize a URL e acesse: [https://keystore.directory.openbankingbrasil.org.br/<org-id>/<software-ID>/transport.jwks](https://keystore.directory.openbankingbrasil.org.br/%3corg-id%3e/%3csoftware-ID%3e/transport.jwks)
    

### 8.3. Exemplo

#### 8.3.1. JWKS com informações do certificado:

[https://keystore.directory.openbankingbrasil.org.br/d7384bd0-842f-43c5-be02-9d2b2d5efc2c/bc97b8f0-cae0-4f2f-9978-d93f0e56a833/transport.jwks](https://keystore.directory.openbankingbrasil.org.br/d7384bd0-842f-43c5-be02-9d2b2d5efc2c/bc97b8f0-cae0-4f2f-9978-d93f0e56a833/transport.jwks)

#### 8.3.2. Chave Pública de Certificado Exemplo:

[https://keystore.directory.openbankingbrasil.org.br/d7384bd0-842f-43c5-be02-9d2b2d5efc2c/bc97b8f0-cae0-4f2f-9978-d93f0e56a833/dr-yip0g21Iv233K5AcuRLGABFQIcEzQZnWnC3vhFtg.pem](https://keystore.directory.openbankingbrasil.org.br/d7384bd0-842f-43c5-be02-9d2b2d5efc2c/bc97b8f0-cae0-4f2f-9978-d93f0e56a833/dr-yip0g21Iv233K5AcuRLGABFQIcEzQZnWnC3vhFtg.pem)

#### 8.3.3. Exemplo da Claim X5DN:

wide1800true

#### 8.3.4. Exemplo Subject Distinguished Name do Certificado - Legível para Humanos:

wide1800true

#### 8.3.5. Relative Distinguished Name (RDN) - Legível para Humanos

wide1800true

#### 8.3.6. Relative Distinguished Name (RDN) usando OID - ANS.1:

wide1800true

#### 8.3.7. Subject DN em RDN - Conforme RFC4514 - Padrão do Ecossistema Open Finance Brasil:

wide1800true

### 8.4. Tabela com RDN e detalhamento dos OIDs e Codificações.

**Ordem no RDN**

**OID**

**Atributo**

**ASN.1 - Bit String**

**Codificação**

1

2.5.4.3

CN

#0C

UTF8

2

0.7.2342.19200300.100.1.1

UID

#0C

UTF8

3

2.5.4.97

organizationIdentifier

#0C

UTF8

4

2.5.4.7

L

#0C

UTF8

5

2.5.4.8

ST

#0C

UTF8

6

2.5.4.10

O

#0C

UTF8

7

2.5.4.6

C

#13

PrintableString

8

2.5.4.5

serialNumber

#13

PrintableString

9

1.3.6.1.4.1.311.60.2.1.3

jurisdictionCountryName

#13

PrintableString

10

2.5.4.15

businessCategory

#0C

UTF8

### 8.5. Restrições de nomes

Restrições de nomes, caracteres permitidos, codificação e regras de formação dos atributos do Subject DN devem seguir o perfil ICP-Brasil aplicável e as normas vigentes da ICP-Brasil.

Esta especificação não reproduz listas completas de caracteres permitidos, caracteres proibidos ou regras de formação de nomes definidas pela ICP-Brasil.

Participantes não devem rejeitar certificados válidos apenas por diferenças de representação textual do Subject DN quando os atributos puderem ser extraídos e validados conforme esta especificação.

**Caractere**

**Código NBR9611 (hexadecimal)**

**Caractere**

**Código NBR9611 (hexadecimal)**

branco

20

2B

!

21

,

2C

“

22

2D

23

.

2E

$

24

/

2F

%

25

:

3A

&

26

;

3B

‘

27

\=

3D

(

28

?

3F

)

29

@

40

\\\*

2A

\\\\

5C

### 8.6. Tabela com endpoints, tipos de certificado e mTLS

**Grupo**

**API**

**Certificado**

**mTLS**

OIDC

.well-known/openid-configuration

EV ou BRCAC conforme a fase aplicável

OIDC

jwks\\\_uri

EV ou BRCAC conforme a fase aplicável

OIDC

authorization\\\_endpoint

EV

OIDC

token\\\_endpoint

BRCAC conforme a fase aplicável

Obrigatório

OIDC

userinfo\\\_endpoint

BRCAC conforme a fase aplicável

Obrigatório

OIDC

pushed\\\_authorization\\\_request\\\_endpoint

BRCAC conforme a fase aplicável

Obrigatório

DCR

registration\\\_endpoint

BRCAC conforme a fase aplicável

Obrigatório

OIDC

revocation\\\_endpoint

BRCAC conforme a fase aplicável

Obrigatório

APIs Produtos

/\\\*

BRCAC conforme a fase aplicável

Obrigatório

Webhooks

/webhooks/\\\*

BRCAC conforme a fase aplicável

Obrigatório

### 8.7. Autoridades Certificadoras participantes

As Autoridades Certificadoras abaixo realizaram processo de integração ao Open Finance Brasil e estão habilitadas para emissão de certificados utilizados no ecossistema, observadas as cadeias, situações de validade e tipos de certificado indicados nos repositórios oficiais do ITI.

A aceitação de certificados deve considerar apenas cadeias e certificados de Autoridade Certificadora com situação válida nos repositórios oficiais aplicáveis, sem prejuízo das regras de revogação, finalidade de uso, compatibilidade e interoperabilidade desta especificação.

Autoridade Certificadora

Repositório ITI

BRCAC — Família AE

BRSeal — padrão vigente

BRSeal — evolução futura

CertiSign

[AC Certisign](https://www.gov.br/iti/pt-br/assuntos/repositorio/ac-certisign)

Cadeia aplicável à Família AE

Cadeia atualmente admitida

Família SE, após entrada em vigor da fase correspondente

Serpro

[AC SERPRO](https://www.gov.br/iti/pt-br/assuntos/repositorio/ac-serpro-de-1deg-nivel)

Cadeia aplicável à Família AE

Cadeia atualmente admitida

Família SE, após entrada em vigor da fase correspondente

Soluti

[AC Soluti](https://www.gov.br/iti/pt-br/assuntos/repositorio/ac-soluti)

Cadeia aplicável à Família AE

Cadeia atualmente admitida

Família SE, após entrada em vigor da fase correspondente

Valid

[AC Valid](https://www.gov.br/iti/pt-br/assuntos/repositorio/ac-valid)

Cadeia aplicável à Família AE

Cadeia atualmente admitida

Família SE, após entrada em vigor da fase correspondente

As versões exatas das cadeias aplicáveis devem ser mantidas em quadro operacional ou repositório oficial atualizado, separado desta tabela conceitual. Essa separação evita que a indicação de uma cadeia futura para BRSeal seja interpretada como requisito vigente antes da publicação da fase correspondente.

## 9\. Reconhecimento

Agradecemos aos grupos de trabalho, participantes, implementadores e contribuidores que estabeleceram e evoluíram os padrões de segurança do Open Finance Brasil.

## 10\. Informativo

Copyright (c) 2026 Associação Open Finance.

A Associação Open Finance concede a qualquer colaborador, desenvolvedor, implementador ou outra parte interessada uma licença de direitos autorais mundial, não exclusiva e livre de royalties para reproduzir, preparar trabalhos derivados, distribuir, executar e exibir esta especificação exclusivamente para fins de desenvolver especificações e implementar o Open Finance Brasil, desde que a atribuição seja feita ao Open Finance Brasil como fonte do material.

A tecnologia descrita nesta especificação foi disponibilizada a partir de contribuições de várias fontes. A Associação Open Finance não oferece garantias expressas ou implícitas relacionadas a esta especificação, e todo o risco quanto à implementação desta especificação é assumido pelo implementador.
