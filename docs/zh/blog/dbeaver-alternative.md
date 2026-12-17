---
title: "用惯了 DBeaver，值得换成 SqlKit 吗？"
description: "对比 SqlKit 和 DBeaver 社区版的 macOS 下载包大小，并在同一台 Mac 上实测启动时间和空闲内存。下载月末对账样本，用 SQLite 找出 9,718.72 美元差额，再用 DocKit 查 MongoDB 退货记录。"
date: 2026-12-17
summary: "财务和销售都算出了 5,717 笔已付款订单，销售看板却多了 9,718.72 美元。我们从 SQLite 的两笔错账查到 MongoDB 的退货记录，看看换个数据库客户端能帮上什么忙。"
tags: ["SqlKit", "DBeaver", "SQLite", "DocKit", "MCP"]
cover:
  screenshot: true
  src: /blog/sqlite/sqlkit-report.webp
  width: 2784
  height: 1824
  alt: "SqlKit 左侧列出七张 SQLite 表，右侧是 11 月销售对账查询，下方显示 360 行结果中的前 100 行。"
---

# 用惯了 DBeaver，值得换成 SqlKit 吗？

**如果你经常在 Mac 上临时打开数据库查几笔账，我们会选 SqlKit。** 它的 macOS 下载包更小。在我们测试的 Mac 上，SqlKit 的窗口出现得更快，空闲时占用的内存也更少。要是团队离不开特定的 JDBC 驱动，或者已经在 DBeaver 付费版里同时管理 SQL 和 MongoDB，我们会继续用 DBeaver。换到我们这套工具，查 MongoDB 还得装一个 DocKit。

我们是开发 SqlKit 和 DocKit 的极客范团队。实测用的是 SqlKit 1.1.0 和 DBeaver Community 26.3.0。两款客户端的免费功能都足够查清这笔错账。文中的 Data Studio 对话由我们根据查询结果编写，在已发布版本的界面中演示。MCP 设置图也用于说明配置，这次没有实际调用模型或通过 MCP 查库。

<a href="/examples/november-close.zip" download>下载完整案例包（ZIP）</a>，解压后在目录里运行 `python3 check-close.py` 就能核对结果。只想先查一笔账，也可以单独下载 <a href="/examples/sales.sqlite" download>SQLite 样本库</a>和<a href="/examples/broken-join.sql" download>出错的看板 SQL</a>。所有数据均为模拟生成。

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

再查 **11412**。顾客付了两次 4.25 美元，店里一次退清 8.50 美元。这回退款被扣了两遍，原本已经结清的订单，净额变成了 **负 8.50 美元**。只看第一笔，很容易以为所有订单都多算了一倍。

### 在 Data Studio 里追问一个反例

只想看懂眼前这条 SQL，可以打开 SqlKit 的助手侧栏，它能读取当前查询和表结构。要把单笔问题追到所有门店，可以打开 [Agentic Data Studio](/zh/docs/sqlkit/agentic-datastudio)，给样本连接设好[只读权限](/zh/docs/sqlkit/ai-permissions)，附上看板 SQL，在同一段对话里接着问。

> **开发者**　先别改 11 月的截止日期。订单数能对上，为什么金额不对？把订单 10001 关联后的每一行列出来，我想看付款和退款是怎么配对的。
>
> **追问**　改成 `SUM(DISTINCT cents)` 行不行？找一笔反而少算的订单。再按扣款次数和退款次数分组，看看能不能解释全部 12 个销售点的差额。

<figure class="report-figure">
  <a href="/blog/sqlite/sales-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-zh.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="SqlKit Data Studio 模拟对话展示两笔方向相反的错账，并按付款和退款次数列出 259 笔订单的差额。" />
  </a>
  <figcaption>SqlKit 模拟对话。第二轮特意让助手找出一笔算少了的订单，检验第一轮的解释。</figcaption>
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

Data Studio 需要 Ultimate 和你自己配置的模型。可以用 Ollama 或 LM Studio 在本地运行模型。使用云端模型时，提供商可能收到提问、表结构和查询返回的数据。DBeaver 也有 [AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/)，可以把同样的追问交给它，核对回答能否解释这三组差额。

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

## MongoDB 里的退货记录

财务的账对上了，售后又来问，五笔退款，仓库为什么只签收了两件？对订单 10001、11412、15351 和 15430 运行<a href="/examples/return-cases.sql" download>退款明细查询</a>，取出五个 `refund_id`。这里每行是一笔退款，同一笔订单的付款总额可能出现多次，别再把这一列直接求和。

