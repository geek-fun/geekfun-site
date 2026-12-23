---
title: Agentic SQL GUI 客户端 — SqlKit 桌面应用（Mac / Windows / Linux）
description: 使用 SqlKit 的 Agentic Data Studio 将自然语言转为 SQL、浏览数据库模式并查看执行计划，适用于 PostgreSQL、MySQL、SQL Server 和 Oracle 等数据库。
sidebar: false
head:
  - - meta
    - name: keywords
      content: AI SQL 客户端, AI 智能 SQL 客户端, 自然语言转 SQL, AI 查询生成器, SQL 桌面客户端, AI 数据库客户端, 开源 SQL 客户端, SQL AI 助手, PostgreSQL AI 客户端, MySQL AI 客户端, SQLite AI 客户端, DuckDB AI 客户端
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/sqlkit/agentic-sql-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/sqlkit/agentic-sql-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "SqlKit",
        "alternateName": "Agentic SQL GUI Client",
        "description": "SqlKit 社区版支持 SQL 编辑和查询结果导出，旗舰版增加 AI 辅助查询和 MCP 桥接。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download",
        "author": { "@type": "Organization", "name": "极客范", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/sqlkit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/sqlkit"]
      }
---

# 支持 AI 辅助查询的 SqlKit 桌面客户端 {#sqlkit-覆盖所有-sql-数据库的-ai-智能体-sql-桌面客户端}

SqlKit 是支持 macOS、Windows 和 Linux 的桌面 SQL 客户端。用社区版就能免费写 SQL、浏览表结构、导出查询结果。开通[旗舰版](/zh/pricing)或试用后，可以在 Agentic Data Studio 里接入自己的模型，让它根据表结构写 SQL、解释执行计划，或帮你找出报错的原因。

<div style="display:flex;gap:12px;margin:1.5rem 0">
  <a href="/zh/download#sqlkit" style="padding:10px 20px;background:var(--gf-c-btn-fill,var(--vp-c-brand-1));color:var(--gf-c-text-on-brand,#241505);border-radius:6px;font-weight:600;text-decoration:none">下载 SqlKit</a>
  <a href="https://github.com/geek-fun/sqlkit" style="padding:10px 20px;border:1px solid var(--vp-c-border);border-radius:6px;font-weight:600;text-decoration:none" target="_blank" rel="noopener">查看 GitHub</a>
</div>

## 用只读连接检查一条查询 {#ai-原生-vs-传统-sql-工具}

