---
title: "Cliente SQL de código aberto com interface gráfica | SqlKit"
description: "O SqlKit da GEEKFUN é um cliente SQL de código aberto para macOS, Windows e Linux. Consulte PostgreSQL, MySQL e SQL Server e escreva SQL com seu próprio modelo de IA."
layout: product
showBody: sqlkit
titleTemplate: false
ogImage: https://www.geekfun.club/og/sqlkit-en-agentic.png
ogImageAlt: "Editor SQL e assistente do SqlKit"
head:
  - - script
    - type: application/ld+json
    - |
      {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "SqlKit", "author": {"@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club"}, "description": "O SqlKit da GEEKFUN é um cliente SQL de código aberto para macOS, Windows e Linux. Consulte PostgreSQL, MySQL e SQL Server e escreva SQL com seu próprio modelo de IA.", "url": "https://www.geekfun.club/pt-BR/products/sqlkit/", "applicationCategory": "DeveloperApplication", "operatingSystem": "macOS, Windows, Linux", "downloadUrl": "https://www.geekfun.club/pt-BR/download#sqlkit", "screenshot": "https://www.geekfun.club/sqlkit-client-ui.webp", "sameAs": "https://github.com/geek-fun/sqlkit", "offers": {"@type": "Offer", "name": "Community", "price": "0", "priceCurrency": "USD"}}
