---
title: "介绍 SqlKit - 面向所有 SQL 数据库的开源 Agentic SQL 桌面客户端"
description: "SqlKit 是一款轻量、开源的原生 SQL 桌面客户端，一个工具连接各类关系型数据库、云数仓与国产信创引擎，提供智能 SQL 编辑、可视化执行计划、Agentic Data Studio 与本地 MCP 桥接。"
date: 2026-12-02
summary: "一款轻量、开源的原生 SQL 桌面客户端，一个工具连接你的所有 SQL 数据库，提供智能 SQL 编辑、可视化执行计划、Agentic Data Studio 和本地 MCP 桥接。"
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

[SqlKit](/zh/products/sqlkit/) 是一款轻量、开源的桌面 SQL 客户端，支持 macOS、Windows 和 Linux，和我们的 NoSQL 客户端 [DocKit](/zh/products/dockit/) 一起覆盖日常数据工作：

- 一个应用连上你的各类 SQL 数据库（PostgreSQL、MySQL、SQL Server、SQLite、ClickHouse、Oracle、DuckDB、Snowflake、BigQuery、Databricks、Cassandra 以及达梦 DM8、人大金仓 KingbaseES 等），不用手动折腾环境配置。
- 每个连接都有独立的标签页、对象树、实时自动补全、格式化、本地 `.sql` 保存文件，以及支持搜索、收藏和一键重跑的查询历史。
- 按 `F6` 查看可视化 `EXPLAIN` 和 `EXPLAIN ANALYZE` 执行计划树，在结果表格里直接筛选和行内改数据，也能用交互式 ER 图梳理表关系，或通过向导批量导入导出 CSV、JSONL、SQL 和 Excel。
- 支持 SSL/TLS 加密连接以及可复用的单跳与多跳 SSH 隧道，可直接读取 `~/.ssh/config` 并串联系统 HTTP 代理。
- 用 Agentic Data Studio 或查询页 AI 侧边栏，以自然语言查表结构、写 SQL 和排查慢查询；支持自带模型 Key 或本地 Ollama，并可配置全局与单连接 LLM 上下文提示词、实时上下文占用监控和自动压缩。
- 通过本地 MCP 桥接让 Claude Code、Codex、Cursor 等编程 Agent 查询已保存的数据库，按单连接细粒度权限（`read`、`create`、`update`、`delete`、`manage`）管控，破坏性操作前需人工确认。
- 连接配置、模型 Key 和对话记录都保存在本地设备，不收集任何使用遥测数据。

## 为什么重做一个 SQL 客户端

当初写 [DocKit](/zh/products/dockit/) 的想法很简单：想要一个打开很快的桌面客户端，查 Elasticsearch、看 DynamoDB 表或者跑一条 MongoDB 查询，不用每次等网页工具加载。到了 SQL 这边，日常折腾一点不少，而且引擎更多。上午还在查 PostgreSQL 的分区表，下午要切去 MySQL 跑报表、打开测试留下的 SQLite 文件，或者排查 Oracle、ClickHouse 和达梦里的一条慢查询，光记清哪个标签页连着哪个库就够烦了。

DBeaver、DataGrip、Navicat 都是成熟产品，各有各的忠实用户，现有商业模式也运转得很稳，没什么动力为了 AI 工作流去推翻十几年的老架构。多年堆功能下来，软件越来越重，菜单藏得越来越深，AI 也大多是后来贴在侧边栏里的聊天框：问完一句，还是要自己复制 SQL、贴进编辑器、手动跑一遍，报错了再把堆栈贴回去。

现在的编程 Agent 已经能自己读代码库、查报错、跑测试。查数据库同样是短平快的循环：看 Schema、写查询、看执行计划或结果、改条件再跑一遍。所以我们从头写了 SqlKit，让 Agent 直接通过结构化工具读实时元数据，同时由 AST 写保护和单连接权限兜住边界，日常的 SQL 编辑器和表浏览依然保持轻量、本地运行。

## Agentic Data Studio 与查询页 AI 侧边栏

SqlKit 内置了两个 AI 工作区，底层都是 `data-studio-agent`，填你自己的模型 Key 就能用。

Agentic Data Studio 是一个全屏工作区，覆盖 PostgreSQL、MySQL、SQL Server、SQLite、DuckDB、Oracle、达梦 DM8 及协议兼容引擎。一次会话可以同时挂几个已保存的连接，聊天记录存在本地 SQLite 里，按置顶、最近和归档分组（支持自定义归档保留周期），也能分别为 Data Studio 和查询页侧边栏指定默认模型。

