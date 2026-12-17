---
title: "用惯了 DBeaver，值得换成 SqlKit 吗？"
description: "用 PostgreSQL、MySQL 或 SQL Server，值得从 DBeaver 换到 SqlKit 吗？对比驱动支持、Mac 启动速度和内存实测、SQL 编辑器、AI 助手、MCP 和订阅价格。"
date: 2026-12-17
summary: "如果你平时用 PostgreSQL 或 MySQL 查数据、跑报表，SqlKit 会是个更轻量的选择。在同一台 Mac 上，SqlKit 打开首个窗口只用了 0.35 秒，空闲时的内存占用约为 DBeaver 的三分之一。"
tags: ["SqlKit", "DBeaver", "SQL", "MCP"]
cover:
  src: /blog/covers/dbeaver-alternative.webp
  thumbnail: /blog/covers/dbeaver-alternative-thumb.webp
  width: 1200
  height: 675
  alt: "键盘上的方向键从米白色的 DBeaver 社区版键帽指向蓝色的 SqlKit 键帽。"
---

# 用惯了 DBeaver，值得换成 SqlKit 吗？

假设你在 PostgreSQL 里查到一笔订单，要去 MySQL 核对扣款。在 SqlKit 里，切到收款库查完再回来，订单列表还停在刚才那一行。

