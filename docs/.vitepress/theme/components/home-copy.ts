import { getNavigationCopy } from '../../site-navigation'

export type HomeSuiteCard = {
  id: 'sqlkit' | 'dockit' | 'agent'
  badge: string
  summary: string
  highlights: string[]
  cta: string
}

export type HomeFaqItem = {
  question: string
  answer: string
}

type HomeCopy = {
  name?: string
  badge: string
  announcement: string
  learnMore: string
  subtitle: string
  tagline: string
  values: string
  team: string
  suite: {
    label: string
    intro: string
    cards: HomeSuiteCard[]
    summaryLine: string
    pricingLink: string
    downloadLink: string
  }
  faq: {
    label: string
    items: HomeFaqItem[]
  }
  products: Record<'dockit' | 'sqlkit' | 'agent' | 'insight' | 'adapter' | 'jest', string>
  features: Record<'impact' | 'transparent' | 'lasting', { title: string; details: string }>
}

const copy: Record<string, HomeCopy> = {
  en: {
    badge: 'New',
    announcement: 'Data Studio Agent. Your DBA. Talk to your databases in plain language.',
    learnMore: 'Learn more',
    subtitle: 'Open-Source Studio',
    tagline: 'Crafted for developers who ship. Sustained for the long term.',
    values: 'Values',
    team: 'Team Members',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        'Three open-source (Apache 2.0), local-first tools built with Rust and Tauri for macOS, Windows, and Linux — covering SQL, NoSQL, and AI coding agents under one privacy-first workflow.',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68 Databases',
          summary:
            'Native desktop SQL client for PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake, BigQuery, and 60+ more engines with Monaco editing, SSH tunnels, and ER diagrams.',
          highlights: [
            'Built-in Rust drivers plus JDBC & HTTP bridges',
            'Agentic Data Studio for NL2SQL & visual EXPLAIN plans',
            'BYO LLM including offline Ollama and LM Studio',
          ],
          cta: 'Explore SqlKit',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5 Engines',
          summary:
            'Native desktop NoSQL GUI for MongoDB, Elasticsearch, OpenSearch, DynamoDB, and EasySearch — replacing heavy browser consoles with Monaco JSON5/PartiQL editing and local file persistence.',
          highlights: [
            'Cluster health, index mappings, and DynamoDB table lifecycle',
            'Visual query builder, bulk JSON/CSV/JSONL import & export',
            'Offline-ready with zero telemetry and OS keychain storage',
          ],
          cta: 'Explore DocKit',
        },
        {
          id: 'agent',
          badge: 'MCP · AI Coding Agents',
          summary:
            'Open-source Model Context Protocol server (npx -y @geek-fun/data-studio-mcp) connecting Claude Code, Cursor, Codex, Windsurf, and OpenCode directly to your local SqlKit and DocKit bridges.',
          highlights: [
            'Binds exclusively to 127.0.0.1; credentials stay in-app',
            'Read-only by default with per-connection permission tiers',
            'Explicit user confirmation gates for destructive SQL/NoSQL ops',
          ],
          cta: 'Explore Data Studio Agent',
        },
      ],
      summaryLine:
        'Community edition is free forever with unlimited connections. One Ultimate subscription (USD 9.90/month or USD 99.00/year, 7-day free trial) unlocks AI Assistant, MCP Bridge, ER diagrams, cluster management, and bulk transfer across all three tools.',
      pricingLink: 'View Community & Ultimate pricing',
      downloadLink: 'Download for macOS, Windows & Linux',
    },
    faq: {
      label: 'Frequently Asked Questions',
      items: [
        {
          question: 'What tools are included in GEEKFUN Data Studio?',
          answer:
            'GEEKFUN Data Studio bundles SqlKit (desktop SQL client for 68 relational and analytical databases), DocKit (desktop NoSQL client for MongoDB, Elasticsearch, OpenSearch, DynamoDB, and EasySearch), and Data Studio Agent (an open-source MCP server for AI coding agents). All desktop apps run natively on macOS, Windows, and Linux.',
        },
        {
          question: 'Can I use AI query generation offline with Ollama or LM Studio?',
          answer:
            'Yes. Agentic Data Studio in both SqlKit and DocKit uses a bring-your-own-model setup supporting OpenAI, Anthropic, DeepSeek, and local endpoints such as Ollama and LM Studio for fully offline query drafting, schema inspection, and optimization with no per-token markup.',
        },
        {
          question: 'How do the free Community edition and Ultimate subscription differ?',
          answer:
            'The Apache 2.0 Community edition is free forever with unlimited database connections, schema browsing, Monaco query editing, and CSV/JSON export. GEEKFUN Data Studio Ultimate (USD 9.90/month or USD 99.00/year, with a 7-day free trial) unlocks the AI agent, MCP Bridge, ER diagrams, cluster management, and bulk data transfer across DocKit, SqlKit, and Data Studio Agent.',
        },
        {
          question: 'How does Data Studio Agent keep database credentials safe?',
          answer:
            'Data Studio Agent communicates over localhost (127.0.0.1) with running DocKit and SqlKit apps. Credentials stay encrypted in your OS keychain and are never sent to the LLM — the model only sees opaque connection IDs, runs read-only by default, and requires explicit confirmation for destructive statements.',
        },
        {
          question: 'Does GEEKFUN collect telemetry or require cloud accounts?',
          answer:
            'No. DocKit and SqlKit are local-first desktop apps with zero telemetry and no mandatory cloud sync or login. Connections, queries, and history stay on your local machine.',
        },
      ],
    },
    products: {
      dockit: 'Open-source desktop GUI client for MongoDB, Elasticsearch, OpenSearch, DynamoDB, and EasySearch, with Agentic Data Studio for natural-language queries. Query, manage, and migrate NoSQL data from one native app.',
      sqlkit: 'Open-source desktop SQL client for 68 databases including PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, and ClickHouse. Use Agentic Data Studio to draft queries in plain language.',
      agent: 'Open-source MCP server that lets AI coding agents (Claude Code, Cursor, and more) query your databases in plain language via DocKit and SqlKit. Local-first and read-safe by default.',
      insight: 'Open-source, vendor-neutral serverless infrastructure platform for Alibaba Cloud, Tencent Cloud, and Volcengine.',
      adapter: 'Serverless adapter for Express and Koa across Alibaba Cloud Function Compute, Tencent SCF, and Volcengine veFaaS with automatic provider detection.',
      jest: 'Jest tool for search integration testing that starts local Elasticsearch, OpenSearch, and ZincSearch environments.',
    },
    features: {
      impact: { title: 'Built for daily work', details: 'We build tools for problems developers and teams run into at work.' },
      transparent: { title: 'Developed in public', details: 'Our projects are open source. Anyone can follow the roadmap, inspect the code, and contribute.' },
      lasting: { title: 'Built to last', details: 'We focus on performance, reliability, and long-term maintenance over short-lived trends.' },
    },
  },
  zh: {
    name: '极客范',
    badge: '新品',
    announcement: 'Data Studio Agent。你的 DBA。用自然语言和你的数据库对话。',
    learnMore: '了解更多',
    subtitle: '开源俱乐部',
    tagline: '为每天写代码的开发者，做长期维护的实用软件。',
    values: '价值观',
    team: '团队成员',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        '三款基于 Apache 2.0 开源协议、本地优先的 Rust/Tauri 桌面数据库工具，覆盖 macOS、Windows 与 Linux——统一管理 SQL、NoSQL 以及 AI 编程智能体数据库访问。',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68 种数据库',
          summary:
            '原生桌面 SQL 客户端，支持 PostgreSQL、MySQL、SQL Server、Oracle、SQLite、DuckDB、ClickHouse、Snowflake、BigQuery 等 68 种关系型与分析型数据库，内置 Monaco 编辑器、SSH 隧道与 ER 图。',
          highlights: [
            '原生 Rust 驱动 + JDBC 与 HTTP 桥接架构',
            '内置 Agentic Data Studio，支持自然语言生成 SQL 与执行计划可视化',
            '自带模型密钥，支持 Ollama 与 LM Studio 离线本地推理',
          ],
          cta: '了解 SqlKit',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5 大引擎',
          summary:
            '原生桌面 NoSQL 客户端，支持 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch——用轻快的本地 Monaco JSON5/PartiQL 编辑器替代沉重的浏览器控制台。',
          highlights: [
            '集群健康与分片监控、索引映射管理与 DynamoDB 表生命周期管理',
            '可视化查询构建器与大批量 JSON/CSV/JSONL 导入导出',
            '零遥测、本地持久化与系统钥匙串凭据加密',
          ],
          cta: '了解 DocKit',
        },
        {
          id: 'agent',
          badge: 'MCP · AI 编程智能体',
          summary:
            '开源 Model Context Protocol 服务器（npx -y @geek-fun/data-studio-mcp），让 Claude Code、Cursor、Codex、Windsurf 和 OpenCode 通过本地 SqlKit 与 DocKit 安全访问数据库。',
          highlights: [
            '仅监听 127.0.0.1 本地回环，凭据永不离开桌面应用',
            '默认只读权限，支持按连接配置三级权限策略',
            '对 DELETE、DROP 等破坏性操作强制触发显式确认',
          ],
          cta: '了解 Data Studio Agent',
        },
      ],
      summaryLine:
        '社区版永久免费且不限连接数；一个旗舰版订阅（USD 9.90/月 或 USD 99.00/年，含 7 天免费试用）即可同时解锁三款工具的 AI 助手、MCP 桥接、ER 图、集群管理与批量传输能力。',
      pricingLink: '查看社区版与旗舰版定价',
      downloadLink: '下载 macOS、Windows 与 Linux 安装包',
    },
    faq: {
      label: '常见问题',
      items: [
        {
          question: 'GEEKFUN Data Studio 包含哪些工具？',
          answer:
            'GEEKFUN Data Studio 包含 SqlKit（支持 68 种关系型与分析型数据库的桌面 SQL 客户端）、DocKit（支持 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch 的 NoSQL 桌面客户端）以及 Data Studio Agent（面向 AI 编程智能体的开源 MCP 服务器），桌面端全面支持 macOS、Windows 和 Linux。',
        },
        {
          question: '是否支持使用 Ollama 或 LM Studio 进行离线 AI 查询？',
          answer:
            '支持。SqlKit 和 DocKit 中的 Agentic Data Studio 均采用自带模型模式，支持 OpenAI、Anthropic、DeepSeek，也支持 Ollama 与 LM Studio 等本地端点，无需额外 Token 加价即可离线生成和优化查询。',
        },
        {
          question: '免费社区版与旗舰版订阅有什么区别？',
          answer:
            'Apache 2.0 社区版永久免费，提供无限数据库连接、结构浏览、Monaco 查询编辑器与 CSV/JSON 导出。旗舰版订阅（USD 9.90/月 或 USD 99.00/年，支持 7 天免费试用）解锁 DocKit、SqlKit 和 Data Studio Agent 的 AI 智能体、MCP 桥接、ER 图、集群管理与批量数据传输。',
        },
        {
          question: 'Data Studio Agent 如何保障数据库凭据安全？',
          answer:
            'Data Studio Agent 仅通过 127.0.0.1 与本机运行的 DocKit 和 SqlKit 通信。数据库密码和密钥加密保存在操作系统钥匙串中，绝不发送给大语言模型；AI 只能看到不透明的连接 ID，默认只读运行，且破坏性语句必须经用户确认。',
        },
        {
          question: '极客范桌面客户端会收集遥测数据或强制登录云账号吗？',
          answer:
            '不会。DocKit 和 SqlKit 均坚持本地优先设计，零遥测收集，不强制登录云端。所有连接配置、查询文件与历史记录均保存在你的本地设备上。',
        },
      ],
    },
    products: {
      dockit: '开源 NoSQL 桌面客户端，支持 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch，内置 Agentic Data Studio，可在本地查询、管理和迁移数据。',
      sqlkit: '开源 SQL 桌面客户端，支持 PostgreSQL、MySQL、SQL Server、Oracle、SQLite、DuckDB、ClickHouse 等 68 种数据库。可以用自然语言描述需求，交给 Agentic Data Studio 起草 SQL。',
      agent: '开源的 MCP 服务器，让 Claude Code、Cursor 等 AI 编程工具通过 DocKit 和 SqlKit 直接查询数据库。本地运行，默认只读。',
      insight: '开源、无厂商锁定的 Serverless 基础设施与部署框架，支持阿里云、腾讯云和火山引擎。',
      adapter: '面向 Serverless 场景的 Web 框架适配器，支持 Express 和 Koa 运行在阿里云函数计算、腾讯云 SCF 与火山引擎 veFaaS 上。',
      jest: '面向搜索集成测试的 Jest 工具，可在本地快速启动 Elasticsearch、OpenSearch 和 ZincSearch 环境。',
    },
    features: {
      impact: { title: '解决实际问题', details: '我们做开发者和团队在日常工作中真正用得上的工具。' },
      transparent: { title: '公开开发', details: '项目全部开源，代码、进度和讨论公开可见，欢迎随时参与贡献。' },
      lasting: { title: '长期维护', details: '比起追逐短期热点，我们更看重性能、稳定性以及长期可维护性。' },
    },
  },
  'pt-BR': {
    badge: 'Novo',
    announcement: 'Use o Data Studio Agent para consultar seus bancos de dados em linguagem natural.',
    learnMore: 'Saiba mais',
    subtitle: 'Estúdio de código aberto',
    tagline: 'Ferramentas para o dia a dia de quem desenvolve software, feitas para durar.',
    values: 'Valores',
    team: 'Equipe',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        'Três ferramentas de código aberto (Apache 2.0) e locais construídas com Rust e Tauri para macOS, Windows e Linux — reunindo SQL, NoSQL e agentes de programação com IA em um fluxo focado em privacidade.',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68 Bancos',
          summary:
            'Cliente SQL nativo para PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake, BigQuery e outros 60+ bancos, com editor Monaco, túneis SSH e diagramas ER.',
          highlights: [
            'Drivers nativos em Rust mais pontes JDBC e HTTP',
            'Agentic Data Studio para NL2SQL e planos EXPLAIN visuais',
            'Use seu próprio LLM, incluindo Ollama e LM Studio offline',
          ],
          cta: 'Explorar SqlKit',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5 Motores',
          summary:
            'Interface NoSQL nativa para MongoDB, Elasticsearch, OpenSearch, DynamoDB e EasySearch — substituindo consoles web pesados por edição Monaco JSON5/PartiQL e arquivos locais.',
          highlights: [
            'Monitoramento de clusters, mapeamentos e ciclo de vida no DynamoDB',
            'Construtor visual e importação/exportação em JSON, CSV e JSONL',
            'Funciona offline, sem telemetria e com credenciais no chaveiro do sistema',
          ],
          cta: 'Explorar DocKit',
        },
        {
          id: 'agent',
          badge: 'MCP · Agentes de IA',
          summary:
            'Servidor Model Context Protocol de código aberto (npx -y @geek-fun/data-studio-mcp) que conecta Claude Code, Cursor, Codex, Windsurf e OpenCode às suas pontes locais do SqlKit e DocKit.',
          highlights: [
            'Escuta apenas em 127.0.0.1; credenciais permanecem no aplicativo',
            'Somente leitura por padrão com níveis de permissão por conexão',
            'Confirmação explícita antes de operações destrutivas',
          ],
          cta: 'Explorar Data Studio Agent',
        },
      ],
      summaryLine:
        'A edição Community é gratuita para sempre com conexões ilimitadas. Uma assinatura Ultimate (USD 9,90/mês ou USD 99,00/ano, teste grátis de 7 dias) libera IA, ponte MCP, diagramas ER, gestão de clusters e transferência em lote nas três ferramentas.',
      pricingLink: 'Ver planos Community e Ultimate',
      downloadLink: 'Baixar para macOS, Windows e Linux',
    },
    faq: {
      label: 'Perguntas Frequentes',
      items: [
        {
          question: 'Quais ferramentas fazem parte do GEEKFUN Data Studio?',
          answer:
            'O GEEKFUN Data Studio reúne o SqlKit (cliente SQL para 68 bancos relacionais e analíticos), o DocKit (cliente NoSQL para MongoDB, Elasticsearch, OpenSearch, DynamoDB e EasySearch) e o Data Studio Agent (servidor MCP de código aberto para agentes de programação). Todos os aplicativos desktop rodam nativamente em macOS, Windows e Linux.',
        },
        {
          question: 'Posso gerar consultas com IA offline usando Ollama ou LM Studio?',
          answer:
            'Sim. O Agentic Data Studio no SqlKit e no DocKit permite trazer seu próprio modelo — OpenAI, Anthropic, DeepSeek ou servidores locais como Ollama e LM Studio — sem cobrança extra por token.',
        },
        {
          question: 'Qual é a diferença entre Community gratuito e a assinatura Ultimate?',
          answer:
            'A edição Community (Apache 2.0) é gratuita para sempre com conexões ilimitadas, navegação de esquemas, editor Monaco e exportação CSV/JSON. O Ultimate (USD 9,90/mês ou USD 99,00/ano, teste grátis de 7 dias) desbloqueia agente de IA, ponte MCP, diagramas ER, gestão de clusters e transferência em lote nas três ferramentas.',
        },
        {
          question: 'Como o Data Studio Agent protege minhas credenciais de banco de dados?',
          answer:
            'O servidor conversa apenas via localhost (127.0.0.1) com o DocKit e o SqlKit. As credenciais ficam criptografadas no chaveiro do sistema e nunca chegam ao LLM — o agente usa apenas IDs opacos, inicia em modo somente leitura e exige confirmação para comandos destrutivos.',
        },
        {
          question: 'O GEEKFUN coleta telemetria ou exige conta na nuvem?',
          answer:
            'Não. DocKit e SqlKit são aplicativos locais sem telemetria e sem necessidade de login ou sincronização em nuvem. Conexões, consultas e histórico ficam na sua máquina.',
        },
      ],
    },
    products: {
      dockit: 'Cliente NoSQL de código aberto para MongoDB, Elasticsearch, OpenSearch, DynamoDB e EasySearch. Consulte, gerencie e migre dados. Use o Agentic Data Studio para fazer consultas em linguagem natural.',
      sqlkit: 'Cliente SQL de código aberto para 68 bancos de dados, incluindo PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB e ClickHouse. Escreva consultas em linguagem natural com o Agentic Data Studio.',
      agent: 'Servidor MCP de código aberto que permite ao Claude Code, Cursor e outros agentes consultar seus bancos pelo DocKit e pelo SqlKit. Funciona localmente e usa acesso de leitura por padrão.',
      insight: 'Plataforma serverless de código aberto para publicar aplicações na Alibaba Cloud, Tencent Cloud e Volcengine sem depender de um único provedor.',
      adapter: 'Adaptador serverless para Express e Koa com detecção automática do provedor. Funciona com Alibaba Cloud Function Compute, Tencent SCF e Volcengine veFaaS.',
      jest: 'Ferramenta do Jest para testes de integração de busca. Inicia ambientes locais de Elasticsearch, OpenSearch e ZincSearch.',
    },
    features: {
      impact: { title: 'Utilidade na prática', details: 'Criamos ferramentas para resolver problemas que desenvolvedores e equipes encontram no trabalho.' },
      transparent: { title: 'Desenvolvimento aberto', details: 'Desenvolvemos em público para que outras pessoas possam acompanhar o trabalho e contribuir.' },
      lasting: { title: 'Feito para durar', details: 'Priorizamos desempenho, estabilidade e manutenção a longo prazo.' },
    },
  },
  ja: {
    badge: '新着',
    announcement: 'Data Studio Agent でデータベースを自然言語で検索できます。',
    learnMore: '詳しく見る',
    subtitle: 'オープンソーススタジオ',
    tagline: '開発者の日々の仕事を支える、長く使えるソフトウェアを作っています。',
    values: '大切にしていること',
    team: 'チーム',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        'Rust と Tauri で構築された Apache 2.0 オープンソースのローカル優先ツール群（macOS、Windows、Linux 対応）。SQL、NoSQL、AI コーディングエージェント連携を一貫したプライバシー設計で提供します。',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68 データベース',
          summary:
            'PostgreSQL、MySQL、SQL Server、Oracle、SQLite、DuckDB、ClickHouse、Snowflake、BigQuery など 68 種類の SQL データベースに対応するネイティブ GUI。Monaco エディター、SSH トンネル、ER 図を備えています。',
          highlights: [
            'ネイティブ Rust ドライバーと JDBC / HTTP ブリッジ',
            'Agentic Data Studio による自然言語 SQL 生成と実行計画の可視化',
            'Ollama や LM Studio を含む BYO LLM でオフライン利用に対応',
          ],
          cta: 'SqlKit を見る',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5 エンジン',
          summary:
            'MongoDB、Elasticsearch、OpenSearch、DynamoDB、EasySearch 向けのネイティブ NoSQL デスクトップ GUI。重いブラウザーコンソールを Monaco JSON5 / PartiQL エディターとローカル保存で置き換えます。',
          highlights: [
            'クラスター監視、マッピング管理、DynamoDB テーブルのライフサイクル管理',
            'ビジュアルクエリビルダーと JSON / CSV / JSONL 一括入出力',
            'テレメトリなし・OS キーチェーン保存のオフライン対応設計',
          ],
          cta: 'DocKit を見る',
        },
        {
          id: 'agent',
          badge: 'MCP · AI コーディングエージェント',
          summary:
            'Claude Code、Cursor、Codex、Windsurf、OpenCode からローカルの SqlKit / DocKit 経由で安全にデータベースへアクセスできるオープンソース MCP サーバー（npx -y @geek-fun/data-studio-mcp）。',
          highlights: [
            '127.0.0.1 のみで待ち受け、認証情報はアプリ外へ送信しません',
            '標準で読み取り専用、接続ごとの 3 段階権限制御に対応',
            'DELETE や DROP などの破壊的操作では明示的な確認を要求',
          ],
          cta: 'Data Studio Agent を見る',
        },
      ],
      summaryLine:
        'Community 版は接続数無制限で永久無料です。Ultimate（月額 USD 9.90 または年額 USD 99.00、7 日間無料トライアル）1 契約で 3 ツールすべての AI アシスタント、MCP ブリッジ、ER 図、クラスター管理、一括転送を利用できます。',
      pricingLink: 'Community と Ultimate の料金を見る',
      downloadLink: 'macOS・Windows・Linux 版をダウンロード',
    },
    faq: {
      label: 'よくある質問',
      items: [
        {
          question: 'GEEKFUN Data Studio にはどのツールが含まれますか？',
          answer:
            '68 種類の SQL データベースに対応する SqlKit、MongoDB・Elasticsearch・OpenSearch・DynamoDB・EasySearch 向けの DocKit、AI コーディングエージェント向けオープンソース MCP サーバーの Data Studio Agent が含まれます。デスクトップアプリは macOS、Windows、Linux でネイティブ動作します。',
        },
        {
          question: 'Ollama や LM Studio を使ってオフラインで AI クエリ生成ができますか？',
          answer:
            'はい。SqlKit と DocKit の Agentic Data Studio は BYO LLM 方式を採用しており、OpenAI・Anthropic・DeepSeek に加え、Ollama や LM Studio のローカルエンドポイントで完全にオフラインのクエリ生成や最適化を行えます。',
        },
        {
          question: '無料の Community 版と有料の Ultimate 版の違いは何ですか？',
          answer:
            'Apache 2.0 の Community 版は接続数無制限・スキーマ閲覧・Monaco クエリ編集・CSV/JSON エクスポートを永久無料で利用できます。Ultimate（月額 USD 9.90 / 年額 USD 99.00、7 日間無料トライアル付き）では 3 ツール共通で AI エージェント、MCP ブリッジ、ER 図、クラスター管理、一括データ転送が有効になります。',
        },
        {
          question: 'Data Studio Agent はデータベースの認証情報をどのように保護しますか？',
          answer:
            'Data Studio Agent は localhost（127.0.0.1）経由でのみ DocKit と SqlKit に接続します。認証情報は OS のキーチェーンに暗号化保存されて LLM には一切渡されず、標準では読み取り専用で、破壊的操作には明示的な確認が必要です。',
        },
        {
          question: 'テレメトリの収集やクラウドアカウントの登録は必要ですか？',
          answer:
            'いいえ。DocKit と SqlKit はテレメトリを収集せず、クラウドログインも不要なローカル優先アプリです。接続情報・クエリ・履歴はすべて端末内に保存されます。',
        },
      ],
    },
    products: {
      dockit: 'MongoDB、Elasticsearch、OpenSearch、DynamoDB、EasySearch に対応するオープンソースの NoSQL デスクトップクライアントです。データの検索や管理、移行ができ、Agentic Data Studio では自然言語で検索できます。',
      sqlkit: 'PostgreSQL、MySQL、SQL Server、Oracle、SQLite、DuckDB、ClickHouse など 68 種類のデータベースに対応するオープンソースの SQL デスクトップクライアントです。Agentic Data Studio を使って自然言語でクエリを作成できます。',
      agent: 'Claude Code や Cursor などから DocKit と SqlKit 経由でデータベースを検索できるオープンソースの MCP サーバーです。ローカルで動作し、標準では読み取り専用です。',
      insight: 'Alibaba Cloud、Tencent Cloud、Volcengine にアプリをデプロイできる、特定のクラウドに依存しないオープンソースのサーバーレス基盤です。',
      adapter: 'Express と Koa 向けのサーバーレスアダプターです。Alibaba Cloud Function Compute、Tencent SCF、Volcengine veFaaS を自動で判別します。',
      jest: 'Elasticsearch、OpenSearch、ZincSearch のローカル環境を起動して、検索の結合テストを実行するための Jest ツールです。',
    },
    features: {
      impact: { title: '開発現場の課題を解決', details: '開発者やチームが日々の仕事で直面する課題に役立つツールを作ります。' },
      transparent: { title: '公開の場で開発', details: '誰もが進捗を確認し、開発に参加できるように、作業を公開しています。' },
      lasting: { title: '長く使える設計', details: '性能や安定性を保ちながら、長期にわたって保守できるソフトウェアを目指します。' },
    },
  },
  ko: {
    badge: '신규',
    announcement: 'Data Studio Agent로 데이터베이스에 자연어로 질문하고 결과를 확인하세요.',
    learnMore: '자세히 보기',
    subtitle: '오픈 소스 스튜디오',
    tagline: '개발자의 일상에 보탬이 되고 오래 쓸 수 있는 소프트웨어를 만듭니다.',
    values: '우리가 중요하게 생각하는 것',
    team: '팀 소개',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        'macOS, Windows, Linux용 Rust/Tauri 기반 Apache 2.0 오픈 소스 로컬 우선 도구 모음입니다. SQL, NoSQL, AI 코딩 에이전트 데이터베이스 연동을 하나의 프라이버시 중심 워크플로로 제공합니다.',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68개 데이터베이스',
          summary:
            'PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake, BigQuery 등 68개 데이터베이스를 지원하는 네이티브 SQL GUI입니다. Monaco 편집기, SSH 터널, ER 다이어그램을 제공합니다.',
          highlights: [
            '네이티브 Rust 드라이버 및 JDBC / HTTP 브리지 아키텍처',
            '자연어 SQL 작성과 실행 계획 시각화를 위한 Agentic Data Studio',
            'Ollama·LM Studio 오프라인 로컬 모델 포함 자체 LLM 연결 지원',
          ],
          cta: 'SqlKit 살펴보기',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5개 엔진',
          summary:
            'MongoDB, Elasticsearch, OpenSearch, DynamoDB, EasySearch용 네이티브 NoSQL 데스크톱 GUI입니다. 무거운 웹 콘솔 대신 Monaco JSON5/PartiQL 편집기와 로컬 파일 저장을 제공합니다.',
          highlights: [
            '클러스터 모니터링, 매핑 관리 및 DynamoDB 테이블 수명 주기 관리',
            '시각적 쿼리 빌더 및 JSON/CSV/JSONL 일괄 가져오기·내보내기',
            '원격 측정 없음, 오프라인 사용 및 OS 키체인 자격 증명 암호화',
          ],
          cta: 'DocKit 살펴보기',
        },
        {
          id: 'agent',
          badge: 'MCP · AI 코딩 에이전트',
          summary:
            'Claude Code, Cursor, Codex, Windsurf, OpenCode가 로컬 SqlKit 및 DocKit 브리지를 통해 데이터베이스에 안전하게 접근하도록 연결하는 오픈 소스 MCP 서버(npx -y @geek-fun/data-studio-mcp)입니다.',
          highlights: [
            '127.0.0.1 로컬에서만 동작하며 자격 증명은 앱 안에 유지됩니다',
            '기본 읽기 전용 모드와 연결별 3단계 권한 제어',
            'DELETE·DROP 등 파괴적 작업 실행 전 명시적 사용자 승인 요구',
          ],
          cta: 'Data Studio Agent 살펴보기',
        },
      ],
      summaryLine:
        'Community 에디션은 연결 수 제한 없이 영구 무료입니다. Ultimate 구독(월 USD 9.90 또는 연 USD 99.00, 7일 무료 체험) 하나로 세 도구의 AI 도우미, MCP 브리지, ER 다이어그램, 클러스터 관리 및 일괄 전송을 모두 이용할 수 있습니다.',
      pricingLink: 'Community 및 Ultimate 요금 보기',
      downloadLink: 'macOS, Windows, Linux용 다운로드',
    },
    faq: {
      label: '자주 묻는 질문',
      items: [
        {
          question: 'GEEKFUN Data Studio에는 어떤 도구가 포함되나요?',
          answer:
            '68개 SQL 데이터베이스를 지원하는 SqlKit, MongoDB·Elasticsearch·OpenSearch·DynamoDB·EasySearch용 NoSQL 클라이언트 DocKit, 그리고 AI 코딩 에이전트용 오픈 소스 MCP 서버 Data Studio Agent가 포함됩니다. 데스크톱 앱은 macOS, Windows, Linux에서 네이티브로 실행됩니다.',
        },
        {
          question: 'Ollama나 LM Studio로 오프라인 AI 쿼리 생성을 쓸 수 있나요?',
          answer:
            '네. SqlKit과 DocKit의 Agentic Data Studio는 자체 모델(BYO LLM) 방식을 지원해 OpenAI, Anthropic, DeepSeek은 물론 Ollama와 LM Studio 같은 로컬 엔드포인트로 추가 토큰 수수료 없이 오프라인 쿼리 생성과 최적화를 할 수 있습니다.',
        },
        {
          question: '무료 Community 버전과 Ultimate 구독의 차이는 무엇인가요?',
          answer:
            'Apache 2.0 Community 에디션은 무제한 연결, 스키마 탐색, Monaco 쿼리 편집, CSV/JSON 내보내기를 영구 무료로 제공합니다. Ultimate(월 USD 9.90 또는 연 USD 99.00, 7일 무료 체험)는 세 도구 전반의 AI 에이전트, MCP 브리지, ER 다이어그램, 클러스터 관리, 일괄 데이터 전송을 잠금 해제합니다.',
        },
        {
          question: 'Data Studio Agent는 데이터베이스 자격 증명을 어떻게 보호하나요?',
          answer:
            'Data Studio Agent는 localhost(127.0.0.1)를 통해서만 실행 중인 DocKit 및 SqlKit과 통신합니다. 자격 증명은 운영체제 키체인에 암호화되어 LLM에 절대 전달되지 않으며, 기본 읽기 전용 모드와 파괴적 작업 승인 절차를 제공합니다.',
        },
        {
          question: 'GEEKFUN은 원격 측정 데이터를 수집하거나 클라우드 계정을 요구하나요?',
          answer:
            '아니요. DocKit과 SqlKit은 원격 측정이 없고 클라우드 로그인을 요구하지 않는 로컬 우선 데스크톱 앱입니다. 연결 정보, 쿼리, 기록은 모두 사용자 기기에만 저장됩니다.',
        },
      ],
    },
    products: {
      dockit: 'MongoDB, Elasticsearch, OpenSearch, DynamoDB, EasySearch를 지원하는 오픈 소스 NoSQL 데스크톱 클라이언트입니다. 데이터를 조회하고 관리하거나 옮길 수 있으며, Agentic Data Studio에서 자연어로 쿼리할 수 있습니다.',
      sqlkit: 'PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse 등 68개 데이터베이스를 지원하는 오픈 소스 SQL 데스크톱 클라이언트입니다. Agentic Data Studio에서 자연어로 쿼리를 작성할 수 있습니다.',
      agent: 'Claude Code, Cursor 등의 AI 코딩 에이전트에서 DocKit과 SqlKit을 통해 데이터베이스를 조회할 수 있게 해 주는 오픈 소스 MCP 서버입니다. 로컬에서 실행되며 기본 설정은 읽기 전용입니다.',
      insight: 'Alibaba Cloud, Tencent Cloud, Volcengine에 앱을 배포할 수 있는 오픈 소스 서버리스 플랫폼입니다. 특정 클라우드 제공업체에 종속되지 않습니다.',
      adapter: 'Express와 Koa용 서버리스 어댑터입니다. Alibaba Cloud Function Compute, Tencent SCF, Volcengine veFaaS를 자동으로 감지합니다.',
      jest: 'Elasticsearch, OpenSearch, ZincSearch를 로컬에서 시작해 검색 통합 테스트를 실행하는 Jest 도구입니다.',
    },
    features: {
      impact: { title: '실제 문제를 해결하는 도구', details: '개발자와 팀이 일하면서 자주 마주치는 문제를 해결하는 도구를 만듭니다.' },
      transparent: { title: '열린 개발', details: '누구나 개발 과정을 지켜보고 의견을 내거나 기여할 수 있도록 작업을 공개합니다.' },
      lasting: { title: '오래 쓸 수 있는 소프트웨어', details: '성능과 안정성을 유지하면서 오랫동안 유지보수할 수 있도록 설계합니다.' },
    },
  },
  es: {
    badge: 'Nuevo',
    announcement: 'Consulta tus bases de datos en lenguaje natural con Data Studio Agent.',
    learnMore: 'Más información',
    subtitle: 'Estudio de código abierto',
    tagline: 'Creamos herramientas para el trabajo diario de los desarrolladores y para que duren.',
    values: 'Valores',
    team: 'Equipo',
    suite: {
      label: 'GEEKFUN Data Studio',
      intro:
        'Tres herramientas de código abierto (Apache 2.0) y locales construidas con Rust y Tauri para macOS, Windows y Linux — cubriendo SQL, NoSQL y agentes de programación con IA en un flujo privado.',
      cards: [
        {
          id: 'sqlkit',
          badge: 'SQL · 68 Bases de Datos',
          summary:
            'Cliente SQL nativo para PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB, ClickHouse, Snowflake, BigQuery y más de 60 motores adicionales, con editor Monaco, túneles SSH y diagramas ER.',
          highlights: [
            'Controladores nativos en Rust más puentes JDBC y HTTP',
            'Agentic Data Studio para NL2SQL y planes EXPLAIN visuales',
            'Usa tu propio LLM, incluidos Ollama y LM Studio sin conexión',
          ],
          cta: 'Explorar SqlKit',
        },
        {
          id: 'dockit',
          badge: 'NoSQL · 5 Motores',
          summary:
            'Cliente NoSQL nativo para MongoDB, Elasticsearch, OpenSearch, DynamoDB y EasySearch — sustituyendo consolas web pesadas por un editor Monaco JSON5/PartiQL y archivos locales.',
          highlights: [
            'Supervisión de clústeres, mapeos y ciclo de vida en DynamoDB',
            'Generador visual de consultas e importación/exportación JSON, CSV y JSONL',
            'Sin telemetría, apto sin conexión y credenciales en el llavero del sistema',
          ],
          cta: 'Explorar DocKit',
        },
        {
          id: 'agent',
          badge: 'MCP · Agentes de IA',
          summary:
            'Servidor Model Context Protocol de código abierto (npx -y @geek-fun/data-studio-mcp) que conecta Claude Code, Cursor, Codex, Windsurf y OpenCode con tus puentes locales de SqlKit y DocKit.',
          highlights: [
            'Escucha solo en 127.0.0.1; las credenciales no salen de la app',
            'Solo lectura por defecto con permisos por conexión en tres niveles',
            'Confirmación explícita del usuario para operaciones destructivas',
          ],
          cta: 'Explorar Data Studio Agent',
        },
      ],
      summaryLine:
        'La edición Community es gratuita para siempre con conexiones ilimitadas. Una suscripción Ultimate (USD 9,90/mes o USD 99,00/año, prueba gratis de 7 días) desbloquea el asistente de IA, el puente MCP, diagramas ER, gestión de clústeres y transferencia por lotes en las tres herramientas.',
      pricingLink: 'Ver planes Community y Ultimate',
      downloadLink: 'Descargar para macOS, Windows y Linux',
    },
    faq: {
      label: 'Preguntas Frecuentes',
      items: [
        {
          question: '¿Qué herramientas incluye GEEKFUN Data Studio?',
          answer:
            'GEEKFUN Data Studio reúne SqlKit (cliente SQL para 68 bases de datos relacionales y analíticas), DocKit (cliente NoSQL para MongoDB, Elasticsearch, OpenSearch, DynamoDB y EasySearch) y Data Studio Agent (servidor MCP de código abierto para agentes de programación). Las apps de escritorio funcionan de forma nativa en macOS, Windows y Linux.',
        },
        {
          question: '¿Puedo generar consultas con IA sin conexión usando Ollama o LM Studio?',
          answer:
            'Sí. Agentic Data Studio en SqlKit y DocKit utiliza tu propio modelo (OpenAI, Anthropic, DeepSeek o servidores locales como Ollama y LM Studio) para redactar y optimizar consultas sin conexión y sin recargos por token.',
        },
        {
          question: '¿Cuál es la diferencia entre Community gratis y la suscripción Ultimate?',
          answer:
            'La edición Community (Apache 2.0) es gratis para siempre con conexiones ilimitadas, exploración de esquemas, editor Monaco y exportación CSV/JSON. Ultimate (USD 9,90/mes o USD 99,00/año, con prueba gratuita de 7 días) desbloquea el agente de IA, el puente MCP, diagramas ER, gestión de clústeres y transferencia masiva en las tres herramientas.',
        },
        {
          question: '¿Cómo protege Data Studio Agent las credenciales de mis bases de datos?',
          answer:
            'Data Studio Agent se comunica únicamente por localhost (127.0.0.1) con DocKit y SqlKit. Las credenciales permanecen cifradas en el llavero del sistema y nunca se envían al LLM; el agente solo ve IDs opacos, arranca en modo solo lectura y pide confirmación para comandos destructivos.',
        },
        {
          question: '¿GEEKFUN recopila telemetría o exige una cuenta en la nube?',
          answer:
            'No. DocKit y SqlKit son aplicaciones locales sin telemetría ni inicio de sesión obligatorio en la nube. Tus conexiones, consultas e historial permanecen en tu equipo.',
        },
      ],
    },
    products: {
      dockit: 'Cliente NoSQL de escritorio y de código abierto para MongoDB, Elasticsearch, OpenSearch, DynamoDB y EasySearch. Consulta, gestiona y migra datos. Usa Agentic Data Studio para hacer consultas en lenguaje natural.',
      sqlkit: 'Cliente SQL de escritorio y de código abierto para 68 motores, incluidos PostgreSQL, MySQL, SQL Server, Oracle, SQLite, DuckDB y ClickHouse. Escribe consultas en lenguaje natural con Agentic Data Studio.',
      agent: 'Servidor MCP de código abierto para que Claude Code, Cursor y otros agentes consulten tus bases de datos a través de DocKit y SqlKit. Se ejecuta localmente y usa acceso de solo lectura por defecto.',
      insight: 'Plataforma serverless de código abierto para desplegar aplicaciones en Alibaba Cloud, Tencent Cloud y Volcengine sin depender de un único proveedor.',
      adapter: 'Adaptador serverless para Express y Koa con detección automática del proveedor. Funciona en Alibaba Cloud Function Compute, Tencent SCF y Volcengine veFaaS.',
      jest: 'Herramienta de Jest para pruebas de integración de búsqueda. Inicia entornos locales de Elasticsearch, OpenSearch y ZincSearch.',
    },
    features: {
      impact: { title: 'Utilidad en el trabajo diario', details: 'Creamos herramientas que resuelven problemas que los desarrolladores y sus equipos encuentran al trabajar.' },
      transparent: { title: 'Desarrollo abierto', details: 'Trabajamos en público para que cualquiera pueda seguir el desarrollo y contribuir.' },
      lasting: { title: 'Hecho para durar', details: 'Priorizamos el rendimiento, la estabilidad y la facilidad de mantenimiento a largo plazo.' },
    },
  },
}

export const getHomeCopy = (lang: string) => {
  const home = copy[lang] ?? copy.en
  return { ...home, name: home.name ?? 'GEEKFUN', productsLabel: getNavigationCopy(lang).products }
}