在 LLM 上下文设置方面，你可以同时配置全局系统提示词和单连接业务上下文，比如告诉模型哪张表用 `deleted_at` 做软删除、金额按分还是按元存、租户字段叫什么；单连接上下文不仅在 Data Studio 挂库时自动注入，也会随 MCP 连接元数据一起透传给外部编程 Agent。底部上下文指示器会实时显示 Token 占用与容量（支持按提供商自定义上下文窗口大小），接近阈值时自动压缩，也支持随时一键手动压缩。

在 Queries 页面里，点开右侧就能拉出 AI Assistant 侧边栏，适用于任意已连接引擎。它直接能看到你当前连着哪个库、选了哪个 Schema 以及编辑器里写到一半的 SQL，想解释语句、查报错或者改写慢查询，不用切出当前标签页。

直接用自然语言说你要查什么就行：

> "查一下这个季度营收前 10 的客户"

Agent 会先读实时 Schema，找到对应的表、字段和关联关系，按当前数据库方言写出 SQL 并跑出只读结果。把慢查询丢给它，它会顺着索引和执行计划改写 SQL，顺带指出瓶颈出在哪。

![SqlKit Agentic Data Studio 回答自然语言营收问题：并行调用只读 SQLite 查询工具，直接返回汇总结果表与生成的 SQL 语句](/blog/introducing-sqlkit/sqlkit-data-studio-query.png)

### 五层安全防线

手写 SQL 或 NoSQL 查询语句很枯燥，但直接把数据库权限交给编程 Agent 又让人心里发怵：凭据泄露，或者未经确认就静默执行的破坏性查询，都很容易造成严重损失。生产库的安全不能靠提示词祈祷，SqlKit 和 DocKit 把边界直接写死在代码里。无论是 Agentic Data Studio、查询页 AI 侧边栏，还是外部 MCP 客户端发出的调用，在真正触达数据库前，都要先通过同一套默认拒绝的五层校验管道。

![SqlKit 五层 AI 安全防线架构图：覆盖 Data Studio、SqlKit 与 DocKit 侧边栏及 MCP 客户端，包含工具拆分、默认拒绝策略链、sqlparser AST 与 CQL 写拦截、Ask 人工审批卡、数据库最小权限兜底与本地凭据隔离](/blog/introducing-sqlkit/sqlkit-five-layer-safety-zh.png)

这套数据库工具从零设计，每个工具都有明确的风险等级，并配合按五类操作（`read`、`create`、`update`、`delete`、`manage`）划分的单连接细粒度权限与快捷预设（`Inherit`、`No access`、`Read only`、`Read & write data`、`Full access`、`Custom`）。比如可以直接禁止生产库上的所有删除操作，避免误删线上数据，也可以在单次会话里进一步收窄权限。人工审批始终留在 Agent 循环里（破坏性操作在任何模式下都必须确认，且审批不能越过已拒绝的连接策略），破坏性操作不会在后台静默发生。和很多开发者一样，我们相信 AGI 终有一天能接管整套系统与服务，但在那之前，当 Agent 接触真实数据库时，依然需要像 DocKit 和 SqlKit 这样的数据库 Harness 作为护栏。

完整的权限矩阵与审批模式见 [AI 权限与安全指南](/zh/docs/sqlkit/ai-permissions)。

### 模型提供商自己选

SqlKit 不绑定任何 AI 厂商。AI 设置里内置了 22 种预设，包括 OpenAI、Anthropic、Google Gemini、DeepSeek、Grok、Mistral、Azure OpenAI、OpenRouter、Ollama、LM Studio 等，也可以填任意 OpenAI 兼容或 Anthropic 兼容接口。Key 只保存在本地设备，每个提供商支持单独配置 HTTP 代理和实时拉取模型列表；指向本地 Ollama 或 LM Studio 就能完全离线跑。

## 用本地 MCP 桥接连上编程工具

