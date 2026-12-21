# Organizações consumidoras de dados e serviços (receptoras/iniciadoras)

Organizações que desejarem atuar como recebedoras de dados deverão publicar suas declarações de software para realizar o Dynamic Client Registration (DCR), ou registro dinâmico do cliente nos servidores de autorização dos provedores, e ter acessos aos dados e recursos das organizações provedoras de dados de acordo com o escopo de seu papel regulatório. 

Para a declaração de software, é necessário que a organização adicione um certificado de transporte (BRCAC) emitido por Autoridades Certificadoras reconhecidas pela cadeia ICP Brasil. O diretório irá validar que o certificado possui UID em seu subject igual ao UID da declaração do software no caso do BRCAC.  É possível executar essa consulta avaliando se o UID do subject é igual ao UID apresentado no diretório, que pode ser obtido utilizando a ferramenta openssl com o seguinte commando: openssl x509 -in brcac.pem -noout -subject .

No ambiente sandbox, é possível a geração de certificados de transporte emitidos pelo próprio Diretório para uso exclusivo neste ambiente.

Após a criação da declaração de software, a organização deverá obter um software statement assertion (SSA). Uma Software Statements Assertion (SSA) é um JWT assinado do diretório que contém todas as informações sobre um aplicativo que existe em um determinado momento no diretório. Inclui a localização de todas as chaves públicas vinculadas a esta declaração de software e todos os outros metadados de que um banco precisa para validar a legitimidade do aplicativo.

A entrada em produção de instituições consumidora de dados e serviços só deverá ocorrer após a obtenção de certificação de segurança RP e a realização das devidas integrações com ferramentas do perímetro central. Instituições que atuarem na modalidade de iniciadoras de pagamento deverão realizar o processo de _onboarding_ de ITPs.

[Clique para conferir o passo a passo para criar uma declaração de software](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941819734/12.+Criando+um+Software+Statements?atlOrigin=eyJpIjoiM2ViMTE5MjY3MDRiNDJmOTg5ODU4NDFiODljNGVmZjIiLCJwIjoiYyJ9)

[Clique para conferir o passo a passo para vinculação do papel regulatório na declaração de software](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941819817/13.+Criando+uma+nova+reivindica+o+de+autoridade+de+software?atlOrigin=eyJpIjoiM2U1ZDFlOTE1NDhkNGQ0OWE2MjAyZTk5MzVmOWU1MWEiLCJwIjoiYyJ9)

[Clique para conferir o passo a passo para registro de certificado de transporte    da declaração de software](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941819091/08.+Carregando+certificados+emitidos+por+autoridade+de+certifica+o+em+Produ+o?atlOrigin=eyJpIjoiN2UxZDc4NDA4ZTYyNDdiYTg4MTY1ZTg4MjIxMjdjNzMiLCJwIjoiYyJ9)

[Clique para conferir o passo a passo para obter o](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941819893/14.+Obtendo+um+Software+Statements+Assertion?atlOrigin=eyJpIjoiNGM3NjI2MDYzNDg1NGVjZTgwZDY2OWU1YjcxNzg1YWMiLCJwIjoiYyJ9) _software statement assertition_ (SSA)

[Clique para conferir o passo a passo para emissão de certificados no Diretório para uso exclusivo do ambiente sandbox](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941818944/07.+Criando+certificados+de+transporte+e+assinatura+em+Sandbox?atlOrigin=eyJpIjoiNmIyMjBlYTYyZDQ4NDA4Y2ExNzdkYTZhNjQzMzk4MGIiLCJwIjoiYyJ9)

[Clique para conferir as regras e obrigações das instituições participantes do Open Finance Brasil](https://openfinancebrasil.atlassian.net/wiki/spaces/OF/pages/941818371/Regras+e+obriga+es+das+institui+es+participantes+do+Open+Finance+Brasil?atlOrigin=eyJpIjoiZWY5OTI4YzAwNWQzNGZjYmFhOWYyMTJiYWE4YTVkNGQiLCJwIjoiYyJ9)

* * *
