---
title: "介绍 SqlKit - 面向所有 SQL 数据库的开源 Agentic SQL 桌面客户端"
description: "SqlKit 是基于 Rust 和 Tauri v2 构建的开源 SQL 桌面客户端，一个工具覆盖关系型数据库、云数仓与国产信创引擎，集成 Monaco SQL 编辑器、可视化执行计划、Agentic Data Studio 与本地 MCP 桥接。"
date: 2026-12-02
summary: "基于 Rust + Tauri v2 的开源 SQL 桌面客户端，一个工具连接你的所有 SQL 数据库，集成 Monaco 编辑器、可视化执行计划、Agentic Data Studio 和本地 MCP 桥接。"
featured: true
tags: ["SqlKit", "SQL", "AI Agent"]
cover:
  src: /blog/covers/introducing-sqlkit.webp
  thumbnail: /blog/covers/introducing-sqlkit-thumb.webp
  alt: "深色模式下的 SqlKit 桌面客户端，展示左侧 Schema 对象树、Monaco SQL 编辑器、查询结果网格和右侧内置 AI Assistant 侧边栏。"
  height: 675
head:
  - - meta
    - name: keywords
      content: SqlKit, 开源 SQL 客户端, AI SQL 客户端, Agentic Data Studio, PostgreSQL 客户端, MySQL 客户端, SQL Server 客户端, Oracle 客户端, SQLite 客户端, 达梦 DM8, 人大金仓 KingbaseES, Rust Tauri 桌面应用, MCP 数据库客户端, 自然语言转 SQL
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/blog/introducing-sqlkit
---

# 介绍 SqlKit - 面向所有 SQL 数据库的开源 Agentic SQL 桌面客户端

当初写 [DocKit](/zh/products/dockit/) 的想法很简单：想要一个打开很快的桌面客户端，查 Elasticsearch、看 DynamoDB 表或者跑一条 MongoDB 查询，不用每次等网页工具加载，查询也能直接留在本地。到了 SQL 这边，日常折腾一点不少。上午还在查 PostgreSQL 的分区表，下午要切去 MySQL 跑报表、打开测试留下的 SQLite 文件，或者排查 Oracle、ClickHouse 和达梦里的一条慢查询。光记清哪个标签页连着哪个库就够烦了。

DBeaver、DataGrip、Navicat 都是成熟产品，各有各的忠实用户。但这么多年一路堆功能下来，软件本身越来越重，菜单藏得越来越深，AI 也大多是后来贴在侧边栏里的聊天框：问完一句，还是要自己复制 SQL、贴进编辑器、手动跑一遍，报错了再把堆栈贴回去。

所以我们用 Rust 和 Tauri v2 从头写了 [SqlKit](/zh/products/sqlkit/)。它支持 macOS、Windows 和 Linux，一个桌面客户端连接你的各类 SQL 数据库（包括常见国产信创引擎），把顺手的日常 SQL 工作区、内置 AI Agent 和本地 MCP 桥接放在同一个应用里。它和 DocKit 属于同一套极客范（GEEKFUN）Data Studio 工具：DocKit 管 NoSQL，SqlKit 管 SQL。

## 为什么重做一个 SQL 客户端

对 DBeaver、DataGrip、Navicat 来说，现有的商业模式运转得很稳，没什么动力为了 AI 时代的工作方式去推翻十几年的老架构。

现在的编程智能体已经能自己读代码库、查报错、跑测试。查数据库其实也是同样短平快的循环：看 Schema、写查询、看执行计划或结果、改条件再跑一遍。如果 AI 只是一个拿不到实时元数据、也不能自己跑只读查询的聊天框，人还得夹在中间来回复制粘贴。

做 SqlKit 时，我们把 Agent 直接接进了客户端里的结构化工具、AST 写保护和连接权限上；同时让核心编辑器和表浏览保持轻量、本地优先，并按 Apache 2.0 协议开源。

## Agentic Data Studio 与查询页 AI 侧边栏