hero:
  name: SqlKit
  headline: "Cliente SQL de código aberto com interface gráfica"
  tagline: "Um aplicativo de desktop para todos os seus bancos de dados SQL. Com o SqlKit da GEEKFUN, consulte PostgreSQL, MySQL e SQL Server no macOS, Windows e Linux."
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit-client-ui.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "MySQL, PostgreSQL, ClickHouse e SQL Server abertos em abas separadas. Na aba do PostgreSQL, o assistente de IA ajuda a escrever uma consulta sobre atrasos nas entregas."
  actions:
    - { installer: sqlkit }
    - { text: "Ativar Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "Sistemas operacionais compatíveis"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "Experimente o SqlKit com seu banco de dados"
  body: "Baixe o SqlKit Community grátis. O teste gratuito do Ultimate inclui sete dias de acesso ao Agentic Data Studio."
  actions:
    - { installer: sqlkit }
    - { text: "Ativar Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  anchors:
    work: "executar-consultas-e-exportar-resultados"
    databases: "conecte-o-banco-que-voce-usa"
    faq: "perguntas-frequentes"
  zoom: "Ampliar captura"
  close: "Fechar"
  prompt: "“Qual depósito teve mais entregas atrasadas em novembro?”"
  example: "O Data Studio consultou o banco de envios em modo somente leitura. Das 225 entregas que saíram de Oakland e chegaram atrasadas, a Northline fez 154 (68,4%)."
  studioLearn: "SQL com IA (em inglês)"
  sample: "As capturas de tela mostram dados de exemplo e conversas simuladas."
  featuresGuide: "Guia de recursos do SqlKit"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "Escolha o modelo e os bancos de dados que quer consultar. Depois de perguntar quantas entregas atrasaram, peça os números por depósito ou por transportadora na mesma conversa."
      alt: "Entregas atrasadas por transportadora em Oakland."
      link: "Configurar seu modelo"
      features:
        sources: "Várias conexões"
        models: "Modelos locais ou na nuvem"
        approval: "Aprovação por sessão"
        context: "Contexto por conexão"
    connections:
      title: "Gerenciador de conexões"
      summary: "Consulte os pedidos no MySQL e confira os envios em outra aba, no PostgreSQL. Quando você volta à primeira aba, a consulta e os resultados continuam lá."
      alt: "O SqlKit mostra 12 conexões salvas, três perfis SSH e quatro sessões ativas no MySQL, PostgreSQL, ClickHouse e SQL Server."
      link: "Adicionar conexão"
      features:
        search: "Buscar por nome, host ou banco"
        views: "Grade e lista"
        test: "Testar a conexão"
        sessions: "Sessões ativas"
    editor:
      title: "Editor SQL com preenchimento automático"
      summary: "Enquanto você digita, o SqlKit sugere nomes de tabelas e colunas do banco atual. Você pode consultar o esquema em outra aba."
      alt: "Consulta e resultados ordenados pela taxa de atraso."
      link: "Usar o editor SQL"
      features:
        complete: "Nomes de tabelas e colunas"
        syntax: "Realce de sintaxe"
        tabs: "Abas por conexão"
        format: "Formatação SQL"
        run: "Executar a seleção"
        saved: "Favoritos e histórico"
    plan:
      title: "Planos de execução visuais"
      summary: "Pressione F6 para ver o plano de execução do PostgreSQL. O SqlKit indica a etapa com o maior custo estimado. Nesta consulta, é a ordenação final."
      alt: "Árvore do plano de execução do PostgreSQL."
      link: "Consultar os planos"
      features:
        tree: "Árvore de operadores"
        cost: "Etapa de maior custo"
        summary: "Resumo do plano"
        raw: "Saída original"
    grid:
      title: "Consulta e edição de tabelas"
      summary: "Filtre a tabela de envios para conferir as 154 entregas da Northline que saíram de Oakland e chegaram atrasadas. No Ultimate, o assistente de IA pode escrever a cláusula WHERE para você."
      alt: "Tabela com datas de envio e entrega ao lado do filtro SQL sugerido pelo assistente de IA."
      link: "Filtrar linhas"
      features:
        search: "Busca na tabela"
        filter: "Filtros por coluna ou SQL"
        sort: "Ordenar por várias colunas"
        edit: "Editar e duplicar linhas"
        json: "Visualizador JSON"
        export: "Exportar resultados"
    diagram:
      title: "Diagramas ER interativos"
      summary: "Antes de escrever o JOIN, confira quais chaves estrangeiras ligam a tabela de envios às de pedidos, depósitos e transportadoras."
      alt: "Relações entre as oito tabelas."
      link: "Explorar o esquema"
      features:
        relations: "Chaves estrangeiras"
        related: "Tabelas relacionadas"
        arrange: "Arrastar para reorganizar"
        open: "Abrir com clique duplo"
    ssh:
      title: "Túneis SSH"
      summary: "Se vários bancos usam o mesmo servidor de salto, você pode salvar um único perfil SSH e selecioná-lo em cada conexão."
      alt: "Perfil do bastião com autenticação via SSH Agent."
      link: "Configurar SSH"
      features:
        hops: "Vários saltos"
        auth: "Chave, agente ou senha"
        alias: "Aliases de host SSH"
        proxy: "Proxy HTTP CONNECT"
    mcp:
      title: "MCP para agentes de código"
      summary: "O Codex, o Claude Code e o Cursor podem consultar o esquema pela ponte MCP do SqlKit sem receber a senha do banco."
      alt: "Configuração do Codex com acesso de leitura."
      link: "Configurar MCP"
      features:
        inspect: "Inspeção do esquema"
        read: "Consultas somente de leitura"
        policy: "Permissões por conexão"
        clients: "Clientes conectados"
  extras:
    title: "Outras ferramentas SQL"
    jdbc:
      title: "Drivers JDBC"
      body: "Se a conexão exigir JDBC, o SqlKit pode baixar o ambiente Java e o driver necessário."
    tls:
      title: "Certificados TLS"
      body: "Verifique o servidor com sua própria CA e use um certificado de cliente."
    ddl:
      title: "Visualizador de DDL"
      body: "Copie a instrução CREATE de uma tabela ou visão."
    create:
      title: "Criação visual de tabelas"
      body: "Defina as colunas, as chaves e os valores padrão. Você pode conferir o SQL antes de criar a tabela."
    keyboard:
      title: "Atalhos de teclado"
      body: "Com ⌘ + Enter ou Ctrl + Enter, o SqlKit executa a instrução em que está o cursor."
    themes:
      title: "Temas claro e escuro"
      body: "Siga o tema do sistema ou escolha um para o SqlKit."
    local:
      title: "Arquivos locais"
      body: "Você pode abrir um banco SQLite e salvar scripts SQL no computador."
    transfer:
      title: "Importação e exportação em lote"
      body: "Ao importar arquivos CSV, JSONL, SQL ou Excel, você pode mapear as colunas e simular a importação."
    assistant:
      title: "Assistente de IA"
      body: "Na barra lateral do editor, o assistente pode escrever SQL com base no seu esquema ou ajudar a resolver um erro."
  databases:
    title: "Bancos de dados compatíveis"
    guide: "Bancos de dados e drivers (inglês)"
  install: "Instalar o SqlKit"
  query: "Executar uma consulta"
  compare:
    title: "Uma alternativa mais leve ao DBeaver"
    body: "No nosso Mac com chip M5, o SqlKit levou 0,35 s para abrir a primeira janela e o DBeaver Community levou 2,76 s. Se você usa drivers JDBC personalizados ou tarefas de transferência salvas, teste esses recursos no SqlKit antes de migrar."
    download: "Tamanho do DMG"
    window: "Primeira janela"
    memory: "Memória em repouso"
    note: "Os tempos são as medianas de cinco inicializações por aplicativo, sem conexão com o banco de dados. Comparamos o DMG universal do SqlKit com o do DBeaver para Apple silicon."
    guide: "Comparação e método de teste (inglês)"
  questions: "Perguntas frequentes"
  docs: "Documentação do SqlKit"
  faq:
    - question: "O que posso fazer de graça no SqlKit Community?"
      answer: "O SqlKit Community é um cliente SQL de código aberto com licença Apache 2.0. Você pode salvar quantas conexões quiser, editar SQL, consultar planos de execução e exportar resultados em CSV ou JSON."
    - question: "O que muda no Ultimate?"
      answer: "Uma assinatura vale para o SqlKit e o DocKit. No SqlKit, o Ultimate inclui o assistente de IA, o Agentic Data Studio, MCP, túneis SSH, diagramas ER e transferências de dados em lote. Você pode testar o Ultimate grátis por sete dias."
      link: ["Comparar planos","/pricing"]
    - question: "Preciso de Java para usar MySQL e SQL Server no Linux?"
      answer: "Não. O SqlKit já inclui os drivers de MySQL, SQL Server e PostgreSQL para Linux, macOS e Windows. Para outros bancos que usam JDBC, o SqlKit pode baixar o ambiente Java e o driver quando necessário."
      link: ["Conectar um banco","connect-to-database"]
    - question: "Posso usar Ollama ou LM Studio offline?"
      answer: "Sim. Antes de ficar offline, baixe o modelo e os drivers necessários. Inicie o servidor local, selecione o modelo no SqlKit Ultimate e abra um banco local como o SQLite. Bancos remotos ainda precisam de uma conexão de rede."
      link: ["Configurar um modelo local","agentic-datastudio"]
    - question: "Como dar acesso somente de leitura ao Codex ou Claude Code?"
      answer: "No SqlKit Ultimate, defina a permissão padrão da IA como “Sem acesso” e selecione “Somente leitura” na conexão que quiser compartilhar. Registre a ponte MCP no agente para que ele use a conexão salva sem precisar copiar a senha."
      link: ["Configurar MCP","mcp-bridge"]
    - question: "O que o provedor de IA pode ver?"
      answer: "O provedor pode receber suas perguntas, detalhes do esquema e resultados de consultas. As credenciais do banco ficam no seu computador. Você escolhe as conexões que o agente pode usar e o que ele pode fazer em cada uma."
      link: ["Revisar as permissões de IA","ai-permissions"]
    - question: "Como gerenciar MongoDB e DynamoDB?"
      answer: "O DocKit é nosso cliente para bancos NoSQL. A edição gratuita Community permite gerenciar MongoDB, DynamoDB, Elasticsearch, OpenSearch e EasySearch."
      link: ["Conhecer o DocKit","/products/dockit/"]
---