如果你平时写代码主要待在 Claude Code、OpenAI Codex、Cursor、Windsurf 或 OpenCode 里，打开 SqlKit 的本地 MCP Bridge，就能通过 [`@geek-fun/data-studio-mcp`](https://www.npmjs.com/package/@geek-fun/data-studio-mcp) 让这些工具直接查你保存好的数据库连接：

```bash
# Claude Code
claude mcp add --transport stdio data-studio -- npx -y @geek-fun/data-studio-mcp

# OpenAI Codex
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp
```

编程 Agent 调的是同一套 25 个按风险拆分的工具（`list_connections`、`describe_table`、`execute_query`、`explain_query`、`list_sessions`、`get_slow_queries` 以及受控写入和 DDL 工具），同时支持实时 Schema 资源、内置提示词（`explore-database`、`inspect-table`、`debug-query`）和 `--readonly` 只读开关，全程受同一份单连接权限约束且碰不到数据库密码。设置页会显示当前在线的 MCP 客户端，关掉 SqlKit 主窗口后，桥接服务还会留在菜单栏或系统托盘里继续跑。配置细节见 [MCP 桥接指南](/zh/docs/sqlkit/mcp-bridge) 或 [用 Data Studio Agent 将 Codex 接入数据库](/zh/blog/connect-codex-databases-mcp)。

## 简洁架构，广泛兼容各类 SQL 数据库

核心关系型引擎直接编译在 Rust 二进制里，平时连 PostgreSQL、MySQL、SQL Server、SQLite 或 ClickHouse 根本碰不到 JVM，协议兼容引擎和 HTTP SQL 引擎也直接复用原生 Rust 适配器。需要连 Oracle、DuckDB、Snowflake、BigQuery、Databricks、Cassandra，或者达梦 DM8、人大金仓 KingbaseES 这类国产信创和企业级数据库时，SqlKit 会在 JRE & JDBC Drivers 设置里按需装好受管的 Eclipse Temurin JRE 25 并拉取验证过的 JDBC 驱动，不用自己满网找 JAR 包。

![SqlKit 五层适配架构图：左侧零 Java 原生 Rust 运行时覆盖核心引擎、PG/MySQL 协议兼容与 HTTP SQL，右侧按需受管 JRE 25 JDBC 桥接覆盖企业级、国产信创、云数仓与 CQL 引擎](/blog/introducing-sqlkit/sqlkit-adapter-architecture-zh.png)

每种数据库配置各自带了默认端口、格式化方言和能力开关，界面只显示当前引擎真正支持的功能。比如连 Cassandra 或 ScyllaDB 时，Keyspace 会直接映射成 Schema，元数据从 `system_schema` 读，不支持的外键和视图节点自动隐藏。全部引擎的连接说明在[支持的数据库与 JDBC 驱动文档](/zh/docs/sqlkit/supported-databases)里。

## SQL 编辑器与执行计划

在 Queries 里，每个连接会打开独立的工作区标签，各自保留对象树、选中的库、结果集、筛选条件和编辑历史。切来切去状态不会串，点执行之前看一眼工具栏就知道这条 SQL 要打到哪个库。

编辑器用的 Monaco，跟 VS Code 同源，会跟着浅色、深色或系统主题切，界面支持 7 种语言。自动补全覆盖 6 套方言（`sql`、`mysql`、`pgsql`、`mssql`、`plsql`、`sqlite`），按缓存的实时元数据提示库、Schema、表、字段、关键字、函数和类型。格式化覆盖 18 种 SQL 方言，快捷键是 `Shift+Option+F`（macOS）或 `Shift+Alt+F`（Windows/Linux）。

按 `Cmd+Enter`（macOS）或 `Ctrl+Enter`（Windows/Linux）可以跑选中片段或光标所在的单条语句，也能直接点行号旁的运行图标。语句拆分器能正确处理 PostgreSQL 的 `$$` 块和 CQL 批处理，多结果集可以从下拉框里切换。按 `Cmd/Ctrl + S` 可以把常用查询存成磁盘上的 `.sql` 文件（支持重命名、切换归属连接和在访达/资源管理器中打开）。独立的查询历史页会在本地保留最近 500 条记录（加星收藏的记录不会被自动清理），支持按 SQL、连接和库名全文搜索、按成功或失败状态筛选、查看耗时、仅清理非收藏记录，以及一键在新标签页重新运行。

光标停在语句上按 `F6`（或右键点 Explain），不用框选就能跑 `EXPLAIN` 或 `EXPLAIN ANALYZE`。结果同时提供三个视图：标出总预估成本和最高开销节点的交互式 Tree View、平铺的 Summary Table，以及引擎原始输出的 Raw Output。

![SqlKit Queries 工作区展示 PostgreSQL 联表查询与可视化 EXPLAIN Tree 视图，高亮预估总成本与开销最高的 Sort 节点](/sqlkit-explain-tree.png)

## 浏览数据表、Schema 和 ER 图

双击左侧对象树里的任意一张表，就能看数据、列定义、索引、外键、触发器和完整 `CREATE` DDL，不用手敲查询。要建新表时，可视化建表弹窗支持调整字段顺序、27 种常用 SQL 类型和主键默认值配置，边改边预览 `CREATE TABLE` 语句。

数据网格用了虚拟滚动，几万行翻起来也不卡。你可以跨列搜索、直接在过滤栏写 SQL `WHERE` 条件、用列筛选符（`=`、`!=`、`LIKE`、`>=`、`<=`、`BETWEEN`）、在专门的查看器里展开嵌套 JSON，还能带着主键校验做行内编辑、复制或批量删除。单表 `SELECT` 跑出来的结果集也会自动判断是否可编辑，改完直接保存，或者导出成 CSV、JSON、SQL。

![SqlKit 数据表浏览界面，展示虚拟滚动网格、SQL WHERE 筛选栏、字段类型和行操作](/sqlkit-data-view-table-ui.png)

针对表关系梳理和批量数据流转，SqlKit 还内置了两个可视化工具。交互式 ER 图按数据库里的真实外键自动用 Dagre 排版，支持 Schema 筛选、搜表、长字段列表折叠展开、拖拽排表卡片、画布平移和双指缩放、一键适配屏幕与重置布局、高亮关联表，以及双击卡片直接打开对应的表。Bulk Transfer 提供分步式导出（2 步）和导入（3 步）向导，支持表、库和实例级导出，以及 CSV、JSONL、SQL、Excel（`.xlsx`）导入，带格式与编码自动识别、10 行数据预览、字段映射、`Skip` / `Replace` / `Upsert` / `Abort` 冲突策略、Dry Run 预检和后台任务管理。

![SqlKit 交互式 ER 图，直观呈现表结构、字段类型、主键与外键关联关系](/sqlkit-er-diagram-ui.png)

## 安全连接、SSL 与 SSH 隧道

连接配置、数据库凭据和模型 Key 都保存在本地设备，不收集任何使用遥测数据。SqlKit 支持五种 SSL/TLS 模式（`disable` 到 `verify-full`）以及自定义 CA 和客户端证书；Connection Guardian 会在后台持续监测连接健康度，断线后按指数退避自动重连、跟踪连接质量评分，并在重连后对读表操作重试一次而不重放写语句。

面对内网与跳板机环境，你可以保存可复用的 SSH 隧道配置，拖拽编排多跳跳板机链路并实时预览链路路径，直接解析 `~/.ssh/config` 里的主机别名，把第一跳串联到系统 HTTP CONNECT 代理，支持密码、带口令私钥、Unix SSH Agent 和 Windows Pageant 认证，并带隧道保活与断线自动重连。

![SqlKit 编辑连接对话框，展示 SSL/TLS 模式、SSH 隧道配置与单连接 AI 权限控制](/sqlkit-ssh-tunnel-ui.png)

## 与主流 SQL 客户端对比

| 维度 | SqlKit | DBeaver | DataGrip | Navicat |
| --- | --- | --- | --- | --- |
| 客户端架构 | 原生桌面（Rust + Tauri v2） | Java（Eclipse SWT） | JVM（IntelliJ） | 原生（C++） |
| 驱动运行时 | 原生 Rust 核心 + JDBC 按需安装 JRE 25 | 常驻 JVM（内置 JDBC） | 常驻 JVM（JDBC） | 原生 / 驱动混合 |
| 数据库覆盖 | 五层适配（关系型、云数仓、国产信创与 CQL） | 广泛（SQL、NoSQL 与云数仓） | 主流 SQL 引擎 | 广泛 |
| AI 与 MCP 能力 | 内置 Data Studio + 查询侧边栏 + 25 工具本地 MCP 与 AST 写保护（自带模型/Ollama） | 内置 AI 助手 + MCP 扩展 | JetBrains AI 插件 + IDE MCP/ACP | Navicat AI 助手（自带模型/Ollama） |
| 开源协议 | Apache 2.0 | Apache 2.0（开源核心） | 闭源 | 闭源 |

## 快速开始

1. 去[下载 SqlKit](/zh/download#sqlkit)，选 macOS（Apple Silicon 或 Intel）、Windows 或 Linux 安装包。
2. 连上一个开发库（PostgreSQL、MySQL、SQL Server、Oracle、SQLite 或任意信创和数仓引擎），跑条 SQL，顺手按一下 `F6` 看看执行计划。
3. 填上自己的 API Key 或连到本地 Ollama，试试 Agentic Data Studio、查询页侧边栏和本地 MCP 桥接。

试完欢迎来 GitHub 提 Issue 聊聊，你连的是哪个库、在哪一步卡住了，Issue 和 PR 我们都会看。

- [SqlKit 产品介绍页](/zh/products/sqlkit/)
- [SqlKit 使用文档](/zh/docs/sqlkit/)
- [GitHub 仓库（Apache 2.0）](https://github.com/geek-fun/sqlkit)
- [配套 NoSQL 客户端：DocKit](/zh/products/dockit/)