SqlKit 在[旗舰版](/zh/pricing)里提供了两个 AI 工作区，底层都是 `data-studio-agent`，填你自己的模型 Key 就能用。

Agentic Data Studio 是一个全屏工作区，覆盖 PostgreSQL、MySQL、SQL Server、SQLite、DuckDB、Oracle、达梦 DM8 及协议兼容引擎。一次会话可以同时挂几个已保存的连接，聊天记录存在本地 SQLite 里，按置顶、最近和归档分组，带上下文占用提示和自动压缩。你还可以分别写全局提示词和单连接业务说明，比如告诉它哪张表用 `deleted_at` 做软删除、金额按分存还是按元存。

在 Queries 页面里，点开右侧就能拉出 AI Assistant 侧边栏。它直接能看到你当前连着哪个库、选了哪个 Schema 以及编辑器里写到一半的 SQL，想解释语句、查报错或者改写慢查询，不用切出当前标签页。

直接用自然语言说你要查什么就行：

> "查一下这个季度营收前 10 的客户"

Agent 会先读实时 Schema，找到对应的表、字段和关联关系，按当前数据库方言写出 SQL 并跑出只读结果。把慢查询丢给它，它会顺着索引和执行计划改写 SQL，顺带指出瓶颈出在哪。

![SqlKit Agentic Data Studio 正在执行多步 Schema 与触发器检查，并在执行 INSERT 前停留在 Elevated Risk 确认卡片](/sqlkit-ai-approval-card.png)

### 五层安全防线

让 AI 连真实数据库，不能靠提示词祈祷它别删库，边界必须写死在代码里。Agentic Data Studio、查询页侧边栏和外部 MCP 客户端共用同一套五层校验：

1. 所有查询都用连接里保存的数据库账号去跑。账号本身是只读的，客户端怎么折腾也写不进去。
2. 每次工具调用都按默认拒绝链检查（`单连接策略 -> 系统默认策略 -> 拒绝`）。每个连接可以设成 `No Access`（对 AI 和 MCP 完全隐藏）、`Read`、`Read & Modify Data`、`Full Access`，或者按 Read、Create、Update、Delete、Manage 五类动作逐项选 `Custom`。
3. `sqlkit__execute_query` 执行前会先经过 `sqlparser` 做 AST 解析，挡住任何写语句，包括 `WITH ... UPDATE ... RETURNING *` 这种带写入的 CTE；Cassandra 和 ScyllaDB 由专门的 CQL 分类器把关。
4. 只读查询（`execute_query`）、写入（`execute_write`）、删除（`execute_delete`）、DDL（`execute_ddl`）和 DBA 管理拆成独立工具，各自对应不同权限。
5. 在 Ask 模式下，写入和高危语句会停在内联确认卡片上，把完整 SQL 摊出来，由你点 `Allow Once`、`Always Allow`、`Deny`、`Always Deny` 或 `Cancel`。数据库密码、SSH 私钥和 TLS 证书留在系统密钥链里，绝不会发给 LLM。

完整规则见 [AI 权限与安全指南](/zh/docs/sqlkit/ai-permissions)。

### 模型提供商自己选

SqlKit 不绑定任何 AI 厂商。AI 设置里内置了 20+ 种预设，包括 OpenAI、Anthropic、Google Gemini、DeepSeek、Grok、Mistral、Azure OpenAI、OpenRouter、Ollama、LM Studio，也可以填任意 OpenAI 兼容或 Anthropic 兼容接口。Key 只存在本地，每个提供商可以单独配 HTTP 代理；指向本地 Ollama 或 LM Studio 就能完全离线跑。

## 五层适配架构，覆盖你的所有 SQL 数据库

