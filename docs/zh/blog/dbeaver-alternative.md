---
title: "用惯了 DBeaver，值得换成 SqlKit 吗？"
description: "对比 SqlKit 和 DBeaver 社区版的 macOS 下载包、启动时间和空闲内存。下载 SQLite 样本库，复现 9,718.72 美元的对账差额，看看 Data Studio 和 MCP 怎么帮你排查。"
date: 2026-12-17
summary: "财务和销售都算出了 5,717 笔已付款订单，销售看板却多了 9,718.72 美元。我们用 SqlKit 和 DBeaver 查了同一份 SQLite 月报，从一笔分两次付款的订单找到了原因。"
tags: ["SqlKit", "DBeaver", "SQLite", "MCP"]
cover:
  screenshot: true
  src: /blog/sqlite/sqlkit-report.webp
  width: 2784
  height: 1824
  alt: "SqlKit 左侧列出七张 SQLite 表，右侧是 11 月销售对账查询，下方显示 360 行结果中的前 100 行。"
---

# 用惯了 DBeaver，值得换成 SqlKit 吗？

如果你每天都要打开几次 DBeaver，查一笔订单、改一条 SQL，可以先[免费下载 SqlKit 社区版](/zh/download#sqlkit)。在我们的 M5 Mac 上，SqlKit 打开第一个窗口用了 **0.35 秒**，DBeaver 社区版用了 2.76 秒。两边都还没连接数据库时，SqlKit 的空闲内存占用约为 DBeaver 的三分之一。

我们是开发 SqlKit 的极客范团队。这次我们用 SqlKit 1.1.0 和 DBeaver Community 26.3.0 排查月报里 9,718.72 美元的差额。从找出错账到导出正确的报表，两款工具的免费版都能做。如果还要查 NoSQL，可以先看[哪些功能免费，哪些需要订阅](#plans)。

## 切换查询和启动实测 {#what-changes-when-you-switch}

销售来问，11 月看板上明明是 **698,831.73 美元**，为什么财务结账只有 **689,113.01 美元**？两边的订单数还一笔都不差。我们先保留看板原来的 SQL，另开一个标签页，挑一笔订单看明细。

在 SqlKit 里，左侧列出库表，右侧上下分栏，上面写 SQL，下面看结果。点另一个标签页时，编辑器和结果区一起淡入，左边的表还在原位。DBeaver 的 [SQL 编辑器](https://dbeaver.com/docs/dbeaver/SQL-Editor/)也能同时打开多份脚本。来回核对月报和单笔流水时，我们更喜欢 SqlKit 紧凑的工具栏。

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="在 SqlKit 的五个查询标签页之间切换，时长 9 秒">
    <a href="/blog/sqlite/query-tabs.mp4">在 SqlKit 的五个查询标签页之间切换，时长 9 秒</a>
  </video>
  <figcaption>这 9 秒录下了 SqlKit 1.1.0 的标签切换。五个标签页都已载入查询结果，录像只展示交互动效，不能用来判断 SQL 执行速度。</figcaption>
</figure>

### 下载包大小、启动时间和内存占用

<div class="report-table">

| macOS | SqlKit | DBeaver CE |
| --- | ---: | ---: |
| DMG 下载包 | **48.8 MB** | 120 MB |
| 窗口出现 | 0.35 秒 | 2.76 秒 |
| 空闲内存 | 164.1 MiB | 490.3 MiB |

</div>

在这台 M5 Mac 上，[SqlKit 1.1.0](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) 的通用版 DMG 比 [DBeaver 社区版 26.3.0](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0) 的 Apple Silicon 版小约 **59%**。SqlKit 同一个下载包也支持 Intel Mac。表中第一行沿用 GitHub 标注的下载大小，百分比按两个文件的字节数计算。

<details>
<summary>查看测试环境和十次启动记录</summary>

2026 年 12 月 17 日，我们用一台配备 Apple M5 和 32 GiB 内存的 Mac 测试，系统为 macOS 27.2.1。两个应用都已完成首次设置，工作区各保存一个 SQLite 连接，启动时不连接数据库，也不运行查询。各预热一次，再测五轮，每轮交换先后顺序。上表的时间和内存分别取两款应用各自五次测量的中位数，详见<a href="/examples/macos-launch.csv" download>十次启动记录</a>。

从 macOS 收到启动请求开始，我们约每 20 毫秒检查一次，直到第一个至少 800 × 450 点的普通窗口出现在屏幕上。再等 12 秒，把 macOS 归入该应用同一资源组的主进程和辅助进程的物理内存占用相加，包含 WebKit 进程。

窗口出现后应用可能还在加载。这组数据不能说明什么时候能开始输入，也无法预测跑大查询时的速度和内存占用。

</details>

## SQLite 里多算的钱 {#run-the-same-query-in-both-clients}

这家相机店有 12 种商品，算上网店一共 12 个销售点。七张表里有 1,800 位顾客、8,093 笔订单、20,156 条商品明细、9,855 次付款尝试和 1,834 条退款记录。下单日期从 2026 年 10 月 25 日到 12 月 3 日，里面有付款失败后重试的订单，也有跨月才退到账的款项。

> 想跟着查一遍，可以下载 <a href="/examples/sales.sqlite" download>SQLite 样本库</a>和<a href="/examples/broken-join.sql" download>出错的看板 SQL</a>。数据均为模拟生成。要在本地核对结果，下载并解压<a href="/examples/november-close.zip" download>完整案例包（ZIP）</a>，在解压目录运行 `python3 check-close.py`。

1. **SqlKit** 里打开「连接 → 新建连接 → SQLite → 文件 → 打开」，选中样本库，测试并保存连接，然后新建查询。[SQLite 驱动](/zh/docs/sqlkit/sqlite-gui-client#sqlite)已经内置。
2. **DBeaver** 里新建 [SQLite 连接](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/)，指向同一个文件，打开 SQL 编辑器。我们新建工作区时遇到了下载 Xerial JDBC 驱动的提示。打算离线用的话，提前连一次。
3. 在两个编辑器里分别运行下面这段 SQL。数订单时用到了去重，算金额时又发生了什么？

<<< @/public/examples/broken-join.sql

### 一笔翻了倍，另一笔算成了负数

先查<a href="/examples/order-10001.sql" download>订单 10001 的明细</a>。顾客买了一条相机背带和一个斜挎包，分两次付款，**每次 60 美元**。后来店里分两次退了 15 美元和 5 美元，净额应该是 100 美元。

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 展示订单 10001 的两件商品、两笔各 6,000 美分的付款和 1,500、500 美分的退款。" />
  </a>
  <figcaption>两笔 60 美元的付款都真实发生了。按金额去重，会把其中一笔抹掉。</figcaption>
</figure>

按订单号直接关联付款表和退款表，每笔付款都会匹配两笔退款，一共得到四行。120 美元的付款加成了 240 美元，20 美元的退款加成了 40 美元。看板显示 **200 美元**，订单数仍然是 1。

再用<a href="/examples/return-cases.sql" download>退款明细查询</a>看订单 **11412**。顾客付了两次 4.25 美元，店里一次退清 8.50 美元。这回退款被扣了两遍，原本已经结清的订单，净额变成了 **负 8.50 美元**。只看第一笔，很容易以为所有订单都多算了一倍。

### 在 Data Studio 里追问一个反例

只想看懂眼前这条 SQL，可以打开 SqlKit 的助手侧栏，它能读取当前查询和表结构。要把单笔问题追到所有门店，可以打开 [Agentic Data Studio](/zh/docs/sqlkit/agentic-datastudio)，给样本连接设好[只读权限](/zh/docs/sqlkit/ai-permissions)，附上看板 SQL，在同一段对话里接着问。

> **开发者**　先别改 11 月的截止日期。订单数能对上，为什么金额不对？把订单 10001 关联后的每一行列出来，我想看付款和退款是怎么配对的。
>
> **追问**　改成 `SUM(DISTINCT cents)` 行不行？找一笔反而少算的订单。再按扣款次数和退款次数分组，看看能不能解释全部 12 个销售点的差额。

<figure class="report-figure">
  <a href="/blog/sqlite/sales-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-zh.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="SqlKit Data Studio 模拟对话展示两笔方向相反的错账，并按付款和退款次数列出 259 笔订单的差额。" />
  </a>
  <figcaption>我们根据查询结果在 SqlKit 中模拟了这段对话，没有实际调用模型。第二轮特意让助手找出一笔算少了的订单，检验第一轮的解释。</figcaption>
</figure>

运行<a href="/examples/reconcile-orders.sql" download>按扣款和退款次数分组的对账 SQL</a>。有三组差额不为零。正数表示看板多算，负数表示少算。

<div class="report-table">

| 扣款次数 | 退款次数 | 订单数 | 差额（美元） |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

**这 259 笔订单刚好解释了全部 9,718.72 美元的差额。** 到这一步，月末的截止日期还没动过。

Data Studio 需要 Ultimate，模型由你自己配置。用 Ollama 或 LM Studio 可以在本地运行模型。使用云端模型时，提供商可能收到提问、表结构和查询结果。如果你也在用 [DBeaver AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/)，可以对照看看两边的回答能否解释这三组差额。

### 改好 SQL，重新核对月报

财务统计的是 11 月下单、至少成功扣款一次的订单，全额退款也保留订单数。12 月 1 日前结清的退款，记回原来的下单日。10 月下单、11 月退款的那笔生意不计入这张表。

<a href="/examples/sqlite-sales.sql" download>修正后的月报 SQL</a> 先按订单号分别汇总付款和退款，再关联两份结果。用 `LEFT JOIN` 才能保留从没退过款的订单。

<<< @/public/examples/sqlite-sales.sql

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver 社区版运行修正后的 11 月月报，结果区显示 11 月 1 日各店数据，初次加载 200 行。" />
  </a>
  <figcaption>对照文章开头的 SqlKit 截图，两边 11 月 1 日的各店金额一致。每行代表一家店一天的销售情况。</figcaption>
</figure>

11 月共有 6,128 笔订单，成功付款 5,717 笔。扣款 747,252.09 美元，减去已结清的退款 58,139.08 美元，360 行的净额合计 **689,113.01 美元**。

## 用 MCP 补回归测试

查清差额后，接下来要改的是项目里的报表代码。打开 [SqlKit MCP Bridge](/zh/docs/sqlkit/mcp-bridge)，就能让 Codex 在写测试时查询你授权的 SQLite 样本库。

1. 同一份 Ultimate 订阅也包含 MCP 桥接。将样本连接的 AI 权限设为「只读」，其他连接设为「无权限」。检查每个连接的单独设置。
2. 打开「设置 → MCP 桥接」，确认服务已运行。用下方命令在 Codex 里注册 MCP 包。SqlKit 1.1.0 需要 0.1.15 或更高版本。
3. 用 `codex mcp list` 查看注册结果。新开会话，先让 Codex 列出可见连接。如果看到了测试范围以外的库，先停下来检查授权。

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-zh.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit 的 MCP 桥接设置页选中了 Codex 和只读权限，当前没有活动会话。" />
  </a>
  <figcaption>这是 SqlKit 的配置示例，这次没有实际发起 MCP 会话。桥接服务运行时，可能还没有客户端接入。连接之后要再看一次会话列表。</figcaption>
</figure>

数据库凭据留在桌面应用中，查询结果仍可能发给模型。下面是给编程助手的任务示例，可以分两轮交代。

> **开发者**　只读查询样本库，先写一个能复现差额的失败测试，再给出报表 SQL 的修改建议。金额用整数美分，保留没有退款的订单。
>
> **复核**　订单 10001 的净额应为 10,000 美分，11412 应为零。如果一个错误多算，另一个少算，正好抵消了怎么办？请把修复后的结果和财务月报按日期、门店逐行核对。

案例包里的 <a href="/examples/check-close.py" download>Python 脚本</a>会核对这两笔订单，再检查 360 行门店日汇总的每个字段。即使净额合计正好是 68,911,301 美分，只要有一家店某天的数字不符，脚本也会指出差异。

DBeaver 26.3 的付费桌面版也提供[本地 MCP 服务](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/)。把连接开放给编程助手之前，记得先设为只读。

## 发给财务前核对 CSV {#check-the-comma-before-you-migrate}

我们逐行对比了 <a href="/examples/sqlkit-november.csv" download>SqlKit 导出文件</a>和 <a href="/examples/dbeaver-november.csv" download>DBeaver 导出文件</a>，**360 行、每行 6 个字段全部一致**。在 DBeaver 改选「Use fetched rows」后，拿到的是一份格式正确的 <a href="/examples/dbeaver-fetched.csv" download>200 行样本</a>，最后一行停在 11 月 17 日的 Central 店。前 200 行一条都没错，只抽查开头几行就会漏掉后面 160 行。

<details>
<summary>展开查看导出设置和文件核对方法</summary>

在 [SqlKit 结果工具栏](/zh/docs/sqlkit/query-editor#browse-and-export-data)点「导出 CSV」。这次每页显示 100 行，实际导出了全部四页。如果 SQL 有行数限制，或者客户端设置了查询上限，导出范围也会受影响。

在 [DBeaver 导出向导](https://dbeaver.com/docs/dbeaver/Data-export/)里选「Export data → CSV → Query the database」重新执行整条查询。这份样本库保持不变。如果在线上库重跑，可能会读到刚写入的新交易。

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver 的数据提取设置选中 Use fetched rows，未勾选仅导出所选行或列。" />
  </a>
  <figcaption>想复现 200 行的文件，让结果区停在最初加载的 200 行，选 Use fetched rows 即可。</figcaption>
</figure>

保留表头，用逗号分隔，编码选 UTF-8。用 CSV 解析器读取时，第一家店的名字应当是一个字段，`Café Market` 的重音符号也应保留。

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

在解压目录运行 `python3 check-close.py` 即可复核两份完整导出和 200 行的样本。整个过程离线完成，无需 AI 订阅。

</details>

如果销售接着问，顾客最后留下了多少块电池，这份数据能回答的就有限了。<a href="/examples/sqlite-product-mix.sql" download>商品销量查询</a>能算出零售顾客下单买了 1,250 块电池。退款只关联到订单，无法判断退回来的具体是哪件商品。

## 换用 SqlKit 要花多少钱？ {#plans}

假设仓库把退货明细存在 MongoDB 里，你可以从 SqlKit 复制订单号，到 [DocKit](/zh/download#dockit) 里查仓库到底收回了几块电池。DocKit 是我们专为 NoSQL 设计的桌面客户端。**两款客户端的社区版都永久免费**，浏览 MongoDB 文档、用 PartiQL 查询 DynamoDB 都不用升级。

DBeaver 社区版不包含 [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) 和 [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) 的官方驱动。支持这两个驱动的个人订阅从 Lite 版起，每年 113 美元。

**SqlKit 和 DocKit 共用一份 GEEKFUN Data Studio Ultimate 订阅。** 如果你已经订阅了 SqlKit 旗舰版，用同一个账号登录 DocKit 就能使用 AI 助手和 MCP 桥接，无需再付费。AI 模型由你自己提供。

<div class="report-table">

| 个人订阅（美元） | 月付 | 年付 |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | 仅年付 | $510 |

</div>

按 2026 年 12 月 17 日的公开价格算，两款客户端一起用旗舰版，比订阅 [DBeaver Lite](https://dbeaver.com/edition/) **每年少花 14 美元**。

先[下载 SqlKit 社区版](/zh/download#sqlkit)，把上个月的报表跑一遍。确认常用的 [JDBC 驱动](https://dbeaver.com/docs/dbeaver/Driver-Manager/)能用，导出的明细也对得上，再迁移常用查询。在 SqlKit 里，[SSH、交互式关系图和批量迁移](/zh/docs/sqlkit/capabilities#requirements)需要旗舰版。

想让 Codex 把订单 10001 和 11412 写成回归测试？可以[免费试用 Ultimate 7 天](/zh/pricing#trial)，无需信用卡，也可以直接[选择月付或年付订阅](/zh/pricing#pricing)。
