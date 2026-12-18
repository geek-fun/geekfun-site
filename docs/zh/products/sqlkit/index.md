---
layout: product
showBody: sqlkit
title: SqlKit | GEEKFUN 开源桌面 SQL 客户端
titleTemplate: false
description: "SqlKit 是 GEEKFUN 推出的开源桌面 SQL 客户端，支持 macOS、Windows 和 Linux。连接 PostgreSQL、MySQL 和 SQL Server，查看执行计划，也可以用自己的 AI 模型辅助编写 SQL。"
ogImage: https://www.geekfun.club/og/sqlkit-zh-agentic.png?v=2
ogImageAlt: "SqlKit 桌面 SQL 查询编辑器、数据库浏览器和 AI 助手"
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/sqlkit/
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/sqlkit/
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "SqlKit",
        "description": "SqlKit 是 GEEKFUN 推出的开源桌面 SQL 客户端，支持 macOS、Windows 和 Linux。连接 PostgreSQL、MySQL 和 SQL Server，查看执行计划，也可以用自己的 AI 模型辅助编写 SQL。",
        "url": "https://www.geekfun.club/zh/products/sqlkit/",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": {
          "@type": "Offer",
          "name": "社区版",
          "price": "0",
          "priceCurrency": "USD",
          "url": "https://www.geekfun.club/zh/pricing"
        },
        "featureList": [
          "SQL 编辑器与自动补全",
          "可视化执行计划",
          "表格筛选与导出",
          "AI 助手与 Agentic Data Studio（Ultimate）",
          "MCP 桥接、SSH 隧道与 ER 图（Ultimate）"
        ],
        "screenshot": "https://www.geekfun.club/sqlkit/assistant-zh.webp",
        "downloadUrl": "https://www.geekfun.club/zh/download#sqlkit",
        "author": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "url": "https://www.geekfun.club"
        },
        "license": "https://github.com/geek-fun/sqlkit/blob/master/LICENSE",
        "sameAs": [
          "https://github.com/geek-fun/sqlkit",
          "https://www.geekfun.club/zh/products/sqlkit/"
        ]
      }

