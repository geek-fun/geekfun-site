---
title: DocKit | MongoDB 图形客户端
description: DocKit 是适用于 Mac、Windows 和 Linux 的开源 MongoDB 桌面客户端，支持 Atlas、TLS、文档浏览、查询编辑和结果导出。
sidebar: false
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
        "description": "开源桌面 MongoDB GUI 客户端，支持 AI 查询生成、Monaco 编辑器、集合管理、导入导出和本地化持久化存储。MongoDB Compass、Robo 3T 和 Studio 3T 的免费替代方案，适用于 Mac、Windows 和 Linux。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "DocKit 是 MongoDB Compass 的替代方案吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "是的。DocKit 覆盖相同的核心工作流——浏览集合、运行查询、管理索引——并额外提供 Data AI Agent、多数据库支持（Elasticsearch、OpenSearch、DynamoDB）和 Agentic Data Studio 自然语言数据库交互功能。完全开源（Apache 2.0）。"
            }
          },
          {
            "@type": "Question",
            "name": "DocKit 支持 MongoDB Atlas 吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "支持。使用 URI 认证模式粘贴您的 Atlas 连接字符串即可。DocKit 支持 TLS 和副本集配置。"
            }
          },
          {
            "@type": "Question",
            "name": "可以导入导出 MongoDB 集合吗？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "可以。DocKit 支持 JSON、CSV 和 JSONL 格式的导入和导出。批量写入支持可高效处理大型集合操作。"
            }
          },
          {
            "@type": "Question",
            "name": "DocKit 能否替代 Robo 3T 或 Studio 3T？",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "在查询开发、集合浏览和数据操作方面，可以。DocKit 额外提供 Data AI Agent 和多数据库支持。如果您依赖 Studio 3T 的聚合管道构建器或数据建模工具，可以保留 Studio 3T 用于这些特定任务。"
            }
          }
        ]
      }
---

# MongoDB GUI 客户端

::: tip 核心结论
DocKit 是基于 Rust 和 Tauri 的开源（Apache 2.0）MongoDB 桌面客户端，支持 macOS、Windows 和 Linux，覆盖 MongoDB Atlas、副本集、TLS、Monaco 查询编辑、内联增删改查以及 JSON、CSV、JSONL 导入导出。社区版永久免费，旗舰版（USD 9.90/月）包含支持 Ollama 本地模型的 AI 智能体和 MCP。
:::

**DocKit** 是一款开源的 NoSQL 桌面客户端，支持 **MongoDB**、**Elasticsearch**、**OpenSearch**、**DynamoDB** 和 **EasySearch**，覆盖 Mac、Windows 和 Linux。每个数据库的操作习惯和查询特点都做了针对性优化——MongoDB 的文档浏览、Elasticsearch 的 DSL 编辑、DynamoDB 的 PartiQL，各有各的编辑器适配和交互设计。同时内置**数据库智能体**（Data AI Agent），能理解你的自然语言意图，自动分析库表结构、生成查询语句、安全执行并返回结果——不只是生成语句，还能自动运行、检测风险，确保数据操作安全可靠。

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/zh/download#dockit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">下载</a>
  <a href="https://github.com/geek-fun/dockit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">在 GitHub 上查看</a>
</div>

<video controls playsinline preload="none" width="1382" height="864" style="width: 100%; height: auto" poster="/dockit-mongodb-connection-demo.webp" src="/dockit-mongodb-connection-demo.mp4" aria-label="使用 DocKit 连接 MongoDB"><a href="/dockit-mongodb-connection-demo.mp4">使用 DocKit 连接 MongoDB</a></video>

## 为什么需要专门的 MongoDB GUI？