仓库把物流事件存在 MongoDB。DBeaver 社区版不包含 [MongoDB 驱动](https://dbeaver.com/docs/dbeaver/MongoDB/)。我们在 MongoDB 8.0 上执行查询，将返回的数据载入 [DocKit 的 MongoDB 编辑器](/zh/docs/dockit/mongodb-workspace)截图。要自己复现，先把<a href="/examples/warehouse-events.jsonl" download>仓库收到的 2,394 条消息</a>导入**空的本地测试集合**，只导入一次。随后用只读连接打开 `ops` 库。

```bash
mongoimport --db ops --collection warehouse_events --file warehouse-events.jsonl
```

```js
db.warehouse_events.find({
  refund_id: { $in: [1, 2, 340, 1232, 1251] }
}).sort({ recorded_at: 1 })
```

<figure class="report-figure">
  <a href="/blog/sqlite/history-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/history-zh.webp" width="3164" height="1864" loading="lazy" decoding="async" alt="DocKit 展示 11 条仓库记录，其中 R340-received 重复投递，另一笔 11 月的签收记录到 12 月才写入。" />
  </a>
  <figcaption>五笔退款查出 11 条消息。每次投递都有新的 _id，同一次扫码重发时，event_id 保持不变。</figcaption>
</figure>

运行<a href="/examples/warehouse-receipts.js" download>签收聚合查询</a>，按 `event_id` 合并重复消息。样本中的两个时间字段都用固定长度的 UTC 字符串保存。仓库什么时候扫的码，看 `occurred_at`。月底那一刻看板能查到什么，看 `recorded_at`。

<figure class="report-figure">
  <a href="/blog/sqlite/mongo-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/mongo-zh.webp" width="2608" height="1784" loading="lazy" decoding="async" alt="DocKit 聚合结果列出退款 340 和 1232 的消息投递次数、扫码时间与首次入库时间。" />
  </a>
  <figcaption>仓库在 11 月签收了两件。当晚结账时，系统里却只查得到第一件。</figcaption>
</figure>

把这件事放进 [DocKit Data Studio](/zh/docs/dockit/agentic-datastudio) 里继续问，重点就从算账变成了售后该找谁。

> **售后**　这五笔退款里，哪些需要寄回商品？分开列出 11 月实际签收的件数，以及 UTC 月底前系统能查到的件数。还缺什么证据，该联系谁？先别动库存。

<figure class="report-figure">
  <a href="/blog/sqlite/receipts-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/receipts-zh.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="DocKit 模拟对话按退款号区分差价补偿、重复扫码消息、跨月写入和运输中的包裹。" />
  </a>
  <figcaption>给售后的模拟答复把扫码时间和系统首次收到消息的时间分开列出。</figcaption>
</figure>

- **退款 1 和 2** 是订单 10001 的差价补偿，顾客无需寄回商品。
- **退款 340** 的同一次扫码记录隔了两分钟又发了一遍，只算一件。
- **退款 1232** 在 11 月 30 日 23:54 扫码，12 月 1 日 00:08 才写入系统。晚了 14 分钟，刚好跨月。
- **退款 1251** 的最后一条消息停在 11 月 28 日，状态是运输中。请承运商核查**订单 15430**。仅凭没有签收记录，还不能判定丢件。

售后只需追一个包裹。物流消息的迟到和重发都不影响财务已经结清的退款金额。

## 用 MCP 补回归测试

查清差额后，接下来要改的是项目里的报表代码。打开 [SqlKit MCP Bridge](/zh/docs/sqlkit/mcp-bridge)，就能让 Codex 在写测试时查询你授权的连接。如果还要验证仓库数据，再单独打开 [DocKit 的 MCP Bridge](/zh/docs/dockit/mcp-bridge)。

1. 使用哪款应用的桥接功能，就需要该应用的 Ultimate 权限。给样本库使用只读账号或只读文件，其他连接设为「无权限」。逐个检查样本连接的权限，确认只允许读取。
2. 打开「设置 → MCP 桥接」，确认服务已运行。SqlKit 1.1.0 和 DocKit 2.1.0 都需要 0.1.15 或更高版本的共享 MCP 包，在 Codex 里注册一次即可。
3. 用 `codex mcp list` 查看注册结果。新开会话，先让 Codex 列出可见连接。如果看到了测试范围以外的库，先停下来检查授权。

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-zh.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit 的 MCP 桥接设置页选中了 Codex 和只读权限，当前没有活动会话。" />
  </a>
  <figcaption>配置示例。桥接服务运行时，可能还没有客户端接入。连接之后要再看一次会话列表。</figcaption>
</figure>

数据库凭据留在桌面应用中，查询结果仍可能发给模型。下面是给编程助手的任务示例，可以分两轮交代。

> **开发者**　只读查库，先写一个能复现差额的失败测试，再给出报表 SQL 的修改建议。用整数美分，保留没有退款的订单。两个库都不要写入。
>
> **复核**　订单 10001 要剩 10,000 美分，11412 要归零。逐行核对 360 条门店日汇总，净额应为 68,911,301 美分。仓库用例单独测，重放重复消息和迟到消息。12 月补齐数据以后，再看 11 月的两份报表，各该有几件？

保留当时所见的月末快照，应该仍是 1 件。按实际扫码时间补齐的 11 月报表，应该是 2 件。可以用包里的 <a href="/examples/check-close.py" download>Python 脚本</a>离线验证这两个答案。

如果已经在用 DBeaver 26.3 的 Lite、Enterprise 或 Ultimate 版，可以先试它的[本地 MCP 服务](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/)。开放连接前记得先设为只读。本文实测 SQL 用的是社区版。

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

案例包里的脚本会对照修正后的 SQL 逐行检查两份完整导出和那份不完整的文件，再直接读取仓库事件，不需要数据库服务器或 AI 订阅。

</details>

如果销售接着问，顾客最后留下了多少块电池，这份数据能回答的就有限了。<a href="/examples/sqlite-product-mix.sql" download>商品销量查询</a>能算出零售顾客下单买了 1,250 块电池。退款只关联到订单，无法判断退回来的具体是哪件商品。

## 哪些情况值得换？

**先挑一个已经结账的月份，用 [SqlKit 社区版](/zh/download#sqlkit) 和 DBeaver 各跑一遍。** 如果常用的 [JDBC 驱动](https://dbeaver.com/docs/dbeaver/Driver-Manager/)或导出流程迁不过去，先保留 DBeaver。需要 SSH、交互式关系图、批量迁移或 AI，再看 [Ultimate 的功能范围](/zh/docs/sqlkit/capabilities#requirements)。想把 MongoDB、DynamoDB、Elasticsearch 或 OpenSearch 单独放在一个工作区里，可以加装 [DocKit](/zh/download#dockit)。
