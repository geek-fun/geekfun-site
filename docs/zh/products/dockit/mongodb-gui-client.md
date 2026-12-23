---
title: "MongoDB GUI 客户端，连接 Atlas、查看索引和批量导入 | DocKit"
description: "连接 MongoDB Atlas 或本地实例，查询嵌套文档。在旗舰版中查看集合索引、批量导入 CSV，或让 AI 助手根据集合结构编写查询。"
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
        "description": "连接 MongoDB Atlas 或本地实例，查询嵌套文档。在旗舰版中查看集合索引、批量导入 CSV，或让 AI 助手根据集合结构编写查询。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 从订单列表查到具体的收货地址 {#features}

客服说有一批待处理的订单缺少邮编。先在 [MongoDB 查询编辑器](/zh/docs/dockit/mongodb-workspace)里选中数据库。假设订单保存在 `orders` 集合，邮编字段是 `shipping.address.postcode`，可以先查出缺少这个字段的订单。

```javascript
db.orders.find({
  status: "open",
  "shipping.address.postcode": { $exists: false }
}).limit(20)
```

在 Windows 或 Linux 上按 **Ctrl + Enter**，在 Mac 上按 **⌘ + Enter**。先在表格中找到订单，再切换到**树形视图**，展开 `shipping` 和 `address`。切到 **JSON** 可以查看完整文档，三种视图共用同一份结果。

如果邮编是空字符串或 `null`，字段依然存在，这条查询不会返回该订单。要单独查空字符串，把条件改成 `"shipping.address.postcode": ""`。编辑前先核对 `_id`。

### 管理集合与索引

在[旗舰版](/zh/pricing)的管理面板里，可以查看各集合的索引、文档数和存储占用。新建、重命名或删除集合前，先核对当前数据库，确认 MongoDB 账号具备相应权限。

![DocKit 管理面板中各集合的文档数、索引和存储占用](/dockit-mongodb-manage.webp)

### 从 CSV 批量导入 MongoDB

供应商发来的 CSV 里，邮编 `02139` 如果被当成数字，开头的零就会丢失。在旗舰版的[导入导出向导](/zh/docs/dockit/import-export)里核对字段映射，先向测试集合导入几行，确认邮编仍是字符串，再导入整批数据。向导也支持 JSON 和 JSONL。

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

## 连接 MongoDB Atlas 或本地实例 {#getting-started}

[下载 DocKit](/zh/download#dockit)。Windows x64 可以选 EXE 或 MSI，Mac 用通用 DMG，Linux x86-64 可选 DEB、RPM 或 AppImage。打开**新建连接**，选择 **MongoDB**。

- **Atlas**：选择 **URI 认证**，粘贴 Atlas 提供的 `mongodb+srv://` 连接字符串。使用数据库用户的凭据，确认当前 IP 在项目的访问列表中。
- **本地 MongoDB**：默认地址通常是 `127.0.0.1:27017`。启用了账号密码就选 **SCRAM** 并核对认证数据库。只有明确关闭认证的本地开发实例才选**无认证**。

测试并保存连接，再打开集合。TLS 和副本集设置见[连接指南](/zh/docs/dockit/connect-to-server)。

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-mongodb-connection-demo.webp" src="/dockit-mongodb-connection-demo.mp4" aria-label="在 DocKit 中新建 MongoDB 连接"></video>

[在 YouTube 上观看 MongoDB 操作演示](https://www.youtube.com/watch?v=FkKRNhFB0fk)

## 常见问题 {#faq}

### 什么时候需要旗舰版？

社区版可以连接 Atlas、查询文档并导出当前结果。要管理集合、批量导入导出，或让 Claude Code 等工具通过 MCP 访问指定连接，可使用[旗舰版](/zh/pricing)。

### 为什么能登录 Atlas 网页，却连不上集群？

Atlas 账号用于登录管理界面。连接数据库需要单独的数据库用户。检查该用户能否读取目标数据库，再核对集群地址和项目的 IP 访问列表。

### 可以替代 Robo 3T 或 Studio 3T 吗？

可以先在 DocKit 里试用常用查询和文档编辑操作。如果工作中依赖可视化聚合管道或数据建模工具，迁移前请单独核对这些需求。

### 断网后能做什么？

本地文件和查询历史仍可打开。如果本机的 MongoDB 实例正在运行，也可以执行查询。访问 Atlas 或远程模型服务需要网络连接。