在 [MongoDB Compass](https://www.mongodb.com/docs/compass/query-with-natural-language/prompt-natural-language-query/) 里，可以用图形界面搭建聚合管道，也可以用自然语言生成查询。如果你习惯在编辑器里写查询，可以用 DocKit 在 MongoDB 和其他数据库之间切换。

使用旗舰版 AI 功能时，所选模型服务商可能收到表结构和查询结果。处理敏感数据前，请先确认权限和模型配置。

## 看 DocKit 的实际效果

<div style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin: 2rem 0;">
  <iframe
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    src="https://www.youtube.com/embed/FkKRNhFB0fk"
    title="DocKit MongoDB GUI 客户端演示"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen>
  </iframe>
</div>

## 功能特性

### 查询编辑器与文档浏览器

编辑器基于 Monaco 引擎，与 VS Code 同源。

![DocKit MongoDB 编辑器和 AI 助手](/dockit-mongodb-editor.png)

- MongoDB 查询语言和聚合语法的语法高亮
- 根据实时集合模式自动补全字段名称
- 一键格式化文档和查询
- 使用 Cmd/Ctrl + Enter 执行查询，结果以结构化视图呈现
- 分页文档浏览，支持内联 CRUD——在结果表中直接创建、编辑和删除文档，语法高亮 JSON 查看文档结构

### 管理面板

一眼看清服务器状态，同时管理集合。

![DocKit MongoDB visual manage panel screenshort](/dockit-mongodb-manage.png)

**集群状态** — 服务器主机、版本、运行时间。连接池使用率、网络 I/O、内存。副本集会显示成员角色（主节点、从节点、仲裁节点）、健康状态、复制延迟和 Ping。分片集群也支持。

**集合管理** — 创建和删除数据库。创建、重命名、克隆、清空和删除集合。每个集合显示文档数、存储大小、索引数和平均文档大小。支持搜索、排序和收藏，常用集合随时能找到。

 ### Data AI Agent — Agentic Data Studio

侧边栏 AI 助手和 Agentic Data Studio 了解你的连接、Schema、索引映射，还记得你之前做过什么。你说"查找上个月注册但未验证邮箱的用户"——它知道集合结构，写好查询，跑起来，把结果给你看。

说"在 `created_at` 字段上创建索引"——它准备好命令，等你点头再执行。读操作自己跑，写操作一定等你确认。凭据不会离开你的机器。

<video controls playsinline preload="none" width="1382" height="864" style="width: 100%; height: auto" poster="/dockit-data-studio-list-indices.webp" src="/dockit-data-studio-list-indices.mp4" aria-label="DocKit 智能体工作台演示"><a href="/dockit-data-studio-list-indices.mp4">DocKit 智能体工作台演示</a></video>

### 导入和导出

在 MongoDB 实例之间或其他数据库之间迁移数据。

- **JSON** 格式——与其他工具互操作
- **CSV** 格式——用于电子表格和分析管道
- **JSONL** 格式——用于批量操作和流式处理
- 批量写入支持，高效处理大规模集合

### 查询历史

DocKit 自动保存每次执行的查询。支持搜索、收藏和重新执行历史查询。历史记录存储在本地并按连接范围隔离——数据不会离开您的设备。

![DocKit 查询历史](/dockit-query-history.png)

### 多数据库支持

DocKit 同时支持 **Elasticsearch**、**OpenSearch**、**DynamoDB** 和 **EasySearch**。您可以查询 MongoDB 集合，然后切换到 Elasticsearch 索引或 DynamoDB 表，无需更换应用。

<div style="display: flex; gap: 32px; align-items: center; justify-content: center; margin: 24px 0;">
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-mongodb.svg" alt="MongoDB" style="width: 32px; height: 32px;" />
    <span>MongoDB</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-elasticsearch.svg" alt="Elasticsearch" style="width: 32px; height: 32px;" />
    <span>Elasticsearch</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-opensearch.png" alt="OpenSearch" style="width: 32px; height: 32px;" />
    <span>OpenSearch</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px;">
    <img src="/db-dynamodb.svg" alt="DynamoDB" style="width: 32px; height: 32px;" />
    <span>DynamoDB</span>
  </div>
</div>

### 文件浏览器

基于浏览器的工具里，查询和内容说没就没——标签页刷新、会话过期，一切归零。想找个集中的地方存脚本、跟团队分享？没门。

DocKit 把所有查询保存为本地 `.mongo` 文件。在应用内直接浏览、创建和管理。文件以编辑器标签页打开，支持按名称、日期或大小排序。纯文本——分享给同事、丢进版本控制，跟代码一样处理。

## 对比

| | DocKit | MongoDB Compass | Studio 3T | Robo 3T |
|---|---|---|---|---|
| **平台** | 桌面原生 | 桌面 | 桌面 | 桌面 |
| **编辑器** | Monaco（JSON + 语法高亮） | 基础 | 高级 | 基础 |
| **Data AI Agent** | ✅ | ❌ | ❌ | ❌ |
| **Agentic Data Studio** | ✅ | ❌ | ❌ | ❌ |
| **自然语言查询** | ✅ | ❌ | ❌ | ❌ |
| **导入/导出** | JSON, CSV, JSONL | JSON, CSV | JSON, CSV, SQL | JSON, CSV |
| **查询历史** | 自动保存 | 无 | 有 | 无 |
| **多数据库** | MongoDB + ES + OS + DynamoDB + EasySearch | MongoDB 仅 | MongoDB 仅 | MongoDB 仅 |
| **离线模式** | ✅ | ❌ | ❌ | ❌ |
| **开源** | Apache 2.0 | ❌ | ❌ | MIT |
| **价格** | 社区版免费 · 旗舰版 USD 9.90/月 | 免费（基础版） | $149–799/年 | 免费 |

## 快速开始

1. **[下载 DocKit](/zh/download)**（macOS Apple Silicon + Intel、Windows 或 Linux）
2. 打开 DocKit → 点击**新建连接** → 选择 MongoDB
3. 选择您的连接方式：
   - **无认证**——用于本地开发实例
   - **SCRAM 认证**——使用用户名和密码
   - **URI 认证**——用于 Atlas 或副本集连接字符串
4. 点击**连接**，即可看到数据库和集合
5. 使用**编辑器**开始编写查询，或打开 **Agentic Data Studio** 使用自然语言操作

详细配置请参阅[连接指南](/zh/docs/dockit/connect-to-server)。

## 常见问题

**DocKit 是 MongoDB Compass 的替代方案吗？**

是的。它覆盖相同的核心工作流——浏览集合、运行查询、管理索引——并额外提供 Data AI Agent、多数据库支持和 Agentic Data Studio。完全开源（Apache 2.0）。

**支持 MongoDB Atlas 吗？**

支持。使用 URI 认证模式粘贴您的 Atlas 连接字符串，支持 TLS 和副本集配置。

**能替代 Robo 3T 或 Studio 3T 吗？**

在查询开发、集合浏览和数据操作方面，可以。DocKit 额外提供 Data AI Agent 和多数据库支持。如果您依赖 Studio 3T 的聚合管道构建器，可以保留 Studio 3T 用于特定任务。

**可以导入导出集合吗？**

可以。支持 JSON、CSV 和 JSONL 格式的导入和导出。批量写入支持可高效处理大型集合。

**数据存储在哪里？**

连接凭据和查询历史存储在您的本地机器上，不会传输到任何第三方。

**DocKit 支持离线使用吗？**

支持。所有连接、查询和历史记录均在本地。Data AI Agent 和 Agentic Data Studio 仅在向 LLM 提供商发送提示时需要网络连接。

---

→ **[DocKit 完整功能概览](/zh/products/dockit/)** · [连接指南](/zh/docs/dockit/connect-to-server) · [Agentic Data Studio 指南](/zh/docs/dockit/agentic-datastudio) · [最佳 DynamoDB GUI 客户端 2026](/zh/blog/best-dynamodb-gui-client-2026)
