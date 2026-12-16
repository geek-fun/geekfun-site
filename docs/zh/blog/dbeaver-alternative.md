---
title: "用 SqlKit 替代 DBeaver 处理 SQLite，合适吗？"
description: "在 Mac 或 Windows 上用同一条 SQLite 查询对比 SqlKit 和 DBeaver 社区版。检查离线连接、驱动依赖、CSV 导出和免费版功能范围。"
date: 2026-12-16
summary: "换 SQL 客户端之前，先用五笔订单做个小测试。断网时能否打开本地文件？店名里有逗号，导出的 CSV 还能正确分成三列吗？"
tags: ["SqlKit", "SQLite", "DBeaver"]
cover:
  src: /sqlkit-sql-editor-ui.webp
  width: 3842
  height: 2306
  alt: "SqlKit 中的数据库对象树、SQL 编辑器和查询结果。"
---

# 用 SqlKit 替代 DBeaver 处理 SQLite，合适吗？

在 Mac 或 Windows 上，打开本地 SQLite 文件、执行 SQL、导出查询结果，用免费的 SqlKit 社区版就够了。安装包里已经有 SQLite 驱动。如果平时要用特定的 JDBC 驱动，或是经常复用保存好的导出配置，建议先保留 DBeaver 社区版，等常用的操作都在 SqlKit 里试过再换。

我们是 SqlKit 的开发团队 GEEKFUN，下面这条查询用两套 SQLite 驱动都跑过。桌面端的操作步骤参考了两个项目各自的文档，这次没测启动速度和内存占用。

## 换客户端会影响哪些操作？

| 任务 | SqlKit 社区版 | DBeaver 社区版 |
| --- | --- | --- |
| 打开本地 SQLite 文件 | 内置 [SQLite 驱动](/zh/docs/sqlkit/sqlite-gui-client#sqlite)，无需为 SQLite 配置 Java。 | 选择 [SQLite 驱动和文件路径](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/)。如果提示下载驱动，请在断网前完成。 |
| 离线使用 | 数据文件和 SQLite 引擎都在本机。其他[连接类型](/zh/docs/sqlkit/supported-databases)可能需要 Java 运行时和 JDBC 驱动。 | [桌面安装包](https://dbeaver.io/download/)包含 Java。可在 **Driver Manager → Libraries** 中检查[驱动文件](https://dbeaver.com/docs/dbeaver/Driver-Manager/)。 |
| 导出 CSV | 在[查询结果工具栏](/zh/docs/sqlkit/query-editor#browse-and-export-data)导出，受编辑器行数上限影响。批量传输需要旗舰版。 | 使用[导出向导](https://dbeaver.com/docs/dbeaver/Data-export/)，留意是否只选中了部分行，或者只导出了已加载的数据。 |

用 [SqlKit](https://github.com/geek-fun/sqlkit) 和 [DBeaver 社区版](https://dbeaver.io/about/) 的免费功能就能做完这个例子。两个项目都按 Apache 2.0 许可发布源码。SqlKit 的 SSH 隧道、ER 图、批量传输、AI 工具和 MCP 桥接需要[旗舰版](/zh/docs/sqlkit/capabilities)。

## 对同一份文件运行同一条查询

准备一个未加密的 SQLite 文件。可以先关闭数据库再复制一份，也可以在 SqlKit 里新建空库。五笔订单只在这条语句执行期间存在，查询不会读取或修改已有的表。

1. 在 **SqlKit** 中打开**连接 → 新建连接 → SQLite**，选择文件，保存后双击连接进入查询页。
2. 在 **DBeaver** 中新建 SQLite 连接，在 **Path** 中选择同一文件，打开这个连接的 SQL 编辑器。
3. 复制下面的语句，或<a href="/examples/sqlite-sales.sql" download>下载 SQL 文件</a>，在两个编辑器中分别执行完整语句。

<<< @/public/examples/sqlite-sales.sql

五笔订单里有一笔已退款，一笔已取消。剩下三笔已付款的订单按渠道汇总后，应该得到两行结果。

| channel | paid_orders | paid_cents |
| --- | ---: | ---: |
| Store, East | 2 | 1300 |
| Web | 1 | 1200 |

我们在 macOS 上分别用 rusqlite 0.43.0（内置 SQLite 3.54.1）和 Xerial SQLite JDBC 3.51.3.0（SQLite 3.51.3）打开同一份文件，执行这条查询。两套驱动返回的两行数据和顺序都一样。我们只测了驱动，导出 CSV 时还得在各自的桌面客户端里核对设置。

## 先检查店名中的逗号

导出这两行数据时保留列名，用逗号分隔各列，给含逗号的字段加上双引号。用文本编辑器打开 CSV，看看双引号有没有把整个店名 "Store, East" 括起来。

```csv
channel,paid_orders,paid_cents
"Store, East",2,1300
Web,1,1200
```

如果电子表格把店名拆成了两列，检查导入时的分隔符和引号设置。如果只导出了一行数据，先取消选区，再检查结果行数上限。两份文件的换行符和引号用法可以不同，每条记录都应该能读出三个字段。

迁移日常报表前，用平时的驱动再试一次，数据量也尽量接近平时的报表。对于依赖定时传输或自定义驱动的任务，先让原来的任务继续跑，等新流程能稳定生成相同的结果再切换。

[下载 SqlKit](/zh/download#sqlkit) · [检查 SQLite 文件设置](/zh/docs/sqlkit/sqlite-gui-client) · [了解批量传输](/zh/docs/sqlkit/import-export)
