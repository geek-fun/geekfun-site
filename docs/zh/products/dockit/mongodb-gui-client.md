---
title: "MongoDB GUI 客户端 | DocKit"
description: "用 DocKit 社区版连接 MongoDB Atlas 或本地实例，浏览集合、执行查询、展开嵌套文档。支持 macOS、Windows 和 Linux。"
layout: dockit-client
database: MongoDB
preview: "在查询旁边展开 MongoDB 文档树，逐层查看字段。右侧的 AI 助手需要旗舰版。"
head:
  - - meta
    - name: keywords
      content: mongodb gui客户端, mongodb桌面客户端, mongodb gui, mongodb compass替代方案, robo 3t替代方案, studio 3t替代方案, mongodb查询编辑器, mongodb集合浏览器, 开源mongodb客户端, mongodb mac客户端, mongodb windows客户端, mongodb linux客户端, mongodb ai代理, mongodb自然语言查询
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/mongodb-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/mongodb-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "alternateName": ["MongoDB GUI 客户端", "MongoDB Compass 替代方案", "Robo 3T 替代方案", "Studio 3T 替代方案"],
        "description": "用 DocKit 社区版连接 MongoDB Atlas 或本地实例，浏览集合、执行查询、展开嵌套文档。支持 macOS、Windows 和 Linux。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 为什么用 DocKit 查询 MongoDB？ {#features}

核对订单时，表格适合浏览多条记录。要查看某笔订单里的收货地址，可以切到树形视图，逐层展开字段。也可以直接查看 JSON。这三种视图共用同一次查询的结果。如果还要核对搜索索引，在同一个窗口切换到 Elasticsearch 连接即可。

### 查找文档，检查嵌套字段

在 [MongoDB 编辑器](/zh/docs/dockit/mongodb-workspace)里选择数据库。以下示例从 `orders` 集合读取最多 20 条未完成的订单。运行前请按实际情况替换集合名和字段名。

```javascript
db.orders.find({ status: "open" }).limit(20)
```

在 macOS 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter** 执行。打开树形视图，展开一条文档。需要修改字段时，先核对集合名和 `_id` 再保存。也可以克隆文档，检查副本后再插入。

### 管理集合与索引

在[旗舰版](/zh/pricing)的管理面板里，可以查看各集合的索引、文档数和存储占用。新建、重命名或删除集合前，先核对当前数据库，确认 MongoDB 账号具备相应权限。

![DocKit 管理面板中各集合的文档数、索引和存储占用](/dockit-mongodb-manage.webp)

### 导出查询结果或迁移整个集合

结果工具栏只导出本次查询返回的文档，分享样本前先检查条数限制。要处理整个集合，可以用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)，选择 JSON、JSONL 或 CSV，并核对字段映射。

![在 MongoDB 导入导出向导中核对字段映射](/dockit-mongodb-import-export.webp)

### 复用之前的查询

可以把语句保存到本地文件，也可以从[查询历史](/zh/docs/dockit/query-history)重新打开。使用旗舰版 AI 助手生成查询前，请先检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到集合结构和工具返回的数据。

## DocKit 和 MongoDB Compass 怎么选？ {#comparison}

| 任务 | DocKit | MongoDB Compass |
| --- | --- | --- |
| 查找文档 | 在编辑器里写 `find`，对照右侧结果查看字段。 | 在文档页输入筛选条件。 |
| 构建聚合管道 | 在编辑器里编写并保存管道。 | 可以[逐个添加和预览聚合阶段](https://www.mongodb.com/docs/compass/aggregation-pipeline-builder/)。 |
| 用自然语言查询 | 在旗舰版 AI 助手中连接自己的模型。 | 在 Compass 里启用[自然语言查询](https://www.mongodb.com/docs/compass/query-with-natural-language/prompt-natural-language-query/)。 |
| 核对搜索索引 | 在同一应用中切换到 Elasticsearch 或 OpenSearch。 | 用 Compass 查看 MongoDB，另开客户端检查搜索集群。 |

[用同一份数据对比 DocKit 和 MongoDB Compass](/zh/products/dockit/dockit-vs-mongodb-compass)

## 连接 MongoDB {#getting-started}

1. [下载 DocKit](/zh/download#dockit)，打开**新建连接**，选择 MongoDB。
2. 如果使用 Atlas 或副本集，选择 **URI 认证**并粘贴连接字符串。使用账号密码时，选择 **SCRAM** 并检查认证数据库。只有本地实例明确关闭认证时才选**无认证**。
3. 测试并保存连接，选择数据库，打开一个集合。TLS 和隧道设置见[连接指南](/zh/docs/dockit/connect-to-server)。

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-mongodb-connection-demo.webp" src="/dockit-mongodb-connection-demo.mp4" aria-label="在 DocKit 中新建 MongoDB 连接"></video>

[在 YouTube 上观看 MongoDB 操作演示](https://www.youtube.com/watch?v=FkKRNhFB0fk)

## 常见问题 {#faq}

### 社区版可以免费使用哪些功能？

开源社区版支持建立连接、运行查询、浏览文档和导出查询结果。集合管理、批量传输、AI 工具和 MCP 桥接需要旗舰版。

### 可以连接 MongoDB Atlas 吗？

可以。使用 Atlas 提供的连接字符串，并检查 TLS 配置、网络访问列表和数据库用户权限。

### 可以替代 Robo 3T 或 Studio 3T 吗？

可以先在 DocKit 里试用常用查询和文档编辑操作。如果工作中依赖可视化聚合管道或数据建模工具，迁移前请单独核对这些需求。

### 断网后能做什么？

本地文件和查询历史仍可打开。如果本机的 MongoDB 实例正在运行，也可以执行查询。访问 Atlas 或远程模型服务需要网络连接。
