---
title: DocKit vs OpenSearch Dashboards — 桌面客户端 vs Dashboards Dev Tools
description: 比较 DocKit 和 OpenSearch Dashboards 的查询流程。用一条只读请求核对 OpenSearch 的查询结果，了解本地查询文件、连接要求和共享仪表板的适用场景。
sidebar: false
head:
  - - meta
    - name: keywords
      content: dockit vs opensearch dashboards, opensearch dashboards 替代方案, opensearch 桌面客户端, opensearch gui 客户端, opensearch dev tools 替代方案, 开源 opensearch 客户端, opensearch 客户端 mac, opensearch 客户端 windows, aws opensearch gui
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-opensearch-dashboards
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dockit-vs-opensearch-dashboards
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-opensearch-dashboards
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dockit-vs-opensearch-dashboards
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "alternateName": ["OpenSearch Dashboards 替代方案", "OpenSearch 桌面客户端", "OpenSearch GUI 客户端"],
        "description": "开源桌面 OpenSearch GUI 客户端，支持 AI 查询生成、Monaco 编辑器和本地优先持久化。适用于 Mac、Windows 和 Linux 的轻量 OpenSearch Dashboards 替代方案。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

# DocKit vs OpenSearch Dashboards

::: tip 核心结论
用 DocKit 可以在桌面上直接向 OpenSearch 发送请求，把常用查询保存为本地 `.search` 文件。如需分享图表和仪表板，可以继续使用 OpenSearch Dashboards。
:::

在 [DocKit 查询编辑器](/zh/docs/dockit/search-editor)中选择连接，查看索引字段并编写 Query DSL。运行查询时需要能访问 OpenSearch 集群。

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/zh/download#dockit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">下载 DocKit</a>
  <a href="https://github.com/geek-fun/dockit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">GitHub 仓库</a>
</div>

## 功能对比