hero:
  name: SqlKit
  headline: "开源 SQL 图形客户端"
  tagline: "一个桌面客户端，管理你的所有 SQL 数据库。在 macOS、Windows 或 Linux 上都能查询 PostgreSQL、MySQL 和 SQL Server。"
  logo: /sqlkit-icon.webp
  screenshot: /sqlkit/assistant-zh.webp
  screenshotSize: [2944, 1952]
  screenshotAlt: "SqlKit 的四个标签页分别连接 MySQL、PostgreSQL、ClickHouse 和 SQL Server。当前选中 PostgreSQL，右侧 AI 助手正在帮忙编写统计配送延误的 SQL。"
  actions:
    - { installer: sqlkit }
    - { text: "解锁 Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

platforms:
  title: "支持的操作系统"
  items:
    - { name: macOS, logo: /platform/platform-macos.svg }
    - { name: Windows, logo: /platform/platform-windows.svg }
    - { name: Linux, logo: /platform/platform-linux.svg }

cta:
  title: "用自己的数据库试试 SqlKit"
  body: "社区版可免费下载。想用自己的模型在 Agentic Data Studio 里查数据，可以免费试用 Ultimate 7 天。"
  actions:
    - { installer: sqlkit }
    - { text: "解锁 Ultimate", link: "https://console.geekfun.club/subscribe?intent=trial", theme: "alt", external: true }

landing:
  anchors:
    work: "为你的工作流而生"
    databases: "多数据库架构"
    compare: "sqlkit-适合作为-dbeaver-的替代方案吗"
    faq: "常见问题"
  zoom: "放大截图"
  close: "关闭"
  prompt: "「11 月发出的包裹，哪个仓库延误最多？」"
  example: "Data Studio 以只读方式连接物流库，查出奥克兰仓有 225 单延误。按承运商统计，Northline 承运了其中的 154 单，占 68.4%。"
  studioLearn: "了解 AI 如何辅助写 SQL"
  sample: "截图使用模拟数据和示例对话。"
  featuresGuide: "查看 SqlKit 功能指南"
  modules:
    studio:
      title: "Agentic Data Studio"
      summary: "用自然语言查询或修改数据。把配送延误的判断标准保存在连接设置里，以后就能直接问助手「哪家承运商的延误件数最多？」"
      alt: "SqlKit 数据工作台按承运商列出奥克兰仓的发货量、延误单量和延误率。"
      link: "接入自己的模型"
      features:
        chat: "用对话操作数据库"
        context: "理解你的业务规则"
        models: "云端或本地模型"
        approval: "修改数据前确认"
    connections:
      title: "连接管理"
      summary: "在 MySQL 里查订单，切到 PostgreSQL 核对发货记录，原来的查询和结果都还在。用 Ultimate 管理 SSH 隧道时，跳板机地址改一次，所有共用这份配置的连接都会生效。"
      alt: "连接管理页列出 12 个已保存的连接和 3 份 SSH 配置。MySQL、PostgreSQL、ClickHouse 和 SQL Server 各有一个活跃会话。"
      link: "添加连接"
      features:
        sources: "同时接入多个数据库"
        sshProfiles: "管理 SSH 隧道配置"
        search: "按名称、主机或类型搜索"
        views: "网格与列表视图"
        test: "测试连接"
        sessions: "查看活跃会话"
    editor:
      title: "支持表名和列名自动补全的 SQL 编辑器"
      summary: "SqlKit 根据当前数据库的表结构提示补全选项。写好 SQL 后，可以只运行选中的部分，也可以从历史记录里找回之前的查询。"
      alt: "编辑器中的物流查询和按延误率排序的结果。"
      link: "查看编辑器快捷键"
      features:
        complete: "表名和列名提示"
        syntax: "语法高亮"
        tabs: "多标签页切换连接"
        format: "SQL 格式化"
        run: "运行选中语句"
        saved: "收藏夹与查询历史"
    plan:
      title: "可视化执行计划"
      summary: "按 F6 打开 PostgreSQL 的执行计划，SqlKit 会标出预估成本最高的步骤。在这个例子里，是最后的排序操作。"
      alt: "PostgreSQL 执行计划中的排序、哈希连接和索引扫描。"
      link: "解读执行计划"
      features:
        tree: "执行计划树"
        cost: "标记高成本节点"
        summary: "各步骤开销汇总"
        raw: "数据库原始输出"
    grid:
      title: "数据浏览与编辑"
      summary: "按仓库、承运商和日期筛选发货表，就能找到奥克兰仓由 Northline 承运的 154 单延误记录。Ultimate 用户可以让侧边栏的 AI 助手写 WHERE 条件。"
      alt: "SqlKit 发货表显示发货日、承诺送达日和实际送达日，右侧 AI 助手给出筛选 Northline 延误订单的 SQL 条件。"
      link: "浏览和筛选数据"
      features:
        search: "全表搜索"
        filter: "按列或 SQL 条件筛选"
        sort: "多列排序"
        edit: "编辑和复制行"
        json: "查看嵌套 JSON"
        export: "导出查询结果"
    diagram:
      title: "交互式 ER 图"
      summary: "写 JOIN 前，先在图里看看发货表通过哪些外键关联订单、仓库和承运商。"
      alt: "物流库中八张表的外键关系图。"
      link: "查看表结构与 ER 图"
      features:
        relations: "显示外键关系"
        related: "高亮关联表"
        arrange: "拖动调整布局"
        open: "双击打开数据表"
    ssh:
      title: "SSH 隧道"
      summary: "把跳板机设置保存为 SSH 配置，其他数据库连接也能直接复用。"
      alt: "西海岸跳板机配置，已选择 SSH Agent 认证。"
      link: "配置 SSH 隧道"
      features:
        hops: "多级跳板机"
        auth: "密钥、代理或密码认证"
        alias: "SSH 主机别名"
        proxy: "HTTP CONNECT 代理"
    mcp:
      title: "通过 MCP 接入编程助手"
      summary: "通过 MCP 把 Codex、Claude Code 或 Cursor 接入 SqlKit。你可以逐个设置连接权限，让助手查看表结构或执行只读查询，数据库密码留在本机。"
      alt: "MCP 桥接界面中的 Codex 命令和只读权限。"
      link: "配置 MCP 桥接"
      features:
        agents: "支持多种编程助手"
        setup: "客户端配置命令"
        inspect: "查看表结构"
        read: "只读查询"
        policy: "按连接设置权限"
        clients: "查看已连接的客户端"
  extras:
    title: "更多 SQL 工具"
    jdbc:
      title: "JDBC 驱动"
      body: "如果数据库需要 JDBC，SqlKit 可以下载 Java 运行环境和相应的驱动。"
    tls:
      title: "TLS 证书"
      body: "用自己的 CA 验证服务器，也可以配置客户端证书。"
    ddl:
      title: "查看 DDL"
      body: "复制现有表或视图的 CREATE 语句。"
    create:
      title: "可视化建表"
      body: "设置列、主键和默认值，创建前先预览 SQL。"
    keyboard:
      title: "键盘快捷键"
      body: "按 ⌘ + Enter 或 Ctrl + Enter 运行光标所在的语句。"
    themes:
      title: "浅色与深色主题"
      body: "跟随系统外观，或单独为 SqlKit 选择主题。"
    local:
      title: "本地文件"
      body: "打开 SQLite 数据库，把查询保存为本地 SQL 文件。"
    transfer:
      title: "批量导入导出"
      body: "支持 CSV、JSONL、SQL 和 Excel。导入前可以设置列映射，先试运行一次。"
    assistant:
      title: "AI 助手"
      body: "编辑器侧边栏里的 AI 助手可以根据表结构写 SQL，也能解释已有的查询、帮你排查错误。"
  databases:
    title: "支持的数据库"
    guide: "查看数据库和驱动指南"
  install: "安装 SqlKit"
  query: "运行第一条查询"
  compare:
    title: "比 DBeaver 更轻量的 SQL 客户端"
    body: "在同一台 M5 Mac 上，从启动到显示第一个窗口，SqlKit 用了 0.35 秒，DBeaver 社区版用了 2.76 秒。如果你依赖自定义 JDBC 驱动或已保存的数据传输任务，迁移前先在 SqlKit 里试一遍。"
    download: "DMG 文件大小"
    window: "启动用时"
    memory: "待机内存占用"
    note: "测试时未连接数据库。每个应用启动 5 次，取用时的中位数。DMG 分别为 SqlKit 通用版和 DBeaver 的 Apple 芯片版。"
    guide: "查看完整对比和测试方法"
  questions: "常见问题"
  docs: "查看 SqlKit 文档"
  faq:
    - question: "社区版有哪些免费功能？"
      answer: "你可以保存任意数量的连接，编写 SQL、查看执行计划，并把查询结果导出为 CSV 或 JSON。SqlKit 社区版由 GEEKFUN 以 Apache 2.0 协议开源。"
    - question: "哪些功能需要 Ultimate？"
      answer: "AI 助手、Agentic Data Studio、MCP、SSH 隧道、ER 图和批量数据传输需要 Ultimate。SqlKit 和 DocKit 共用一份订阅，可免费试用 7 天。"
      link: ["对比版本和价格","/pricing"]
    - question: "在 Linux 上连接 MySQL 和 SQL Server 要装 Java 吗？"
      answer: "不用。Linux、macOS 和 Windows 版都内置了 MySQL、SQL Server 和 PostgreSQL 驱动。对于需要 JDBC 的数据库，SqlKit 可以在首次连接时下载 Java 运行环境和驱动。"
      link: ["添加数据库连接","connect-to-database"]
    - question: "能用 Ollama 或 LM Studio 离线写 SQL 吗？"
      answer: "可以。先下载模型、装好驱动，再启动本地模型服务。在 SqlKit Ultimate 里选好模型，打开 SQLite 等本地数据库，就能离线写 SQL。访问远程数据库仍然需要网络。"
      link: ["配置本地模型","agentic-datastudio"]
    - question: "怎么让 Codex 或 Claude Code 只能读取指定的数据库？"
      answer: "在 SqlKit Ultimate 里把默认 AI 权限设为「禁止访问」，再为指定连接选择「只读」。在编程助手里配置好 MCP 桥接后，助手就能用已保存的连接查询数据，无需复制密码。"
      link: ["查看 MCP 配置步骤","mcp-bridge"]
    - question: "哪些数据会发给 AI 服务商？"
      answer: "模型服务商可能收到你的提问、表结构和查询结果。数据库凭据留在本机。你可以指定助手能访问哪些连接，并为每个连接单独设置权限。"
      link: ["管理 AI 权限","ai-permissions"]
    - question: "用什么管理 MongoDB 和 DynamoDB？"
      answer: "DocKit 是我们专门为 NoSQL 设计的客户端。免费社区版就能管理 MongoDB、DynamoDB、Elasticsearch、OpenSearch 和 EasySearch。"
      link: ["了解 DocKit","/products/dockit/"]
---
