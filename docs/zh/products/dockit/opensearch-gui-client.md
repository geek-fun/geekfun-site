---
title: OpenSearch GUI 客户端 — DocKit 桌面版 Mac / Windows / Linux
description: DocKit 是一款开源 OpenSearch GUI 客户端，也是 OpenSearch Dashboards 的桌面替代方案。Monaco 编辑器、AI 查询助手、集群管理，本地化持久化存储。Apache 2.0 开源。
sidebar: false
head:
  - - meta
    - name: keywords
      content: opensearch gui客户端, opensearch桌面客户端, opensearch dashboards替代方案, aws opensearch客户端, opensearch查询工具, opensearch集群管理, 开源opensearch客户端, opensearch mac客户端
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
        "alternateName": "OpenSearch GUI 客户端",
        "description": "开源桌面 OpenSearch GUI 客户端，支持 AI 查询生成、Monaco 编辑器、集群管理和本地化持久化存储。适用于 Mac、Windows 和 Linux 的 OpenSearch Dashboards 替代方案。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

# OpenSearch GUI 客户端

::: tip 核心结论
DocKit 是适用于 macOS、Windows 和 Linux 的开源 OpenSearch GUI 客户端，支持 JSON5、字段补全和本地查询文件。AI 助手、集群管理和批量导入导出需要[旗舰版](/zh/pricing)。
:::

在 [DocKit 查询编辑器](/zh/docs/dockit/search-editor)中选择连接，查看索引字段并编写 Query DSL。运行查询时需要能访问 OpenSearch 集群。

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/zh/download#dockit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">下载</a>
  <a href="https://github.com/geek-fun/dockit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">在 GitHub 上查看</a>
</div>

## 为什么需要 OpenSearch 桌面客户端？

先在本地编辑查询文件，再选择一个有权访问的集群运行请求。也可以在浏览器中打开 [OpenSearch Dashboards Dev Tools](https://docs.opensearch.org/latest/dashboards/dev-tools/index/)。

## DocKit 中的 OpenSearch 功能

### 基于 Monaco 的查询编辑器

Dev Tools 编辑器基于 Monaco（VS Code 引擎）构建：

- **JSON5 语法** — 无需严格 JSON 双引号规则，支持 `//` 行内注释
- **字段和索引自动补全**，来自您的实时集群 mapping
- **语法高亮和验证**，适用于 OpenSearch Query DSL
- **自动格式化**，一键复制为 `curl` 命令
- `Cmd/Ctrl + Enter` 执行查询

### Data AI Agent — Agentic Data Studio

旗舰版的 AI 助手和 Agentic Data Studio 能根据 OpenSearch 索引映射写查询。模型服务商可能收到这份映射、你的提示词和工具返回的数据。使用前先设置好[连接权限](/zh/docs/dockit/ai-permissions)，确认哪些数据可以发给云端模型。

### 集群管理

浏览所有索引的实时健康状态、文档数量和存储统计信息。管理 mapping、settings、索引模板和别名。监控节点健康、分片分配和长时间运行的任务。

### 导入与导出

在结果面板导出当前查询返回的文档。如果需要批量处理整个索引，请使用旗舰版的[导入与导出向导](/zh/docs/dockit/import-export)，先用测试索引核对字段和记录数。

### 查询历史

每次执行的查询均自动保存到本地可搜索历史记录中，无需手动保存。支持一键复制、重新执行或加载回编辑器。

### 多集群支持

保存无限量连接配置，即时切换开发、测试和生产集群。支持 Basic Auth、API Key，以及本地开发的免认证模式。

## 对比：DocKit 与其他 OpenSearch GUI 客户端

同一条请求经常要在几个测试集群上跑，可以在 DocKit 里给每个集群各存一个连接。每次执行前核对当前连接和索引名。团队共享的图表和筛选条件可以继续放在 Dashboards 里。

[用同一条请求对比 DocKit 和 OpenSearch Dashboards](/zh/products/dockit/dockit-vs-opensearch-dashboards)

## OpenSearch 版本兼容性

DocKit 使用 OpenSearch REST API。连接托管域前，请检查[Amazon OpenSearch 认证要求](/zh/docs/dockit/connect-to-server#amazon-opensearch)。

## 快速开始

1. **[下载 DocKit](/zh/download#dockit)**（macOS Apple Silicon + Intel、Windows 或 Linux）
2. 打开 DocKit → 点击**新建连接** → 选择 OpenSearch
3. 输入主机地址、端口和凭据
4. 点击**连接** — 索引加载到侧边栏
5. 打开 **Dev Tools** 开始查询

详细配置请参阅[连接指南](/zh/docs/dockit/connect-to-server)。

## 常见问题

**DocKit 能替代 OpenSearch Dashboards 吗？**
在查询开发和索引管理方面，可以。在可视化、可观测性和安全管理方面，仍需要 Dashboards。许多团队两者并用。

**支持 AWS OpenSearch Service 吗？**
可以，前提是能访问域端点，而且域允许 HTTP Basic 认证。DocKit 2.1.0 无法给 OpenSearch 请求加上 AWS SigV4 签名。

**同样支持 Elasticsearch 吗？**
是的——DocKit 在同一应用中支持 Elasticsearch、OpenSearch 和 DynamoDB。请参阅 [Elasticsearch GUI 客户端页面](/zh/products/dockit/elasticsearch-gui-client)。

**凭据存储在哪里？**
凭据保存在本机，连接时用于向服务器认证。提交工单或分享查询前，请移除敏感字段。

---

→ **[DocKit 完整功能概览](/zh/products/dockit/)** · [DocKit 与 OpenSearch Dashboards 对比](/zh/products/dockit/dockit-vs-opensearch-dashboards) · [Elasticsearch AI 助手](/zh/products/dockit/elasticsearch-gui-client)
