---
layout: dockit-landing
title: DocKit | Agentic NoSQL 桌面客户端
description: "DocKit 是开源 NoSQL 桌面客户端，支持 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch。社区版免费，旗舰版提供 AI 智能体和 MCP。"
ogImage: https://www.geekfun.club/og/dockit-zh-agentic.png
ogImageAlt: DocKit 的查询编辑器、结果表格和 AI 助手，附五种受支持数据库的标志

landing:
  category: "NoSQL 桌面客户端"
  intro: "在同一个开源桌面客户端里查询 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch。找不到某条记录时，可以让 DocKit 旗舰版的 AI 智能体跨库排查。"
  download: "下载 {os} 版"
  trial: "免费试用"
  trial7: "免费试用旗舰版 7 天"
  free: "社区版免费开源"
  alt:
    elasticsearch: "DocKit 左侧为 Elasticsearch 查询，中间是 JSON 响应，右侧是 AI 助手按城市汇总的结果。"
    mongodb: "DocKit 的 MongoDB 编辑器和展开的文档，显示其中的嵌套字段"
    dynamodb: "DocKit 中的 PartiQL 查询和匹配的 DynamoDB 记录"
    opensearch: "DocKit 的 OpenSearch 管理面板，显示 catalog-live 别名、索引健康状态和文档数"
    easysearch: "DocKit 中保存的数据库连接，包括 EasySearch 集群"
    builder: "DynamoDB 可视化查询界面中的分区键、筛选条件和查询结果"
    cluster: "DocKit 中 Elasticsearch 各节点的内存、磁盘用量和索引健康状态"
    collections: "DocKit 按集合列出 MongoDB 文档数和存储用量"
    history: "DocKit 查询历史中选中的 Elasticsearch 请求及其 JSON 请求体"
    files: "DocKit 文件面板中，.mongo、.partiql 和 .search 文件各有不同的图标，当前选中 orders.partiql"
  play: "播放演示"
  zoom: "放大截图"
  close: "关闭"
  studio: "智能体能用哪些连接、哪些操作需要确认，都由你决定。提问后，展开任意一步，就能看到它执行的查询和返回的结果。"
  explore:
    - "分析数据"
    - "11 月有 14,500 笔已付款订单。帮我按地区统计退款笔数，看看哪里退款率最高，哪些地区超过了 3%。"
  diagnose:
    - "排查问题"
    - "MongoDB 里 TR-284 还有 42 件库存，顾客为什么搜不到这款商品？帮我查一下它在 Elasticsearch 里的状态。"
  manage:
    - "管理数据"
    - "按仓库查待处理订单，最新的排在前面。智能体建议建一个复合索引，你可以先核对字段和排序方向，再决定是否创建。"
  bridge:
    - "MCP"
    - "让 Codex 通过 MCP 连接 DocKit。权限设为只读后，Codex 可以查看数据库结构、执行查询，但不能修改数据。"
  sample: "演示使用模拟数据和对话。"
  models: "用自己的 API 密钥连接 OpenAI、Anthropic 或 DeepSeek。想在本机运行模型，可以选 Ollama 或 LM Studio。"
  databases: "连接五种数据库"
  elasticsearch:
    - "这条查询命中了哪些文档？"
    - "在左侧调整筛选条件，在右侧查看 JSON 响应。编辑器会根据索引映射补全字段名。常用请求可以保存为 .search 文件。"
    - "查看 Elasticsearch 查询示例"
    - "与 Kibana 对比"
  mongodb:
    - "直接修改嵌套字段"
    - "在查询结果里展开文档，逐层查看嵌套字段。发现某个值有误，直接在原处修改。"
    - "查看 MongoDB 查询示例"
    - "与 MongoDB Compass 对比"
  dynamodb:
    - "按分区键查找记录"
    - "用 PartiQL 写查询，或在界面上选择分区键和筛选条件。结果可以翻页，记录可以直接在表格里修改。"
    - "查看 DynamoDB 查询示例"
    - "与 Dynobase 对比"
  opensearch:
    - "线上用的是哪个索引？"
    - "在编辑器里运行 GET /_alias，就能查到别名指向的索引。图中的 catalog-live 指向 catalog-v42。旗舰版管理面板还会列出各索引的文档数和健康状态。"
    - "查看 OpenSearch 索引管理"
    - "与 OpenSearch Dashboards 对比"
  easysearch:
    - "单独配置 EasySearch 连接"
    - "新建连接时选择 EasySearch，填入地址和端口。用基本认证或 API Key 测试连接，连通后就能打开编辑器写查询。"
    - "查看 EasySearch 连接步骤"
  work: "日常开发与运维"
  editor:
    - "查询编辑器与自动补全"
    - "有 342 笔订单的配送时间超过了 5 天。要按地区统计这些订单，在 ES|QL 编辑器里输入 shipping_，从补全列表里选中 shipping_region。"
  builder:
    - "可视化查询"
    - "可以按键值筛选 DynamoDB 表或索引。分区键留空时，DocKit 会在执行 Scan 前提醒你。"
  cluster:
    - "集群健康"
    - "Elasticsearch 集群显示为绿色，coord-2 的内存使用率却达到了 94%。旗舰版可以对比各节点的 JVM 堆、内存和磁盘用量。"
  collections:
    - "集合统计"
    - "99 条商品记录占了 111 kB，几乎是 100 条订单记录的两倍。在旗舰版里，可以对照 MongoDB 各集合的文档数和存储用量。"
  export:
    - "批量导入导出"
    - "社区版可以把查询结果导出为 CSV 或 JSON。旗舰版还能在文件和数据库之间批量传输数据。确认字段映射后，任务在后台运行。"
  history:
    - "查询历史"
    - "给历史记录里的常用查询加个星标。下次打开同一个连接，就能找到它再跑一遍。"
  files:
    - "本地文件"
    - "把 .search、.mongo 和 .partiql 文件与项目代码放在一起。需要对照请求时，用不同的标签页打开它们。"
  privacy: "哪些数据留在本机？"
  local: "DocKit 把请求和查询历史保存在本机。断网时也能编辑文件，要执行查询时再连上数据库。"
  cloud: "用 Ollama 或 LM Studio 可以在本机运行模型。使用云端模型时，服务商可能收到你的问题、数据库结构和查询结果。"
  permissions: "了解 AI 权限设置"
  settings: "在 DocKit 设置中选择模型服务商"
  plans: "社区版与旗舰版"
  community: "社区版支持全部五种数据库，无需登录。写查询时有自动补全，也可以在界面上筛选记录，再把结果导出为 CSV 或 JSON。"
  cost: "每月 9.90 美元，或每年 99 美元"
  ultimate: "DocKit 和 SqlKit 共用一份旗舰版订阅。DocKit 旗舰版包含 Agentic Data Studio、MCP 桥接、集群管理和批量导入导出。"
  pricing: "对比各版本的功能和价格"
  questions: "常见问题"
  final: "下载 DocKit"
  install: "安装指南"
  faq:
    - question: "DocKit 是什么？"
      answer: "DocKit 是一款开源 NoSQL 桌面客户端，支持 macOS、Windows 和 Linux。你可以在里面写查询、查看文档，还能对照不同连接返回的结果。"
    - question: "DocKit 免费开源吗？"
      answer: "DocKit 社区版永久免费，采用 Apache 2.0 开源许可证。连接数据库、执行查询都不用注册账号。"
    - question: "DocKit 支持哪些数据库？"
      answer: "DocKit 支持 MongoDB、DynamoDB、Elasticsearch、OpenSearch 和 EasySearch。要查 PostgreSQL、MySQL 等关系型数据库，可以搭配 SqlKit。"
      link: { text: "SqlKit", path: "/products/sqlkit/" }
    - question: "可以不用 AI 吗？"
      answer: "可以。社区版不需要订阅，也不用配置模型，连上数据库就能写查询、看结果。"
    - question: "DocKit 可以使用本地 AI 模型吗？"
      answer: "可以。在 DocKit 旗舰版里选 Ollama 或 LM Studio，填入本地模型服务的地址即可。模型在自己的电脑上运行，无需云端 API 密钥。"
    - question: "在 DocKit 中使用 MCP 需要旗舰版吗？"
      answer: "需要。登录旗舰版账号或开通 7 天免费试用后，就能通过 DocKit 的 MCP 桥接访问已保存的连接。Data Studio Agent 的 MCP 包本身是开源的。"
    - question: "智能体会修改我的数据吗？"
      answer: "只有数据库账号和 DocKit 的 AI 权限都允许写入，智能体才能修改数据。排查问题时，建议设为只读。想先核对改动再决定是否写入，可以在 Agentic Data Studio 里选 Ask 模式。"
    - question: "SqlKit 需要单独订阅吗？"
      answer: "不用。在 DocKit 和 SqlKit 里登录同一个旗舰版账号即可。"
---