| 任务 | DocKit | OpenSearch Dashboards |
| --- | --- | --- |
| 运行查询 | 在[桌面查询编辑器](/zh/docs/dockit/search-editor)中选择已保存的连接 | 在浏览器中打开 [Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/) |
| 复用请求 | 以 `.search` 文件保存查询，重新打开后核对目标连接 | 在控制台中执行 REST 请求并查看响应 |
| 团队共享 | 先去掉敏感参数，再分享查询文件 | 用[仪表板](https://docs.opensearch.org/latest/dashboards/dashboard/index/)展示图表和筛选结果 |

## 什么时候 DocKit 更合适

### 用 AWS OpenSearch Service

仅适用于允许 HTTP Basic 认证且网络可达的域。DocKit 2.1.0 的 OpenSearch 连接不提供 AWS SigV4 签名。 [Amazon OpenSearch 认证要求](/zh/docs/dockit/connect-to-server#amazon-opensearch)

### 在本地复用查询 {#更快的查询节奏}

在编辑器中保存请求，切换到测试集群后，先确认索引名称和字段映射，再运行同一份文件。

### AI 辅助写查询

旗舰版中的 AI 助手和 Agentic Data Studio 可以根据索引映射起草查询。请先限制[连接权限](/zh/docs/dockit/ai-permissions)。提示词、映射和工具返回的数据可能发送给所选模型，使用云端模型前请确认数据范围。

### 查询纳入版本控制

DocKit 把历史和保存的查询存成本地文件，可以直接提交到 Git 或作为代码分享给队友。查询记录跟着你走，不依赖当前在用的哪个 Dashboards 实例。

### 同时用 Elasticsearch 或 DynamoDB

在同一个应用里管理 OpenSearch、Elasticsearch 和 DynamoDB，不用在不同的工具之间来回切换。

## 什么时候 OpenSearch Dashboards 更合适

以下场景留着 Dashboards：

- **大盘和可视化**：内置的引擎（Lens、TSVB）更适合给干系人做图表。
- **告警和监控**：直接集成在集群里的基于规则告警。
- **可观测管道**：Trace Analytics、Jaeger/Zipkin 集成和特定的日志分析视图。
- **Security 插件 UI**：通过 Security 插件管理细粒度访问控制、角色和审计日志。
- **共享访问**：需要一个团队所有人不装软件就能访问的浏览器 URL。

大多数团队会两个都用：DocKit 给写查询的工程师，Dashboards 给共享监控和干系人报告。

## 迁移工作流

如果你正在从 OpenSearch Dashboards 迁移到桌面客户端，过渡过程很简单——你不需要完全抛弃 Dashboards。

### 1. 收集保存的查询

打开 Dashboards 中的 Dev Tools，收集团队在开发、故障排查或发布验证中反复使用的请求。将 Dev Tools 控制台中的保存查询复制到版本化文件中，让它们不再只存在于浏览器历史中。

### 2. 配置连接

安装 DocKit 并为每个环境——本地、预发布、生产——创建连接配置。使用命名配置，让环境切换变得明确且可重复：

- **自建 OpenSearch**：主机、端口和认证信息（Basic Auth、API Key 或无）
- **Amazon OpenSearch Service** — [Amazon OpenSearch 认证要求](/zh/docs/dockit/connect-to-server#amazon-opensearch)

### 3. 用 JSON5 重建查询

将 Dashboards 中的严格 JSON 转换为 JSON5——它支持内联注释和尾随逗号，让查询更易于维护：

```json
GET /orders/_search
{
  "query": {
    "bool": {
      "filter": [
        { "range": { "createdAt": { "gte": "now-7d/d" } } },
        { "term": { "status": "paid" } }
      ]
    }
  },
  "size": 100
}
```

```javascript
GET /orders/_search
{
  // 最近 7 天的已付款订单
  query: {
    bool: {
      filter: [
        { range: { createdAt: { gte: 'now-7d/d' } } },
        { term: { status: 'paid' } }
      ]
    }
  },
  size: 100
}
```

### 4. 两个工具并行使用

保留 Dashboards 用于可视化、告警和共享视图。使用 DocKit 进行日常查询编写和环境切换。切换日常工作流之前，先用固定数据集核对结果。

## 编辑器的区别

先在两个工具中选择同一集群，用有读取权限的索引名替换 `orders`。在索引内容和账号权限一致的情况下对照命中数。`size` 为 0 时，响应中不包含匹配文档的正文。

```http
GET /orders/_search
{
  "size": 0,
  "query": { "match_all": {} }
}
```

## 连接 DocKit 到 OpenSearch

### 自建 OpenSearch

1. **[下载 DocKit](/zh/download#dockit)**。
2. 点 **新建连接**，选 **OpenSearch**。
3. 填入地址、端口和认证方式（Basic Auth、API Key 或无认证）。
4. 点 **连接**。

### AWS OpenSearch Service

先检查[Amazon OpenSearch 认证要求](/zh/docs/dockit/connect-to-server#amazon-opensearch)。如果域支持 HTTP Basic，填写 HTTPS 域端点，选择 **Basic**，使用有索引读取权限的内部账号测试连接。

## OpenSearch 版本支持

DocKit 使用标准 REST API，支持 **OpenSearch 1.x、2.x 和 3.x**。和 OpenSearch Dashboards 不同，它不与集群版本绑定。

## 常见问题

**DocKit 是完整的 OpenSearch Dashboards 替代方案吗？**
DocKit 支持桌面查询开发。团队需要共享图表、可观测性分析或告警时，建议保留 Dashboards。

**支持 Amazon OpenSearch Service 吗？**
仅适用于允许 HTTP Basic 认证且网络可达的域。DocKit 2.1.0 的 OpenSearch 连接不提供 AWS SigV4 签名。

**可以在 VPN 后面的 OpenSearch 上用 DocKit 吗？**
可以，只要 DocKit 能访问 OpenSearch REST 端口（默认 9200）就行。使用 VPN 时填写可达的内网地址，使用端口转发时填写本地转发地址和端口。

**支持 OpenSearch Serverless 吗？**
DocKit 2.1.0 的 OpenSearch 连接不支持直接签名访问 Serverless 集合。请使用支持该服务签名的客户端。

---

→ **[DocKit 完整功能概览](/zh/products/dockit/)** · [OpenSearch GUI 客户端页面](/zh/products/dockit/opensearch-gui-client)