核心关系型引擎直接编译在 Rust 二进制里，平时连 PostgreSQL、MySQL、SQL Server、SQLite 或 ClickHouse 根本碰不到 JVM。需要连 Oracle、DuckDB、Snowflake、BigQuery、Databricks、Cassandra，或者达梦 DM8、人大金仓 KingbaseES 这类国产信创和企业级数据库时，SqlKit 会在 JRE & JDBC Drivers 设置里按需装好受管的 Eclipse Temurin JRE 25 并拉取验证过的 JDBC 驱动，不用自己满网找 JAR 包。

| 适配层 | 覆盖数据库 |
| --- | --- |
| 原生 Rust 驱动 | PostgreSQL、MySQL、SQL Server、SQLite、SQLCipher、ClickHouse（原生 HTTP） |
| PostgreSQL 协议兼容 | CockroachDB、Amazon Redshift、YugabyteDB、TimescaleDB、AlloyDB、Cloud SQL for PostgreSQL、Greenplum、QuestDB、CrateDB、Materialize、EnterpriseDB、Fujitsu Enterprise Postgres、GaussDB、openGauss、HighGo DB（瀚高）、Vastbase（海量）、GBase 8c、UXDB（优炫） |
| MySQL 协议兼容 | MariaDB、TiDB、OceanBase（MySQL 模式）、StarRocks、Apache Doris、SelectDB、PolarDB、TDSQL、GoldenDB、Databend、SingleStore、Manticore Search、Cloud SQL for MySQL |
| HTTP SQL 引擎 | Trino、Presto、rqlite、Turso（libSQL） |
| 按需 JDBC 桥接 | Oracle Database、DuckDB、Snowflake、Google BigQuery、Databricks SQL、IBM Db2、IBM Informix、SAP HANA、Teradata、Vertica、Exasol、Firebird、Apache Hive、Apache Kylin、H2、Apache Derby、InterSystems IRIS、Microsoft Access、Apache Cassandra、ScyllaDB、达梦 DM8、人大金仓 KingbaseES、OceanBase（Oracle 模式）、GBase 8a、虚谷 XuguDB、崖山 YashanDB、TDengine |

每种数据库配置各自带了默认端口、格式化方言和能力开关，界面只显示当前引擎真正支持的东西。比如连 Cassandra 或 ScyllaDB 时，Keyspace 会直接映射成 Schema，元数据从 `system_schema` 读，不支持的外键和视图节点自动隐藏。全部引擎的连接说明在[支持的数据库与 JDBC 驱动文档](/zh/docs/sqlkit/supported-databases)里。

![SqlKit 支持的 SQL 数据库列表，涵盖原生 Rust、协议兼容、HTTP SQL 与按需 JDBC 桥接](/sqlkit-database-list.png)

## SQL 编辑器与执行计划

在 Queries 里，每个连接会打开独立的工作区标签，各自保留对象树、选中的库、结果集、筛选条件和编辑历史。切来切去状态不会串，点执行之前看一眼工具栏就知道这条 SQL 要打到哪个库。

编辑器用的 Monaco，跟 VS Code 同源，会跟着浅色或深色主题切。自动补全覆盖 6 套方言（`sql`、`mysql`、`pgsql`、`mssql`、`plsql`、`sqlite`），按缓存的实时元数据提示库、Schema、表、字段、关键字、函数和类型。格式化覆盖 17 种 SQL 方言，快捷键是 `Shift+Option+F`（macOS）或 `Shift+Alt+F`（Windows/Linux）。

按 `Cmd+Enter`（macOS）或 `Ctrl+Enter`（Windows/Linux）可以跑选中片段或光标所在的单条语句，也能直接点行号旁的运行图标。字符级语句拆分能正确处理 PostgreSQL 的 `$$` 块和 CQL 批处理，多结果集可以从下拉框里切换。按 `Cmd/Ctrl + S` 可以把常用查询存成本地 `.sql` 文件，历史记录也都在本地，能按状态筛选、加星收藏，随时重新打开。

光标停在语句上按 `F6`（或右键点 Explain），不用框选就能跑 `EXPLAIN` 或 `EXPLAIN ANALYZE`。结果同时提供三个视图：标出总预估成本和最高开销节点的交互式 Tree View、平铺的 Summary Table，以及引擎原始输出的 Raw Output。