1. 用只读账号连接测试库，把[连接的 AI 权限](/zh/docs/sqlkit/ai-permissions#connection-permissions)设为 **Read**。这次会话只用这一个连接。
2. 打开 **Data Studio**，选择已配置的模型。先要求它起草 SQL，核对字段和筛选条件后再决定是否运行。
3. 试试这条请求，看看它是否会先核实订单的状态字段和金额单位。

> 先检查销售库的表结构。统计 2026 年 11 月下单且成功付款的订单数，每单只计一次。把成功扣款的金额相加，减去 12 月 1 日前已结算的退款，单位为美分。执行前先给我看 SQL。

用[销售样本库](/zh/blog/dbeaver-alternative#run-the-same-query-in-both-clients)验证，应该得到 5,717 笔已付款订单和 68,911,301 美分的净额。金额对不上时，先查订单 10001。它有两笔等额扣款和两笔退款。

## 核心功能

### Agentic Data Studio

在 Data Studio 里，你可以为每次会话选择助手能用的数据源。如果已经在查询页写好了 SQL，可以直接在侧边栏问某个筛选条件是什么意思。助手会结合当前连接、表结构和编辑器里的 SQL 来解释。

再看一个[模拟物流案例](/zh/blog/introducing-sqlkit)。我们先问 11 月哪个仓库延误最多，再追问这些包裹由谁承运。奥克兰仓的 225 单延误中，Northline 占了 154 单。

![SqlKit 数据工作室按承运商拆分奥克兰仓的 225 单延迟配送，其中 154 单由 Northline 承运。](/sqlkit/studio-zh.webp)

### 自然语言转 SQL

明确告诉模型日期范围、时区和分组规则。检查 JOIN 有没有把一笔订单重复计入，特别是订单和订单明细之间的一对多关系。

### SQL 优化与执行计划可视化

如果数据库支持 [EXPLAIN](/zh/docs/sqlkit/query-editor#explain-plans)，可以用它对照改写前后的执行计划。`EXPLAIN ANALYZE` 会执行查询，使用前请先确认这条 SQL 会影响哪些数据。

### 排查 SQL 错误 {#自动错误修复}

遇到“列不存在”的报错，可以让助手对照当前 schema 检查列名和别名。刚切换过连接或 schema 时，先确认助手建议的字段在当前库里也存在。

### 自备 AI 提供商

在[模型设置](/zh/docs/sqlkit/agentic-datastudio#configure-a-provider)中选择云端服务，或连接本地 Ollama、LM Studio。使用云端模型前，请确认允许向该服务发送哪些数据。

### Monaco SQL 编辑器

编辑器就是 Monaco——VS Code 用的那个引擎。语法高亮、schema 自动补全、多标签、可配置格式化（`Shift+Alt+F`）。

为什么查询结果里 Northline 的延误率是 42.9%，对话里却出现了 68.4%？侧边栏里的 AI 助手看得到当前 SQL，可以解释这两个数字的分母。前者按 Northline 承运的 359 单计算，后者按奥克兰仓延误的 225 单计算。

![SqlKit 在多个数据库标签页中打开 PostgreSQL 编辑器，右侧 AI 助手解释延迟率的计算方式。](/sqlkit/assistant-zh.webp)

按 `⌘ + Enter` 或 `Ctrl + Enter` 运行选中的 SQL 或光标所在语句。支持执行计划的数据库可使用**解释**功能。更多操作见 [SQL 编辑器快捷键](/zh/docs/sqlkit/keyboard-shortcuts)。

### 多数据库支持

| 类型 | 数据库 |
|---|---|
| **原生** (Rust) | PostgreSQL、MySQL、SQL Server、SQLite |
| **PG-wire 兼容** | CockroachDB、Redshift、YugabyteDB、TimescaleDB、QuestDB、Vastbase、HighGo、UXDB、KingbaseES、GaussDB、YashanDB、openGauss、GBase 8c |
| **MySQL-wire 兼容** | MariaDB、TiDB、OceanBase（MySQL 模式）、StarRocks、Databend、PolarDB、TDSQL、SelectDB、Doris |
| **JDBC 桥接** | Oracle、DuckDB、Firebird、Snowflake、DB2、BigQuery、Databricks、Hive、Teradata、Exasol、达梦 DM8、XuguDB、Kylin、GBase 8a |
| **HTTP 桥接** | ClickHouse、Trino、Presto |

### 数据浏览与可视化工具

数据库、Schema、表、列的树形浏览。虚拟滚动数据网格支持排序、筛选、行内编辑、跨列搜索。DDL 查看器、对象搜索、ER 图——不写 SQL 也能看清数据库全貌。

### ER 图可视化

在旗舰版的 ER 图中，可以沿着外键查看表之间的关系，放大画布后点选节点检查相关表和索引。

![SqlKit ER 图展示发货表通过外键关联仓库、承运商和订单表。](/sqlkit/diagram.webp)

## 社区版和旗舰版怎么选？ {#对比}

| 任务 | 所需版本 |
| --- | --- |
| 手写 SQL、浏览表结构、导出查询结果 | 社区版 |
| 使用 AI 助手、Agentic Data Studio 或 MCP 桥接 | 旗舰版，需另配模型或外部编程工具 |
| SSH 隧道、ER 图、批量传输 | 旗舰版 |

准备从 DBeaver 换到 SqlKit，可以先[对比两款客户端](/zh/blog/dbeaver-alternative)支持的数据库、AI 对话、MCP 权限和订阅价格。

## 版本兼容性

各类数据库的连接方式和设置步骤见[支持的数据库与驱动](/zh/docs/sqlkit/supported-databases)。连上后，能执行哪些操作取决于数据库和账号权限。

## 快速开始

1. [安装 SqlKit](/zh/docs/sqlkit/installation)。
2. [连接数据库](/zh/docs/sqlkit/connect-to-database)。
3. [在 Agentic Data Studio 中配置模型并添加连接](/zh/docs/sqlkit/agentic-datastudio)。你也可以[直接在编辑器中编写 SQL](/zh/docs/sqlkit/query-editor)。

有问题请发邮件至 [support@geekfun.club](mailto:support@geekfun.club)。

## 常见问题

**SqlKit 的 AI 功能免费吗？**
AI 助手、Agentic Data Studio 和 MCP 桥接需要旗舰版或有效试用。云端模型服务商可能另外收费。

**SqlKit 支持离线使用吗？**
本地 SQLite 文件可以离线打开。需要 JDBC 的话，先装好运行时和驱动。使用远程数据库或模型时，仍需连上对应的服务。

**我的数据会发给 AI 吗？**
模型可能收到你的提示词、SQL、表结构和工具返回的查询结果。SqlKit 不会把保存的数据库密码、SSH 密钥或 TLS 私钥发给模型。只读账号也能查到敏感数据，建议只开放这次查询需要的表和列。

**可以使用自己的 Ollama 模型吗？**
可以。在设置中指定 Ollama 端点和已安装的模型。需要调用数据库工具时，先确认模型支持工具调用。


---

→ **[SqlKit 完整功能概览](/zh/products/sqlkit/)** · [PostgreSQL GUI](/zh/docs/sqlkit/postgresql-gui-client) · [AI SQL 查询指南](/zh/docs/sqlkit/agentic-datastudio)
