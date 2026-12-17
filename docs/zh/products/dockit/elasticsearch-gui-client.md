---
title: "Elasticsearch GUI 客户端 | DocKit"
description: "在同一个窗口编写 Elasticsearch Query DSL、检查 JSON 响应，把常用请求保存为本地文件。DocKit 是支持 macOS、Windows 和 Linux 的开源桌面客户端。"
layout: dockit-client
database: Elasticsearch
preview: "在 DocKit 中对照 Elasticsearch 请求和 JSON 响应。右侧的 AI 助手需要旗舰版。"
head:
  - - meta
    - name: keywords
      content: elasticsearch gui客户端, elasticsearch桌面客户端, kibana替代方案, elasticsearch查询工具, elasticsearch集群管理, 开源elasticsearch客户端, elasticsearch mac客户端, elasticsearch windows客户端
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
        "alternateName": "Elasticsearch GUI 客户端",
        "description": "在同一个窗口编写 Elasticsearch Query DSL、检查 JSON 响应，把常用请求保存为本地文件。DocKit 是支持 macOS、Windows 和 Linux 的开源桌面客户端。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 为什么用 DocKit 查询 Elasticsearch？ {#features}

搜索结果比预期少时，可以对照左侧的请求和右侧的 JSON 响应，每次只改一个筛选条件，再执行一次。找到原因后，把验证过的请求保存为 `.search` 文件，和应用代码一起维护。

### 根据索引映射编写查询

[基于 Monaco 的查询编辑器](/zh/docs/dockit/search-editor)会根据当前集群的映射补全索引名和字段名。可以在 JSON5 中用注释解释筛选条件，也可以格式化请求，或在行号旁的菜单中复制为 cURL。分享前记得检查敏感信息。

把下面的 `orders` 换成你有读取权限的索引。将光标放在请求内，在 macOS 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter**。

```http
GET /orders/_search
{
  "size": 5,
  "query": { "match_all": {} }
}
```

在 `hits.hits` 中查看返回的文档。结果工具栏可以导出本次查询的数据。需要导出整个索引时，使用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)。

### 查看集群状态

上线后查询失败，先核对索引名、别名和字段映射。在[旗舰版](/zh/pricing)的[管理面板](/zh/docs/dockit/manage-elasticsearch-cluster)里，还可以查看索引健康状态、文档数、存储占用、节点和分片分配情况。

![DocKit 集群概览中的节点状态和索引统计信息](/dockit-es-manage.webp)

### 在另一个集群复查请求

为开发和预发布集群分别保存连接。每次切换后核对当前连接和索引名。[查询历史](/zh/docs/dockit/query-history)按连接保存在本机，方便找回上次运行的请求。

![从 DocKit 查询历史中找回 Elasticsearch 聚合请求](/dockit-query-history.webp)

### 用 AI 起草 Query DSL

旗舰版的 AI 助手和 Agentic Data Studio 可以根据字段映射起草查询。请先检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到提示词、映射和工具返回的数据。

## DocKit 和 Kibana 怎么选？ {#comparison}

| 任务 | DocKit | Kibana |
| --- | --- | --- |
| 测试请求 | 在桌面编辑器中连接集群，运行 Query DSL。 | 在浏览器中打开 [Dev Tools 的 Console](https://www.elastic.co/docs/explore-analyze/query-filter/tools/console)。 |
| 复用查询 | 保存为本地 `.search` 文件，和代码一起评审。 | 从 Console 的历史记录中找回请求。 |
| 排查索引 | 查看映射并运行带筛选条件的查询。 | 在 Discover 中浏览匹配的文档。 |
| 分享指标 | 导出查询返回的数据。 | 为团队制作可视化仪表盘。 |

[用同一条请求对比 DocKit 和 Kibana](/zh/products/dockit/dockit-vs-kibana)

## 连接 Elasticsearch {#getting-started}

1. [下载 DocKit](/zh/download#dockit)，打开**新建连接**，选择 Elasticsearch。
2. 填写服务器地址和端口，按集群要求选择[认证方式](/zh/docs/dockit/connect-to-server)，例如 Basic 或 Elasticsearch API Key。
3. 测试并保存连接。选择索引，运行上面的示例，对照字段映射检查一条返回的文档。

[观看 DocKit 查询编辑器演示](https://www.youtube.com/watch?v=Y1GpcTnVQTk)

## 常见问题 {#faq}

### 查询 Elasticsearch 必须安装 Kibana 吗？

不需要。DocKit 直接调用 Elasticsearch REST API。需要共享图表和仪表盘时，可以继续使用 Kibana。

### 支持哪些 Elasticsearch 版本？

DocKit 支持 Elasticsearch 1.x 至 9.x。请求语法和可用接口取决于集群版本。

### 哪些功能可以免费使用？

社区版包含查询编辑器、本地文件、查询历史和结果导出。集群管理、批量传输、AI 工具和 MCP 桥接需要旗舰版。

### 也可以连接 OpenSearch 吗？

可以。单独保存一个 OpenSearch 连接，按目标集群的要求配置端点和认证方式。