![SqlKit Queries 工作区展示 PostgreSQL 联表查询与可视化 EXPLAIN Tree 视图，高亮预估总成本与开销最高的 Sort 节点](/sqlkit-explain-tree.png)

## 浏览数据表、Schema 和 ER 图

双击左侧对象树里的任意一张表，就能看数据、列定义、索引、外键、触发器和完整 `CREATE` DDL，不用手敲查询。要建新表时，可视化建表弹窗支持拖拽排字段顺序、27 种常用 SQL 类型和主键默认值配置，边改边预览 `CREATE TABLE` 语句。

数据网格用了虚拟滚动，几万行翻起来也不卡。你可以跨列搜索、直接在过滤栏写 SQL `WHERE` 条件、用列筛选符（`=`、`!=`、`LIKE`、`>=`、`<=`、`BETWEEN`）、在专门的查看器里展开嵌套 JSON，还能带着主键校验做行内编辑、复制或批量删除。单表 `SELECT` 跑出来的结果集也会自动判断是否可编辑，改完直接保存，或者导出成 CSV、JSON、SQL。

![SqlKit 数据表浏览界面，展示虚拟滚动网格、SQL WHERE 筛选栏、字段类型和行操作](/sqlkit-data-view-table-ui.png)

旗舰版另外加了两个高频可视化工具。交互式 ER 图按数据库里的真实外键自动用 Dagre 排版，能拖拽表卡片、双指缩放平移、高亮关联表，双击卡片直接打开对应的表。Bulk Transfer 提供四步式导入导出向导，支持表、库和实例级导出，以及 CSV、JSONL、SQL、Excel（`.xlsx`）导入，带字段映射、`Skip` / `Replace` / `Upsert` / `Abort` 冲突策略、Dry Run 预检和后台任务管理。

![SqlKit 交互式 ER 图，直观呈现表结构、字段类型、主键与外键关联关系](/sqlkit-er-diagram-ui.png)

## 用本地 MCP 桥接连上编程工具

