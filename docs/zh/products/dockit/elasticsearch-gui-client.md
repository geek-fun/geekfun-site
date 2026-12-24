---
title: "Elasticsearch GUI 客户端 | DocKit"
description: "在 Windows、macOS 和 Linux 上用 DocKit 直连 Elasticsearch，无需安装 Kibana。编辑器会补全字段名，写 Query DSL 时可以在右侧对照 JSON 响应。"
layout: dockit-client
database: Elasticsearch
preview: "在 DocKit 中对照 Elasticsearch 请求和 JSON 响应。右侧的 AI 助手需要旗舰版。"
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/elasticsearch-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/elasticsearch-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "在 Windows、macOS 和 Linux 上用 DocKit 直连 Elasticsearch，无需安装 Kibana。编辑器会补全字段名，写 Query DSL 时可以在右侧对照 JSON 响应。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 不装 Kibana，怎么查 Elasticsearch 里的订单？ {#features}

发布后，订单还在数据库里，搜索却找不到了。改查询前，先确认应用读的是哪个索引。如果它通过别名 `orders` 读取订单，在[查询编辑器](/zh/docs/dockit/search-editor)里分别执行这两个请求。

```http
GET /_alias/orders

GET /orders/_mapping
```

第一个响应的顶层键就是别名指向的索引名。如果新版本应该读 `orders-v2`，响应里却只有 `orders-v1`，先查发布时有没有切换别名。第二个响应列出各个索引的字段映射。两个请求都需要读取索引元数据的权限。

### 根据索引映射编写查询

如果 `orderId` 是 `keyword` 类型，就能用 `term` 精确匹配订单号。把示例中的订单号换成索引里已有的值。输入字段名时，编辑器会根据映射自动补全。要把请求发给同事，可以在行号旁的菜单里复制为 cURL，去掉敏感信息后再发。

```http
GET /orders/_search
{
  "_source": ["orderId", "state", "updatedAt"],
  "query": { "term": { "orderId": "ORD-10106" } }
}
```

在 Windows 或 Linux 上按 **Ctrl + Enter**，在 Mac 上按 **⌘ + Enter**。展开 `hits.hits`，查看每条结果的 `_index`。如果 `_source.updatedAt` 早于原订单的更新时间，检查一下同步进度。

如果映射里只有子字段是 `keyword` 类型，查询时要写完整的字段名，比如 `orderId.keyword`。

[![DocKit 左侧是别名和映射查询，右侧的 Elasticsearch 响应显示订单 ORD-10106 来自 orders-v2](/dockit/elasticsearch-order.webp)](/dockit/elasticsearch-order.webp)

### 查看集群状态

在[旗舰版](/zh/pricing)的[管理面板](/zh/docs/dockit/manage-elasticsearch-cluster)中，可以并排核对索引健康状态、文档数和存储占用，再查看节点和分片分配。

[![DocKit 集群概览中的节点状态和索引统计信息](/dockit-es-manage.webp)](/dockit-es-manage.webp)

### 在另一个集群复查请求

把请求存为本地 `.search` 文件，在开发集群上运行一次。切到预发布集群后，先核对当前连接和索引名，再运行同一份文件。之前的请求都保存在本机，可以按连接从[查询历史](/zh/docs/dockit/query-history)里找回。

[![从 DocKit 查询历史中找回 Elasticsearch 聚合请求](/dockit-query-history.webp)](/dockit-query-history.webp)

### 用 AI 起草 Query DSL

可以让旗舰版的 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio) 先检查映射，再写查询。

> 要在 orders 里精确匹配订单号，该用哪个字段？告诉我字段类型，再写一条只返回订单号、状态和更新时间的查询。

使用前请检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到提示词、映射和工具返回的数据。

## DocKit 和 Kibana 怎么选？ {#comparison}

| 任务 | DocKit | Kibana |
| --- | --- | --- |
| 测试请求 | 在桌面编辑器中连接集群，运行 Query DSL。 | 在浏览器中打开 [Dev Tools 的 Console](https://www.elastic.co/docs/explore-analyze/query-filter/tools/console)。 |
| 复用查询 | 保存为本地 `.search` 文件，和代码一起评审。 | 从 Console 的历史记录中找回请求。 |
| 排查索引 | 查看映射并运行带筛选条件的查询。 | 在 Discover 中浏览匹配的文档。 |
| 分享指标 | 导出查询返回的数据。 | 为团队制作可视化仪表盘。 |

[用同一条请求对比 DocKit 和 Kibana](/zh/products/dockit/dockit-vs-kibana)

## 连接 Elasticsearch {#getting-started}

1. [下载 DocKit](/zh/download#dockit)。Windows x64 可用 EXE 或 MSI 安装包。打开**新建连接**，选择 Elasticsearch。
2. 填写服务器地址和端口，按集群要求选择[认证方式](/zh/docs/dockit/connect-to-server#连接到-elasticsearch)，例如 Basic 或 Elasticsearch API Key。
3. 测试并保存连接。选择索引，运行上面的示例，对照字段映射检查一条返回的文档。

[观看 DocKit 查询编辑器演示](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## 常见问题 {#faq}

### 查询 Elasticsearch 必须安装 Kibana 吗？

不需要。DocKit 直接调用 Elasticsearch REST API。需要共享图表和仪表盘时，可以继续使用 Kibana。

### 支持哪些 Elasticsearch 版本？

DocKit 支持 Elasticsearch 1.x 至 9.x。请求语法和可用接口取决于集群版本。

### 怎么检查别名是否切到了新索引？

把 `GET /_alias/orders` 中的 `orders` 换成实际别名并执行。如果响应里同时列出了新旧索引，再看每条搜索结果的 `_index`，确认订单来自哪个索引。

### 可以把 Elasticsearch 查询结果导出到文件吗？

可以。通过结果工具栏导出本次查询返回的文档。要导出整个索引，使用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)。

### 也可以连接 OpenSearch 吗？

可以。单独保存一个 OpenSearch 连接，按目标集群的要求配置端点和认证方式。
