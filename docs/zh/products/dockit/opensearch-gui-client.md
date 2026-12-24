---
title: "OpenSearch GUI 客户端 | DocKit"
description: "DocKit 是支持 macOS、Windows 和 Linux 的 OpenSearch 桌面客户端。无需安装 OpenSearch Dashboards，就能用 Query DSL 查询日志、查看索引和字段映射。"
layout: dockit-client
database: OpenSearch
preview: "DocKit 共用的索引管理面板可以查看索引健康状态和别名。此面板需要旗舰版。"
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/opensearch-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/opensearch-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "DocKit 是支持 macOS、Windows 和 Linux 的 OpenSearch 桌面客户端。无需安装 OpenSearch Dashboards，就能用 Query DSL 查询日志、查看索引和字段映射。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 在桌面上查询 OpenSearch 日志 {#features}

要对比两个集群的日志，可以把请求存为本地 `.search` 文件，在开发集群上跑一次，再切到预发布集群运行同一份文件。断网时可以继续编辑，执行查询时需要连上集群。

### 查找最近一小时的错误日志 {#log-analysis}

在[查询编辑器](/zh/docs/dockit/search-editor)里选好集群。下面这条查询假设 `level` 是 `keyword` 字段，`timestamp` 是日期字段。输入时可以对照自动补全的提示，按实际映射调整字段名。

```http
GET /app-logs-*/_search
{
  "size": 20,
  "sort": [{ "timestamp": "desc" }],
  "query": {
    "bool": {
      "filter": [
        { "term": { "level": "ERROR" } },
        { "range": {
          "timestamp": { "gte": "now-1h", "lte": "now" }
        } }
      ]
    }
  }
}
```

在 Mac 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter**。最新的错误排在最前面。

每次运行时，`now` 都会变化。要对比两个集群在同一次故障期间的日志，把起止时间都换成固定的 UTC 时间。编辑器支持 JSON5 注释，排查时的发现可以直接写在查询旁边。

[![DocKit 在 OpenSearch 的 app-logs-001 索引里查到最近一小时的 10 条错误日志](/dockit/opensearch-logs.webp)](/dockit/opensearch-logs.webp)

### 核对索引和别名

在社区版里运行 `GET /orders/_mapping` 就能查看字段映射，请把 `orders` 替换为有读取权限的索引名。使用[旗舰版](/zh/pricing)时，可以打开[管理面板](/zh/docs/dockit/manage-elasticsearch-cluster)，对比文档数、核对别名、查看节点健康状态和分片分配情况。

### 复用请求，导出结果

可以从[查询历史](/zh/docs/dockit/query-history)里重新打开请求，也可以把查询文件里的敏感信息删掉，再纳入版本控制。只导出本次查到的文档，用结果工具栏就行。要导出整个索引，请用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)。

### 用索引映射辅助生成查询

如果两个集群的日志格式不同，可以让旗舰版的 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio) 根据当前集群的映射修改查询。

> 检查 `app-logs-*` 的映射，找出记录时间和日志级别的字段。按这个集群的字段名改写最近一小时的错误查询，最新的排在前面。

请先检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到提示词、索引映射和工具返回的数据。

## DocKit 和 OpenSearch Dashboards 怎么选？ {#comparison}

| 任务 | DocKit | OpenSearch Dashboards |
| --- | --- | --- |
| 测试请求 | 从桌面编辑器直接连接集群。 | 在浏览器中打开 [Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/)。 |
| 重复排查 | 切换已保存的连接，运行同一份查询文件。 | 打开已保存的搜索或使用控制台。 |
| 分享结果 | 分享核对过的请求文件或导出返回的文档。 | 分享带有图表和筛选条件的仪表盘。 |

[用同一条请求对比两款工具](/zh/products/dockit/dockit-vs-opensearch-dashboards)

## 连接 OpenSearch {#getting-started}

1. [下载 DocKit](/zh/download#dockit)。Mac 上使用通用 DMG，兼容 Apple 芯片和 Intel。Windows x64 可选 EXE 或 MSI，Linux x86-64 可选 DEB、RPM 或 AppImage。
2. 在**新建连接**中选 **OpenSearch**，填写集群端点和端口，按服务端配置选择认证方式。使用 Amazon OpenSearch Service 时，先核对下方的签名要求。
3. 测试并保存连接。在查询编辑器里输入 `GET /orders/_mapping`，把 `orders` 换成你有权读取映射的索引名，再执行请求，核对返回的字段类型。

### 连接 Amazon OpenSearch Service {#aws-opensearch-workflow}

请使用域的 HTTPS 端点。如果访问策略要求 IAM 请求签名，DocKit 2.1.0 无法直接连接。请勿把 AWS 访问密钥填入 API Key 字段。改动配置前先查看[认证指南](/zh/docs/dockit/connect-to-server#amazon-opensearch)。

[观看 DocKit 查询编辑器演示](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## 常见问题 {#faq}

### DocKit 能替代 OpenSearch Dashboards 吗？

如果只需要执行查询和检查索引，可以直接用 DocKit 连接集群。运行 `GET /_cat/indices?v` 查看账号可见的索引，需要读取集群和索引元数据的权限。需要共享图表或管理安全设置时，继续使用 OpenSearch Dashboards。

### 可以连接 Amazon OpenSearch Service 吗？

可以，前提是能访问域端点，而且域允许使用内部用户账号进行 HTTP Basic 认证。DocKit 2.1.0 无法给 OpenSearch 请求加上 AWS SigV4 签名。

### 支持哪些版本？

DocKit 通过 REST API 支持 OpenSearch 1.x 至 3.x，也可以单独保存 Elasticsearch 连接。

### 凭据保存在哪里？

DocKit 将凭据保存在本机，向服务器发送请求时用于认证。分享查询或提交问题前，请先移除敏感信息。

### OpenSearch 索引变黄时，先查哪里？

黄色表示主分片都已分配，但仍有副本分片未分配。在旗舰版的管理面板查看分片分配和节点状态。也可以在社区版编辑器中运行 `GET /_cat/shards?v`，查找 `UNASSIGNED`。这两种方式都需要集群授予相应的读取权限。