如果你平时写代码主要待在 Claude Code、OpenAI Codex、Cursor、Windsurf 或 OpenCode 里，打开 SqlKit 的本地 MCP Bridge（旗舰版），就能通过 [`@geek-fun/data-studio-mcp`](https://www.npmjs.com/package/@geek-fun/data-studio-mcp) 让这些工具直接查你保存好的数据库连接：

```bash
# Claude Code
claude mcp add --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp

# OpenAI Codex
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp
```

编程智能体调的是同一套 25 个按风险拆分的工具（`list_connections`、`describe_table`、`execute_query`、`explain_query`、`list_sessions`、`get_slow_queries` 以及受控写入和 DDL 工具），受同一份单连接权限约束，全程碰不到数据库密码。关掉 SqlKit 主窗口后，桥接服务还会留在菜单栏或系统托盘里继续跑。配置细节见 [MCP 桥接指南](/zh/docs/sqlkit/mcp-bridge) 或 [用 Data Studio Agent 将 Codex 接入数据库](/zh/blog/connect-codex-databases-mcp)。

## 安全连接、SSL 与 SSH 隧道

所有连接凭据都存在系统原生密钥链里（macOS Keychain、Windows Credential Manager、Linux Secret Service）。SqlKit 支持五种 SSL/TLS 模式（`disable` 到 `verify-full`）以及自定义 CA 和客户端证书，断线后由 Connection Guardian 自动重连（且不重放写语句），不收集任何遥测数据。

在旗舰版里，你可以保存可复用的 SSH 隧道配置，拖拽编排多跳跳板机链路，直接解析 `~/.ssh/config` 里的主机别名，串联系统 HTTP CONNECT 代理，支持密码、私钥、SSH Agent 和 Windows Pageant 认证。

![SqlKit 编辑连接对话框，展示 SSL/TLS 模式、SSH 隧道配置与单连接 AI 权限控制](/sqlkit-ssh-tunnel-ui.png)

## 与主流 SQL 客户端对比

| 维度 | SqlKit | DBeaver | DataGrip | Navicat |
| --- | --- | --- | --- | --- |
| 客户端架构 | 原生桌面（Rust + Tauri v2） | Java（Eclipse SWT） | JVM（IntelliJ） | 原生（C++） |
| 驱动运行时 | 原生 Rust 核心 + JDBC 按需安装 JRE 25 | 常驻 JVM（内置 JDBC） | 常驻 JVM（JDBC） | 原生 / 驱动混合 |
| 数据库覆盖 | 五层适配（关系型、云数仓、国产信创与 CQL） | 广泛（NoSQL/云数仓在付费版） | 主流 SQL 引擎 | 广泛（完整版需 Premium） |
| AI 与 MCP 能力 | 内置 Data Studio + 查询侧边栏 + 25 工具本地 MCP 与 AST 写保护（自带模型/Ollama，旗舰版） | 内置 AI 助手 + 付费版 / MCP 扩展 | JetBrains AI 付费插件 + IDE MCP/ACP | Navicat AI 助手（自带模型/Ollama） |
| 开源协议 | Apache 2.0 | Apache 2.0（社区版） | 闭源 | 闭源 |
| 价格与套装 | 社区版永久免费；旗舰版 USD 9.90/月 或 USD 99/年（同时覆盖 SqlKit + DocKit + Data Studio Agent） | 社区版免费 / 付费版（Lite、EE、Ultimate） | 非商用免费 / 商用订阅（AI 另计） | Lite 免费 / 商用订阅或买断 |

### 社区版与旗舰版

社区版按 Apache 2.0 协议永久免费，不限连接数。全部受支持的数据库配置、原生与按需安装的 JDBC 驱动、Monaco 编辑器、可视化 `EXPLAIN` 和 `EXPLAIN ANALYZE`、Schema 浏览、可视化建表与 DDL 查看、虚拟滚动表格和行编辑、保存的 `.sql` 文件、查询历史、CSV/JSON/SQL 导出、SSL/TLS 以及系统密钥链存储全都在里面。

极客范 Data Studio 旗舰版定价 USD 9.90/月 或 USD 99.00/年（带 7 天免费试用），一份订阅同时覆盖 SqlKit、DocKit 和 Data Studio Agent。在 SqlKit 里解锁 Agentic Data Studio、查询页 AI Assistant 侧边栏、本地 MCP Bridge 和权限编辑、交互式 ER 图、SSH 隧道与多跳链，以及 Bulk Transfer 批量传输。订阅期间发过的版本享有版本锁定保障，以后取消订阅也能继续在本地用。具体对比看[定价页](/zh/pricing)和[功能指南](/zh/docs/sqlkit/capabilities)。

## 快速开始

1. 去[下载 SqlKit](/zh/download#sqlkit)，选 macOS（Apple Silicon 或 Intel）、Windows 或 Linux 安装包。
2. 连上一个开发库（PostgreSQL、MySQL、SQL Server、Oracle、SQLite 或任意信创和数仓引擎），跑条 SQL，顺手按一下 `F6` 看看执行计划。
3. 想试 Agentic Data Studio、查询页侧边栏或者本地 MCP 桥接，开个 7 天旗舰版试用，填自己的 API Key 或连到本地 Ollama 就能直接用。

试完欢迎来 GitHub 提 Issue 聊聊，你连的是哪个库、在哪一步卡住了，Issue 和 PR 我们都会看。

- [SqlKit 产品介绍页](/zh/products/sqlkit/)
- [SqlKit 使用文档](/zh/docs/sqlkit/)
- [GitHub 仓库（Apache 2.0）](https://github.com/geek-fun/sqlkit)
- [配套 NoSQL 客户端：DocKit](/zh/products/dockit/)
