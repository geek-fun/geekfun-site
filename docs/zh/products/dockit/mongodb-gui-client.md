---
title: "MongoDB GUI 客户端 | DocKit"
description: "DocKit 是支持 macOS、Windows 和 Linux 的 MongoDB 客户端。连接 Atlas 或本地实例，在表格中找到订单，切到树形视图就能展开嵌套字段，无需重新查询。"
layout: dockit-client
database: MongoDB
preview: "在查询旁边展开 MongoDB 文档树，逐层查看字段。右侧的 AI 助手需要旗舰版。"
head:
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
        "description": "DocKit 是支持 macOS、Windows 和 Linux 的 MongoDB 客户端。连接 Atlas 或本地实例，在表格中找到订单，切到树形视图就能展开嵌套字段，无需重新查询。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 在 MongoDB 里按邮编查订单 {#features}

示例里有一笔订单分成两个包裹发货。打开这笔订单的文档，就能查到每个包裹从哪个仓库发出。

在测试实例上把[示例数据](/examples/mongodb-compass-orders.zip)里的 `orders.json` 导入空集合 `fulfillment_lab.orders`。在 [MongoDB 查询编辑器](/zh/docs/dockit/mongodb-workspace)里选中 `fulfillment_lab`，按收货邮编查找已付款订单。把邮编写成字符串 `"02205"`，才能保留开头的零。

```javascript
db.orders.find({
  state: "paid",
  "destination.postcode": "02205"
}).limit(20)
```

在 Windows 或 Linux 上按 **Ctrl + Enter**，在 Mac 上按 **⌘ + Enter**。2,400 笔示例订单中只有一笔符合条件。在表格中选中 `ORD-10106`，切到**树形视图**，展开 `shipments`。一个包裹从 SEA 仓库发出，另一个从 PDX 发出。切到 **JSON** 可以查看完整文档。

要在自己的集合里找出缺少邮编的已付款订单，把 `"02205"` 换成 `{ $exists: false }`。字段值为 `null` 或空字符串时，字段依然存在。

[![DocKit 按邮编 02205 找到订单 ORD-10106，树形视图列出 SEA 和 PDX 两个仓库发出的包裹](/dockit/mongodb-postcode.webp)](/dockit/mongodb-postcode.webp)

### 管理集合与索引

在[旗舰版](/zh/pricing)的管理面板里，可以查看各集合的索引、文档数和存储占用。新建、重命名或删除集合前，先核对当前数据库，确认 MongoDB 账号具备相应权限。

[![DocKit 管理面板中各集合的文档数、索引和存储占用](/dockit-mongodb-manage.webp)](/dockit-mongodb-manage.webp)

### 从 CSV 批量导入 MongoDB

供应商发来的 CSV 里，邮编 `02139` 如果被当成数字，开头的零就会丢失。在旗舰版的[导入导出向导](/zh/docs/dockit/import-export#mongodb-支持)里核对字段映射，先向测试集合导入几行，确认邮编仍是字符串，再导入整批数据。向导也支持 JSON 和 JSONL。

[![在 MongoDB 导入导出向导中核对字段映射](/dockit-mongodb-import-export.webp)](/dockit-mongodb-import-export.webp)

### 复用之前的查询

把语句保存到本地文件，或从[查询历史](/zh/docs/dockit/query-history)重新打开。要查整批订单，可以让旗舰版的 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio) 帮忙写聚合管道。

> 哪些已付款订单由多个仓库发货？按订单统计去重后的仓库数，列出订单号。先给我看管道，暂时别执行。

同一个仓库也可能发出两个包裹，所以要检查管道有没有按仓库代码去重。发送提问前，先核对[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到集合结构和工具返回的数据。

## DocKit 和 MongoDB Compass 怎么选？ {#comparison}

如果商城只显示了 `ORD-10106` 的一个包裹，可以在 DocKit 的另一个标签页打开 Elasticsearch，[核对索引里的订单](/zh/products/dockit/dockit-vs-mongodb-compass#cross-database)。

| 任务 | DocKit | MongoDB Compass |
| --- | --- | --- |
| 查找文档 | 在编辑器里写 `find`，对照右侧结果查看字段。 | 在文档页输入筛选条件。 |
| 构建聚合管道 | 在编辑器里编写并保存管道。 | 可以[逐个添加和预览聚合阶段](https://www.mongodb.com/docs/compass/aggregation-pipeline-builder/)。 |
| 用自然语言查询 | 在旗舰版 AI 助手中连接自己的模型。 | 在 Compass 里启用[自然语言查询](https://www.mongodb.com/docs/compass/query-with-natural-language/prompt-natural-language-query/)。 |
| 核对搜索索引 | 在同一应用中切换到 Elasticsearch 或 OpenSearch。 | 用 Compass 查看 MongoDB，另开客户端检查搜索集群。 |

[用同一份数据对比 DocKit 和 MongoDB Compass](/zh/products/dockit/dockit-vs-mongodb-compass)

## 连接 MongoDB Atlas 或本地实例 {#getting-started}

[下载 DocKit](/zh/download#dockit)。Windows x64 可以选 EXE 或 MSI，Mac 用通用 DMG，Linux x86-64 可选 DEB、RPM 或 AppImage。打开**新建连接**，选择 **MongoDB**。

- 连接 Atlas 时，选择 **URI 认证**，粘贴 Atlas 提供的 `mongodb+srv://` 连接字符串。使用数据库用户的凭据，并确认当前 IP 在项目的访问列表中。
- 连接本地 MongoDB 时，可以先试默认地址 `127.0.0.1:27017`。用账号密码登录就选 **SCRAM**，并核对认证数据库。只有明确关闭认证的本地开发实例才选**无认证**。

测试并保存连接，再打开集合。TLS 和副本集设置见[连接指南](/zh/docs/dockit/connect-to-server#连接到-mongodb)。

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-mongodb-connection-demo.webp" src="/dockit-mongodb-connection-demo.mp4" aria-label="在 DocKit 中新建 MongoDB 连接"></video>

[在 YouTube 上观看 MongoDB 操作演示](https://www.youtube.com/watch?v=FkKRNhFB0fk)

## 常见问题 {#faq}

### 什么时候需要旗舰版？

社区版可以连接 Atlas、查询文档和导出当前结果。要让 Codex 或 Claude Code 通过[本地 MCP 桥接服务](/zh/docs/dockit/mcp-bridge)查询指定连接，就需要[旗舰版](/zh/pricing)。旗舰版也支持集合管理和批量导入导出。

### 为什么能登录 Atlas 网页，却连不上集群？

Atlas 账号用于登录管理界面。连接数据库需要单独的数据库用户。检查该用户能否读取目标数据库，再核对集群地址和项目的 IP 访问列表。

### 可以替代 Robo 3T 或 Studio 3T 吗？

先在 DocKit 里跑几条常用查询，试着编辑文档。如果平时依赖可视化聚合管道或数据建模工具，迁移前也要单独试一遍这些操作。

### 断网后能做什么？

本地文件和查询历史仍可打开。如果本机的 MongoDB 实例正在运行，也可以执行查询。访问 Atlas 或远程模型服务需要网络连接。