SqlKit 是我们极客范团队开发的开源桌面 SQL 客户端，支持 macOS、Windows 和 Linux。装好免费的 [SqlKit 社区版](/zh/download#sqlkit)就能直连这两个库，SQL Server 和 ClickHouse 的驱动也都自带。

用 DBeaver 的官方驱动连接 MongoDB 或 DynamoDB，需要付费订阅。我们为 NoSQL 单独做了 [DocKit](/zh/download#dockit)，**社区版永久免费，两种数据库都能查**。需要 AI 助手和 MCP 时，[SqlKit 和 DocKit 共用一份 Ultimate 订阅](#plans)，两款合计每年 99 美元。

## SqlKit 和 DBeaver 有哪些区别？

我们在同一台 M5 Mac 上测试了 SqlKit 1.1.0 和 DBeaver 社区版 26.3.0。需要付费的功能，表里标出了最低订阅档位。

<div class="report-table">

| 对比项 | SqlKit | DBeaver |
| --- | --- | --- |
| DMG 下载包 | **48.8 MB** | 120 MB |
| 窗口出现 | 0.35 秒 | 2.76 秒 |
| 空闲内存 | 164.1 MiB | 490.3 MiB |
| PostgreSQL | 原生驱动 | JDBC |
| MySQL | 原生驱动 | JDBC |
| SQL Server | 原生驱动 | JDBC |
| 导出 CSV | 免费 | 免费 |
| SSH 隧道 | Ultimate | 免费 |
| 基础 AI 对话 | Ultimate | 免费 |
| 本地 MCP | Ultimate | Lite |
| MongoDB、DynamoDB | 免费 (DocKit) | Lite |

</div>

## 数据库支持和 JDBC 驱动 {#database-support}

在 SqlKit 社区版里新建连接，可以选 [68 种连接配置](/zh/docs/sqlkit/supported-databases)。其中 [PostgreSQL](/zh/docs/sqlkit/postgresql-gui-client)、[MySQL](/zh/docs/sqlkit/mysql-gui-client)、[SQL Server](/zh/docs/sqlkit/sql-server-gui-client)、ClickHouse、SQLite 和 SQLCipher 都用内置的 Rust 驱动，不用装 Java。

<figure class="report-figure">
  <a href="/blog/introducing-sqlkit/sqlkit-adapter-architecture-zh.png" target="_blank" rel="noopener">
    <img src="/blog/introducing-sqlkit/sqlkit-adapter-architecture-zh.png" width="2400" height="1360" loading="lazy" decoding="async" alt="SqlKit 的连接方式包括原生 Rust 驱动、兼容协议、HTTP SQL 和 JDBC 桥接。" />
  </a>
  <figcaption>Oracle 和 Snowflake 走 JDBC 桥接。第一次连接时，SqlKit 可以按需下载 Java 运行环境和驱动。</figcaption>
</figure>

要用厂商提供的 JAR，DBeaver 更方便。在[驱动管理器](https://dbeaver.com/docs/dbeaver/Driver-Manager/)里选中本地文件就行。[SqlKit 的 JDBC 设置](/zh/docs/sqlkit/supported-databases#jdbc-manager)支持安装和更新目录里的驱动，暂时不能导入自己的 JAR。

每天都要经过跳板机连内网的话，还得算一下费用。DBeaver 社区版就能建 [SSH 隧道](https://dbeaver.com/docs/dbeaver/SSH-Configuration/)。SqlKit 的 [SSH 隧道、交互式 ER 图和批量迁移](/zh/docs/sqlkit/capabilities#requirements)需要 Ultimate。

## Mac 上的体积和性能实测

[SqlKit 1.1.0 的通用版 DMG](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) 同时包含 Intel 和 Apple Silicon 两个版本，下载包仍比 [DBeaver 社区版 26.3.0 的 Apple Silicon 版](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0)小约 **59%**。表里沿用 GitHub 显示的下载大小，比例按两个文件的实际字节数计算。

临时查一笔订单，我们最在意的是点开应用要等多久。各测五次，首个窗口出现的中位时间是 **SqlKit 0.35 秒，DBeaver 2.76 秒**。

习惯把客户端开一整天的话，空闲内存占用更值得看。两边都没连数据库时，SqlKit 占用 164.1 MiB，DBeaver 占用 490.3 MiB。这次没有比较 SQL 在服务器上的执行速度。

<details>
<summary>查看测试环境和十次启动记录</summary>

我们在 2026 年 12 月 17 日用同一台 Mac 测了两款应用，配置是 Apple M5、32 GiB 内存，系统是 macOS 27.2.1。两边都提前完成了首次设置，各存了一个 SQLite 连接。启动时没有连接数据库，也没有查询在跑。

每款应用先预热一次，不计入成绩。接着测五轮，每轮交换启动顺序。上表的启动时间和内存占用分别取各自五次测量的中位数。可以下载<a href="/examples/macos-launch.csv" download>十次启动记录</a>查看原始数据。

从向 macOS 发出启动请求开始，我们大约每 20 毫秒检查一次屏幕。第一个尺寸不小于 800 × 450 点的普通窗口出现时停止计时。再等 12 秒，把 macOS 归到同一资源组里的应用主进程和辅助进程占用的物理内存加起来，WebKit 进程也算在内。

窗口出现时，应用可能还在加载。至于多久能开始输入、大量查询结果要多久才能显示，以及运行查询时占用多少内存，这次都没测。

</details>

## 在不同连接和查询之间切换 {#what-changes-when-you-switch}

DBeaver 会把保存的脚本放在项目的 Scripts 文件夹里。有人问起上季度的报表，从 Project Explorer 里找到它，就能在 [SQL 编辑器](https://dbeaver.com/docs/dbeaver/SQL-Editor/)里和这季度的脚本一起打开。

在 SqlKit 里，每个连接都有自己的标签页。运行 SQL 前，抬眼看一下工具栏就知道要查哪个库。切回原来的连接，筛选条件和滚动位置都还在。

我们很喜欢切换查询时的一个小细节。同一个连接里，左边的库表列表和上方的工具栏留在原位，SQL 和对应的结果一起淡入。

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="在 SqlKit 的五个查询标签页之间切换，时长 9 秒">
    <a href="/blog/sqlite/query-tabs.mp4">在 SqlKit 的五个查询标签页之间切换，时长 9 秒</a>
  </video>
  <figcaption>这 9 秒录的是在 SqlKit 1.1.0 里切换五个标签页的过程。录制前，查询结果都已加载。</figcaption>
</figure>

## 写 SQL 和查看结果 {#sql-editor}

### 在 PostgreSQL 里看执行计划

两款客户端的免费版都能查看 PostgreSQL 和 MySQL 的执行计划。假设你想查金额最高的 20 笔已完成订单。SQL 最后写着 `LIMIT 20`，数据库读够 20 行就能停吗？

在 SqlKit 里按 **F6**，查询下方就会打开[执行计划树](/zh/docs/sqlkit/query-editor#explain-plans)。从顶上的 Limit 往下看，PostgreSQL 要先算出每笔订单的总额，排好序，才能取前 20 笔。

<figure class="report-figure">
  <a href="/sqlkit-explain-tree.png" target="_blank" rel="noopener">
    <img src="/sqlkit-explain-tree.png" width="3842" height="2306" loading="lazy" decoding="async" alt="SqlKit 展示 PostgreSQL 的执行计划，Limit 下方依次是排序、聚合和关联，底部列出按月分区的订单表。" />
  </a>
  <figcaption>看底部的分区名。如果本来只想查 3 月的订单，却发现计划里还有 1 月和 2 月，就值得回头看一眼日期条件。</figcaption>
</figure>

图里显示的是预估成本。要看实际耗时，可以用 `EXPLAIN ANALYZE`，它会执行这条语句。

换到 MySQL，SqlKit 用 `EXPLAIN FORMAT=JSON` 获取计划。两款免费版的区别在 SQL Server 上更明显。SqlKit 社区版可以通过 `SET SHOWPLAN_TEXT ON` 查看预估执行计划，[DBeaver 查看 SQL Server 执行计划](https://dbeaver.com/docs/dbeaver/Query-Execution-Plan/)需要付费版。

### 同一份报表，在两个编辑器里怎么看？ {#run-the-same-query-in-both-clients}

我们把一家相机店的模拟订单做成了一份 SQLite 文件，下载后就能在两边跑同一条查询，省得搭服务器。下面两张图是同一份 11 月销售月报，每行是一家店一天的汇总。

> 想对照两款客户端的操作，下载 <a href="/examples/sales.sqlite" download>SQLite 样本库</a>和<a href="/examples/sqlite-sales.sql" download>月报 SQL</a> 就够了。<a href="/examples/november-close.zip" download>完整案例包（ZIP）</a>里还有算错金额的原始查询和几份 CSV。解压后在目录里运行 `python3 check-close.py` 即可核对。

SqlKit 内置 [SQLite 驱动](/zh/docs/sqlkit/sqlite-gui-client#sqlite)。点「连接 → 新建连接 → SQLite → 文件 → 打开」，选中样本库，测试并保存连接，再新建查询。我们在 DBeaver 的新工作区里第一次建 [SQLite 连接](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/)时，软件提示要下载 Xerial JDBC 驱动。准备离线用的话，趁有网先连一次。

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-report.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 左侧列出七张 SQLite 表，右侧是 11 月销售对账查询，下方显示 360 行结果中的前 100 行。" />
  </a>
  <figcaption>SqlKit 先显示 360 行结果里的前 100 行。第一行是 11 月 1 日的「Store, East」，16 笔已付款订单，净销售额 2,232.44 美元。</figcaption>
</figure>

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver 社区版运行修正后的 11 月月报，结果区显示 11 月 1 日各店数据，初次加载 200 行。" />
  </a>
  <figcaption>DBeaver 里同一家店也是 16 笔，净额为 223,244 美分。按这次的设置，结果区每次加载 200 行。</figcaption>
</figure>

### 导出 CSV 时，选哪一项？ {#check-the-comma-before-you-migrate}

我们逐行比对了 <a href="/examples/sqlkit-november.csv" download>SqlKit 导出的 CSV</a> 和 <a href="/examples/dbeaver-november.csv" download>DBeaver 导出的 CSV</a>。两份文件各有 360 行，每行 6 个字段，全部一致。SqlKit 点一次导出就拿到了全部四页。DBeaver 可以选择重新查询，也能只导出已加载的行。

我们在 DBeaver 里试了一次「Use fetched rows」。当时结果区刚加载完 200 行，<a href="/examples/dbeaver-fetched.csv" download>导出的文件</a>就停在了 11 月 17 日的 Central 店。前 200 行全对，只抽查开头几行，看不出后面少了 160 行。

<details>
<summary>展开查看导出设置和文件核对方法</summary>

在 [SqlKit 的结果工具栏](/zh/docs/sqlkit/query-editor#browse-and-export-data)点「导出 CSV」。我们这次每页显示 100 行，导出来的文件里四页都有。别忘了检查 SQL 和客户端设置里有没有限制查询行数。

在 [DBeaver 导出向导](https://dbeaver.com/docs/dbeaver/Data-export/)里选「Export data → CSV → Query the database」。这个选项会重新执行查询。样本库里的数据不会变，线上库在两次查询之间可能又进了新订单。

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver 的数据提取设置选中 Use fetched rows，未勾选仅导出所选行或列。" />
  </a>
  <figcaption>要复现只导出 200 行的情况，在结果区刚加载完前 200 行时，选 Use fetched rows。</figcaption>
</figure>

保留表头，用逗号分隔，编码选 UTF-8。第一家店的名字里就有个逗号，读回 CSV 时，整个店名应该还在同一个字段里。再看看 `Café Market` 的重音符号还在不在。

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

在解压目录里运行 `python3 check-close.py`，就能离线核对两份完整的导出文件和那份 200 行的样本，无需订阅 AI 服务。

</details>

## DBeaver AI Chat 和 SqlKit Data Studio {#ai-assistance}

DBeaver 社区版的 [AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/) 能回答数据库相关的问题，也能接 Ollama。要在编辑器里用 AI 修复 SQL 错误，得用付费版。SqlKit 的 AI 助手在 Ultimate 版里。打开侧栏，助手就能读到当前连接、表结构和编辑器里的 SQL。

核对开头那笔订单时，可以在 [Agentic Data Studio](/zh/docs/sqlkit/agentic-datastudio) 的同一段对话里添加 PostgreSQL 和 MySQL 两个连接，分别设好[访问权限](/zh/docs/sqlkit/ai-permissions)。让助手先从 PostgreSQL 查出订单对应的支付流水号，再拿它去 MySQL 核对扣款。两个库各执行了什么 SQL，都能在对话里看到。

模型由你自己选。想在本地跑，可以接 Ollama 或 LM Studio。两款客户端接云端模型时，服务商都可能单独收费，也可能收到你的提问、表结构和查询结果。

### 让助手找一笔算少了的订单

样本里的<a href="/examples/broken-join.sql" download>销售看板 SQL</a> 和财务月报都查到 5,717 笔已付款订单，金额却差了 **9,718.72 美元**。把样本库设成只读，贴入看板 SQL，先让助手查<a href="/examples/order-10001.sql" download>订单 10001</a>。

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 展示订单 10001 的两件商品、两笔各 6,000 美分的付款和 1,500、500 美分的退款。" />
  </a>
  <figcaption>顾客买了相机背带和斜挎包，分两次付款，每次 60 美元。店里先退了 15 美元，又退了 5 美元。实际只收了 100 美元，看板上却是 200 美元。</figcaption>
</figure>

> 订单数对得上，金额怎么差了这么多？先别动 11 月的截止日期。把订单 10001 关联后的每一行都列出来，我想看看每笔付款配上了哪几笔退款。
>
> 要是改用 `SUM(DISTINCT cents)`，那两笔付款会怎么算？再找一笔看板反而少算了的订单。按扣款次数和退款次数分组，看看能不能对上全部 12 个销售点的差额。

<figure class="report-figure">
  <a href="/blog/sqlite/sales-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-zh.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="SqlKit Data Studio 模拟对话展示两笔方向相反的错账，并按付款和退款次数列出 259 笔订单的差额。" />
  </a>
  <figcaption>这段对话是我们根据查询结果在 SqlKit 的 Data Studio 里模拟的，没有调用模型。</figcaption>
</figure>

判断助手给的改法靠不靠谱，拿<a href="/examples/return-cases.sql" download>订单 11412</a> 试一下。顾客付了两次 4.25 美元，店里一次退清 8.50 美元。这单原本应该归零，看板却算成了 **负 8.50 美元**。如果只看上一笔就把金额除以二，这一笔还是错的。

<details>
<summary>展开两条 SQL，核对助手的解释能否对上全部 259 笔错账</summary>

相机店卖 12 种商品，连网店在内一共有 12 个销售点。七张表里有 1,800 位顾客、8,093 笔订单、20,156 条商品明细、9,855 次付款尝试和 1,834 条退款记录。订单从 2026 年 10 月 25 日排到 12 月 3 日，能查到付款失败后重试的记录，也能看到有些退款跨了月才到账。

在任一客户端里跑一遍原来的 SQL。看板按订单号去重，金额却把关联后的每一行都算进去了。订单 10001 有两笔付款，每笔都配上两笔退款，一共四行。付款算成了 240 美元，退款算成了 40 美元。如果按金额去重，又会漏掉一笔 60 美元的付款。到了订单 11412，同一笔退款扣了两遍。

<<< @/public/examples/broken-join.sql

用<a href="/examples/reconcile-orders.sql" download>对账 SQL</a> 按扣款次数和退款次数分组。正数是看板多算的钱，负数是少算的。

<div class="report-table">

| 扣款次数 | 退款次数 | 订单数 | 差额（美元） |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

中间那 103 笔订单少算的钱，抵消了另外两组多算的一部分。259 笔的差额加起来，正好解释了为什么看板上是 698,831.73 美元，财务结账却只有 689,113.01 美元。

财务按下单日算销售额。11 月下的单，只要成功扣过一次款，就算一笔已付款订单，后来全额退款也算。12 月 1 日前结清的退款记回下单那天，所以 10 月买、11 月退的那笔钱不进这张月报。

改好的 SQL 先按订单号把付款和退款各自加起来，再做关联。这样同一个订单号在两边都最多出现一次。用 `LEFT JOIN` 就能保留没有退款的订单。

<<< @/public/examples/sqlite-sales.sql

11 月的 6,128 笔订单里，有 5,717 笔付了款。收款 747,252.09 美元，扣除已结清的退款 58,139.08 美元，净额是 689,113.01 美元。月末的截止日期没动，数字和财务对上了。

</details>

## 让 Codex 通过 MCP 查库 {#mcp}

如果报表 SQL 和代码放在一起维护，可以让 Codex 查样本库，给这段 SQL 写回归测试。SqlKit 旗舰版自带 [MCP Bridge](/zh/docs/sqlkit/mcp-bridge)。DBeaver 26.3 的 Lite、Enterprise 和 Ultimate 版都有[本地 MCP 服务](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/)。在 DBeaver 里，记得先把连接设为只读，再开放给编程助手。

在 SqlKit 里，可以只让 Codex 读样本库，其他连接都对它隐藏。数据库凭据留在 SqlKit 里，查询结果仍有可能传给模型。

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-zh.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit 的 MCP 桥接设置页选中了 Codex 和只读权限，当前没有活动会话。" />
  </a>
  <figcaption>图里桥接服务已经启动，但还没有客户端接入。这里演示了配置过程，没有实际发起 MCP 会话。</figcaption>
</figure>

<details>
<summary>用 Codex 连接样本库，给两笔错账写回归测试</summary>

1. 把样本连接的 AI 权限设为「只读」，其他连接设为「无权限」。逐个检查有没有单独设置过权限。
2. 打开「设置 → MCP 桥接」，确认服务已经启动，再用下面的命令在 Codex 里注册。SqlKit 1.1.0 要求 MCP 包的版本至少是 0.1.15。
3. 运行 `codex mcp list` 查看注册结果。新开一个会话，让 Codex 列出它能看到的连接。如果出现了测试范围以外的库，先停下来检查授权。

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

看一眼会话列表，确认 Codex 只能看到样本库，再分两轮问。

> 用只读查询复现差额。先写个回归测试，确认现在的报表通不过，再给出修改 SQL 的建议。金额用整数美分，没有退款的订单也要保留。
>
> 订单 10001 的净额应该是 10,000 美分，11412 应该是零。多算和少算的钱有可能正好抵消。请按日期和门店，把改好的报表和财务那份逐行对一下。

案例包里的 <a href="/examples/check-close.py" download>Python 脚本</a>会先查这两笔订单，再核对 360 行里每个字段的值。哪怕整月的净额正好是 68,911,301 美分，只要有一家店某天的数字不对，脚本也能查出来。

</details>

## 免费版与订阅价格 {#plans}

SqlKit 和 [DocKit](/zh/download#dockit) 的社区版都永久免费。日常写 SQL 用 SqlKit，浏览 MongoDB 文档或用 PartiQL 查询 DynamoDB 则交给 DocKit。

比如，<a href="/examples/sqlite-product-mix.sql" download>商品销量查询</a>能查到零售顾客一共下单买了 1,250 块电池。样本里的退款只记了订单号，分不清退回来的是电池还是同一单里的其他商品。如果仓库把退货明细存在 MongoDB，拿订单号去 DocKit 里就能接着查。

DBeaver 的方便之处在于 SQL 和 NoSQL 连接能放在同一个应用里。要用官方的 [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) 和 [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) 驱动，最低需要 Lite 版，一年 113 美元。

**SqlKit 和 DocKit 共用一份 GEEKFUN Data Studio Ultimate 订阅。** 用同一个账号登录，两款应用都能用 AI 助手和 MCP 桥接，无需再付费。模型由你自己提供。

<div class="report-table">

| 个人订阅（美元） | 月付 | 年付 |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | 仅年付 | $510 |

</div>

按 2026 年 12 月 17 日的公开价格算，两款应用都用旗舰版，每年比订阅 [DBeaver Lite](https://dbeaver.com/edition/) 少花 **14 美元**。

## 哪些情况值得换？ {#switching}

平时主要用 PostgreSQL 或 MySQL，可以先[下载 SqlKit 社区版](/zh/download#sqlkit)，和 DBeaver 一起用几天。挑一条每周都要跑的查询，选一段已经结账的日期，在两边各跑一次。核对完整的导出文件，再试试从报表切到另一个库查明细，看看自己用着顺不顺手。

如果你需要加载自定义 JDBC 驱动，或想免费使用 SSH 隧道，DBeaver 社区版更合适。

想试试 SqlKit 的 Data Studio 或 MCP，可以[免费试用 Ultimate 7 天](/zh/pricing#trial)，不用绑信用卡。看看你常用的模型能不能把两笔错账都找出来，再决定要不要[按月或按年订阅](/zh/pricing#pricing)。
