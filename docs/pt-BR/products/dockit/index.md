---
layout: dockit-landing
title: DocKit | Cliente NoSQL para desktop com agente de IA
description: "DocKit é um cliente NoSQL de código aberto para MongoDB, Elasticsearch, OpenSearch, DynamoDB e EasySearch. O Community é gratuito. O Ultimate inclui agente de IA e MCP."
ogImage: https://www.geekfun.club/og/dockit-en.png

landing:
  category: "Cliente NoSQL para desktop"
  intro: "Consulte MongoDB, Elasticsearch, OpenSearch, DynamoDB e EasySearch em um único aplicativo de código aberto para desktop. Se um registro sumir, o agente de IA do DocKit Ultimate pode procurá-lo em vários bancos."
  download: "Baixar para {os}"
  trial: "Teste grátis"
  trial7: "Testar o Ultimate grátis por 7 dias"
  free: "Grátis e de código aberto"
  alt:
    elasticsearch: "Consulta do Elasticsearch, resposta JSON e resumo por cidade no assistente do DocKit."
    mongodb: "Editor do MongoDB no DocKit com os campos aninhados de um documento expandido"
    dynamodb: "Consultas PartiQL e itens do DynamoDB na tabela de resultados do DocKit"
    opensearch: "Painel do OpenSearch no DocKit com o alias catalog-live, a integridade dos índices e a contagem de documentos"
    easysearch: "Conexões salvas no DocKit, incluindo clusters do EasySearch"
    builder: "Consulta visual no DynamoDB com chave de partição, filtros e resultados"
    cluster: "Uso de memória e disco por nó e integridade dos índices do Elasticsearch no DocKit"
    collections: "Tamanho e contagem de documentos por coleção do MongoDB no DocKit"
    history: "Requisição do Elasticsearch com o corpo em JSON no histórico de consultas do DocKit"
    files: "Painel de arquivos do DocKit com ícones distintos para .mongo, .partiql e .search e o arquivo orders.partiql selecionado"
  play: "Ver demonstração"
  zoom: "Ampliar imagem"
  close: "Fechar"
  studio: "Você decide quais conexões o agente pode usar e quais ações precisam da sua aprovação. Faça uma pergunta e abra qualquer etapa para ver a consulta e o resultado."
  explore:
    - "Analisar"
    - "Em novembro, foram pagos 14.500 pedidos em quatro regiões. Qual delas teve mais reembolsos? Em quais a taxa de reembolso passou de 3%?"
  diagnose:
    - "Investigar"
    - "O MongoDB mostra 42 unidades do TR-284 em estoque, mas o Elasticsearch mostra zero. Por que o produto não aparece na busca da loja?"
  manage:
    - "Gerenciar"
    - "Para listar os pedidos em aberto de um depósito, do mais recente ao mais antigo, o agente sugere um índice composto. Confira os campos e a ordenação antes de aprovar a criação do índice."
  bridge:
    - "MCP"
    - "Conecte o Codex ao DocKit via MCP. Com acesso somente para leitura, o Codex pode examinar o esquema do banco e consultar os dados sem alterá-los."
  sample: "As demonstrações usam dados e conversas simulados."
  models: "Use sua própria chave de API da OpenAI, Anthropic ou DeepSeek, ou rode um modelo local com Ollama ou LM Studio."
  databases: "Cinco bancos de dados no mesmo aplicativo"
  elasticsearch:
    - "Quais documentos atendem ao filtro?"
    - "Ajuste o filtro à esquerda e confira o JSON à direita. O editor sugere campos com base no mapeamento do índice. Salve a requisição em um arquivo .search para usá-la de novo."
    - "Editor do Elasticsearch"
    - "Comparar com Kibana"
  mongodb:
    - "Edite campos aninhados"
    - "Expanda um documento nos resultados para ver os campos aninhados e editar os valores ali mesmo, sem abrir outro terminal."
    - "Consultas no MongoDB"
    - "Comparar com MongoDB Compass"
  dynamodb:
    - "Busque pela chave de partição"
    - "Escreva em PartiQL ou escolha a chave de partição e os filtros na tela. Percorra as páginas de resultados e edite os itens na tabela."
    - "Consultas no DynamoDB"
    - "Comparar com Dynobase"
  opensearch:
    - "Qual índice a loja usa?"
    - "Execute GET /_alias no editor para ver para onde aponta cada alias. Neste exemplo, catalog-live aponta para catalog-v42. O painel de gerenciamento do Ultimate mostra os aliases, o número de documentos e a saúde de cada índice."
    - "Índices do OpenSearch"
    - "Comparar com OpenSearch Dashboards"
  easysearch:
    - "Uma conexão para cada cluster"
    - "Escolha EasySearch e informe o endereço e a porta. Teste a conexão com autenticação básica ou chave de API antes de abrir o editor."
    - "Conectar ao EasySearch"
  work: "Ferramentas para o dia a dia"
  editor:
    - "Autocompletar no editor"
    - "Neste exemplo, 342 pedidos levaram mais de 5 dias para chegar. Para agrupá-los por região, digite shipping_ no editor de ES|QL e escolha shipping_region entre os campos sugeridos."
  builder:
    - "Consultas visuais"
    - "Você pode filtrar uma tabela ou um índice do DynamoDB pela chave. Se a chave de partição ficar em branco, o DocKit avisa antes de executar um Scan."
  cluster:
    - "Saúde do cluster"
    - "O cluster do Elasticsearch está verde, mas coord-2 usa 94% da RAM. No Ultimate, compare o uso de heap da JVM, RAM e disco entre os nós."
  collections:
    - "Coleções"
    - "Estes 99 produtos ocupam quase o dobro do espaço de 100 pedidos no MongoDB. No Ultimate, você pode comparar a quantidade de documentos e o espaço usado por coleção."
  export:
    - "Importação e exportação em lote"
    - "O Community exporta os resultados em CSV ou JSON. Com o Ultimate, você pode mapear campos e transferir dados em segundo plano entre arquivos e o banco."
  history:
    - "Histórico"
    - "Marque uma consulta como favorita no histórico para executá-la de novo quando abrir a mesma conexão."
  files:
    - "Arquivos locais"
    - "Salve os arquivos .search, .mongo e .partiql junto com o código. Para comparar consultas, abra cada uma em uma aba."
  privacy: "Quais dados ficam no seu computador?"
  local: "O DocKit salva as requisições e o histórico de consultas no computador. Você pode editar arquivos offline e se reconectar ao banco quando quiser executar a consulta."
  cloud: "Com Ollama ou LM Studio, o modelo roda no seu computador. Se usar um modelo na nuvem, o provedor poderá receber sua pergunta, o esquema do banco e os resultados da consulta."
  permissions: "Conferir permissões de IA"
  settings: "Escolha o provedor do modelo nas configurações do DocKit."
  plans: "Community e Ultimate"
  community: "Com o DocKit Community, você se conecta aos cinco bancos sem fazer login. Escreva consultas com preenchimento automático, aplique filtros visuais e exporte os resultados em CSV ou JSON."
  cost: "US$ 9,90 por mês ou US$ 99 por ano"
  ultimate: "Uma assinatura do Ultimate cobre o DocKit e o SqlKit. No DocKit, você tem acesso ao Agentic Data Studio, à ponte MCP, ao gerenciamento de clusters e às transferências em lote."
  pricing: "Comparar planos"
  questions: "Perguntas frequentes"
  final: "Baixar DocKit"
  install: "Guia de instalação"
  faq:
    - question: "O que é o DocKit?"
      answer: "O DocKit é um cliente NoSQL de código aberto para macOS, Windows e Linux. Você pode editar consultas, examinar documentos e comparar os resultados de várias conexões."
    - question: "O DocKit é gratuito e de código aberto?"
      answer: "Sim. O DocKit Community é gratuito e usa a licença Apache 2.0. Você pode se conectar ao banco e executar consultas sem criar uma conta."
    - question: "Quais bancos de dados são compatíveis?"
      answer: "MongoDB, DynamoDB, Elasticsearch, OpenSearch e EasySearch. Para PostgreSQL ou MySQL, use o SqlKit."
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "Posso usar o DocKit sem IA?"
      answer: "Sim. A edição Community permite criar e executar consultas sem configurar um modelo nem assinar um plano."
    - question: "Posso usar um modelo de IA local no DocKit?"
      answer: "Sim. No DocKit Ultimate, selecione Ollama ou LM Studio e informe o endereço do serviço local. Você pode rodar o modelo sem uma chave de API de um provedor de nuvem."
    - question: "Preciso do Ultimate para usar MCP no DocKit?"
      answer: "Sim. Para usar a ponte MCP do DocKit com suas conexões salvas, entre com uma conta Ultimate ou ative o teste grátis de 7 dias. O pacote MCP do Data Studio Agent é de código aberto."
    - question: "O agente pode modificar meus dados?"
      answer: "Só se a conta do banco e as permissões de IA do DocKit autorizarem a gravação. Para investigar um problema, use o acesso somente para leitura. No Agentic Data Studio, o modo Ask permite revisar as alterações antes de aplicá-las."
    - question: "Preciso assinar o SqlKit separadamente?"
      answer: "Não. Entre nos dois aplicativos com a mesma conta do Ultimate."
---
