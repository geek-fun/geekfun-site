---
title: "OpenSearch GUI 客户端，查询日志和查看分片分配 | DocKit"
description: "在桌面上用 Query DSL 筛选 OpenSearch 日志。遇到索引状态异常，在 DocKit 旗舰版中查看分片分配和节点健康状态。"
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
        "description": "在桌面上用 Query DSL 筛选 OpenSearch 日志。遇到索引状态异常，在 DocKit 旗舰版中查看分片分配和节点健康状态。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 为什么用 DocKit 查询 OpenSearch？ {#features}

在开发环境和预发布环境排查同一个问题时，可以把请求保存为本地 `.search` 文件，切换连接后依次执行。每次运行前先核对当前连接和索引名。断网时仍能编辑文件，执行请求时需要连上集群。

### 查找最近一小时的错误日志 {#log-analysis}

下面的请求在 `app-logs-*` 索引中查找错误日志。请根据实际映射替换索引模式、日志级别和时间戳字段，也可以用[查询编辑器](/zh/docs/dockit/search-editor)的自动补全核对字段名。

```javascript
GET /app-logs-*/_search
{
  query: {
    bool: {
      must: [
        {match: {level: 'ERROR'}},
        {range: {timestamp: {gte: 'now-1h'}}}
      ]
    }
  }
}
```

在 macOS 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter** 执行，对照请求检查返回的文档。编辑器支持 JSON5 注释，可以格式化请求，也能复制为 cURL。

### 核对索引和别名

在社区版里运行 `GET /orders/_mapping` 就能查看字段映射，请把 `orders` 替换为有读取权限的索引名。使用[旗舰版](/zh/pricing)时，可以打开[管理面板](/zh/docs/dockit/manage-elasticsearch-cluster)，对比文档数、核对别名、查看节点健康状态和分片分配情况。

### 复用请求，导出结果

从[查询历史](/zh/docs/dockit/query-history)重新打开请求，或移除敏感信息后把查询文件纳入版本控制。结果工具栏可以导出本次查询返回的文档。要处理整个索引，请使用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)。

### 用索引映射辅助生成查询

旗舰版的 AI 助手和 Agentic Data Studio 可以起草 Query DSL。请先检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到提示词、索引映射和工具返回的数据。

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
3. 测试并保存连接。在查询编辑器中运行 `GET /orders/_mapping`，把 `orders` 换成你有权读取映射的索引名，核对响应里的字段类型。

### 连接 Amazon OpenSearch Service {#aws-opensearch-workflow}

请使用域的 HTTPS 端点。如果访问策略要求 IAM 请求签名，DocKit 2.1.0 无法直接连接。请勿把 AWS 访问密钥填入 API Key 字段。改动配置前先查看[认证指南](/zh/docs/dockit/connect-to-server#amazon-opensearch)。

[观看 DocKit 查询编辑器演示](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## 常见问题 {#faq}

### DocKit 能替代 OpenSearch Dashboards 吗？

可以用 DocKit 直接查询索引。需要共享可视化图表或管理安全设置时，继续使用 Dashboards。

### 可以连接 Amazon OpenSearch Service 吗？

可以，前提是能访问域端点，而且域允许使用内部用户账号进行 HTTP Basic 认证。DocKit 2.1.0 无法给 OpenSearch 请求加上 AWS SigV4 签名。

### 支持哪些版本？

DocKit 通过 REST API 支持 OpenSearch 1.x 至 3.x，也可以单独保存 Elasticsearch 连接。

### 凭据保存在哪里？

DocKit 将凭据保存在本机，向服务器发送请求时用于认证。分享查询或提交问题前，请先移除敏感信息。

### OpenSearch 索引变黄时，先查哪里？

黄色表示主分片都已分配，但仍有副本分片未分配。在旗舰版的管理面板查看分片分配和节点状态。也可以在社区版编辑器中运行 `GET /_cat/shards?v`，查找 `UNASSIGNED`。这两种方式都需要集群授予相应的读取权限。
