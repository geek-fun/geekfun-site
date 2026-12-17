---
title: "用惯了 DBeaver，值得换成 SqlKit 吗？"
description: "对比 SqlKit 和 DBeaver 社区版的 macOS 下载包、启动时间和空闲内存。下载 SQLite 样本库，复现 9,718.72 美元的对账差额，看看 Data Studio 和 MCP 怎么帮你排查。"
date: 2026-12-17
summary: "财务和销售都算出了 5,717 笔已付款订单，销售看板却多了 9,718.72 美元。我们用 SqlKit 和 DBeaver 查了同一份 SQLite 月报，从一笔分两次付款的订单找到了原因。"
tags: ["SqlKit", "DBeaver", "SQLite", "MCP"]
cover:
  src: /blog/covers/dbeaver-alternative.webp
  thumbnail: /blog/covers/dbeaver-alternative-thumb.webp
  width: 1200
  height: 675
  alt: "键盘上的方向键从米白色的 DBeaver 社区版键帽指向蓝色的 SqlKit 键帽。"
---

# 用惯了 DBeaver，值得换成 SqlKit 吗？

临时查一笔订单，或者试试刚改的 SQL，我们更喜欢用免费的 [SqlKit 社区版](/zh/download#sqlkit)。在同一台 M5 Mac 上，从启动应用到第一个窗口出现，SqlKit 用了 0.35 秒，DBeaver 社区版用了 2.76 秒。两边都没连接数据库时，SqlKit 的空闲内存占用约为 DBeaver 的三分之一。

用 DBeaver 的官方驱动连接 MongoDB 或 DynamoDB，需要付费订阅，Lite 版年费 113 美元。我们为 NoSQL 专门开发了桌面客户端 [DocKit](/zh/download#dockit)。**DocKit 社区版永久免费，两种数据库都能查。** 如果还需要 AI 助手和 MCP，[SqlKit 和 DocKit 共用一份 Ultimate 订阅](#plans)，两款合计每年 99 美元。

我们是开发 SqlKit 的极客范团队。这次拿一家相机店的模拟月报，在 SqlKit 1.1.0 和 DBeaver Community 26.3.0 里各查了一遍。找出看板多算的 **9,718.72 美元**，再导出改好的报表，两款 SQL 客户端的免费版都够用。

## 切换查询和启动实测 {#what-changes-when-you-switch}

销售问，11 月看板上明明是 698,831.73 美元，为什么财务结账只有 689,113.01 美元？两边一对订单数，都是 5,717 笔已付款订单。

碰到这种情况，我们会把看板的 SQL 留在原来的标签页，另开一页查单笔流水。DBeaver 的 [SQL 编辑器](https://dbeaver.com/docs/dbeaver/SQL-Editor/)也能同时打开多份脚本。来回对账时，我们更喜欢 SqlKit 的布局。工具栏紧凑，库表列表一直留在左边。切换标签页时，右边的 SQL 和下方的结果一起淡入，一眼就能看出哪份结果对应哪段查询。

<figure class="report-figure">
  <video controls playsinline preload="none" width="1820" height="1176" style="width: 100%; height: auto" poster="/blog/sqlite/query-tabs.webp" src="/blog/sqlite/query-tabs.mp4" aria-label="在 SqlKit 的五个查询标签页之间切换，时长 9 秒">
    <a href="/blog/sqlite/query-tabs.mp4">在 SqlKit 的五个查询标签页之间切换，时长 9 秒</a>
  </video>
  <figcaption>这 9 秒录的是在 SqlKit 1.1.0 里切换五个标签页的过程。录制前查询结果都已加载，不能用这段视频判断 SQL 执行速度。</figcaption>
</figure>

### 下载包大小、启动时间和内存占用

<div class="report-table">

| macOS | SqlKit | DBeaver CE |
| --- | ---: | ---: |
| DMG 下载包 | **48.8 MB** | 120 MB |
| 窗口出现 | 0.35 秒 | 2.76 秒 |
| 空闲内存 | 164.1 MiB | 490.3 MiB |

</div>

[SqlKit 1.1.0 的通用版 DMG](https://github.com/geek-fun/sqlkit/releases/tag/v1.1.0) 同时支持 Apple Silicon 和 Intel Mac，下载包仍比 [DBeaver 社区版 26.3.0 的 Apple Silicon 版](https://github.com/dbeaver/dbeaver/releases/tag/26.3.0)小约 **59%**。表里列的是 GitHub 显示的下载大小，算比例时用的是两个文件的实际字节数。

<details>
<summary>查看测试环境和十次启动记录</summary>

我们在 2026 年 12 月 17 日用同一台 Mac 测了两款应用，配置是 Apple M5、32 GiB 内存，系统是 macOS 27.2.1。两边都提前完成了首次设置，各存了一个 SQLite 连接。启动时没有连接数据库，也没有查询在跑。

每款应用先预热一次，不计入成绩。接着测五轮，每轮交换启动顺序。上表的启动时间和内存占用分别取各自五次测量的中位数。可以下载<a href="/examples/macos-launch.csv" download>十次启动记录</a>查看原始数据。

从向 macOS 发出启动请求开始，我们大约每 20 毫秒检查一次屏幕。第一个尺寸不小于 800 × 450 点的普通窗口出现时停止计时。再等 12 秒，把 macOS 归到同一资源组里的应用主进程和辅助进程占用的物理内存加起来，WebKit 进程也算在内。

窗口出现时，应用可能还在加载。至于多久能开始输入、大量查询结果要多久才能显示，以及运行查询时占用多少内存，这次都没测。

</details>

## SQLite 里多算的钱 {#run-the-same-query-in-both-clients}

相机店卖 12 种商品，连网店在内一共有 12 个销售点。样本里保留了 2026 年 10 月 25 日到 12 月 3 日的订单，能查到付款失败后重试的记录，也能看到有些退款跨了月才到账。

七张表里一共有 1,800 位顾客、8,093 笔订单、20,156 条商品明细、9,855 次付款尝试和 1,834 条退款记录。

> 复现这笔差额只需要 <a href="/examples/sales.sqlite" download>SQLite 样本库</a>和<a href="/examples/broken-join.sql" download>看板原来的 SQL</a>。数据都是模拟的。要在本地核对结果，可以下载<a href="/examples/november-close.zip" download>完整案例包（ZIP）</a>，解压后在该目录运行 `python3 check-close.py`。

1. 在 **SqlKit** 里点「连接 → 新建连接 → SQLite → 文件 → 打开」，选中样本库。测试并保存连接，再新建查询。SqlKit 内置了 [SQLite 驱动](/zh/docs/sqlkit/sqlite-gui-client#sqlite)。
2. 在 **DBeaver** 里新建 [SQLite 连接](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/)，选同一个文件，打开 SQL 编辑器。我们第一次在新工作区连接时，DBeaver 提示要下载 Xerial JDBC 驱动。打算离线用的话，趁有网时先连一次。
3. 在两边分别跑一遍下面的 SQL。留意订单数和金额的算法。订单号做了去重，金额却把关联后的每一行都算了进去。

<<< @/public/examples/broken-join.sql

### 一笔翻了倍，另一笔算成了负数

先查<a href="/examples/order-10001.sql" download>订单 10001 的明细</a>。顾客买了一条相机背带和一个斜挎包，分两次付款，每次 60 美元。店里先退了 15 美元，后来又退了 5 美元。这单最后应该收 100 美元。

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 展示订单 10001 的两件商品、两笔各 6,000 美分的付款和 1,500、500 美分的退款。" />
  </a>
  <figcaption>这两笔 60 美元的付款都该算进去。按金额去重，就会漏掉一笔。</figcaption>
</figure>

按订单号关联付款和退款时，第一笔付款能匹配到两笔退款，第二笔也一样。把这四行加起来，收的 120 美元变成了 240 美元，退的 20 美元也变成了 40 美元。看板算出的净额是 **200 美元**。订单号做了去重，订单数仍然是 1。

把净额除以二就行了吗？再查查<a href="/examples/return-cases.sql" download>订单 11412 的退款明细</a>。顾客付了两次 4.25 美元，店里一次退清 8.50 美元。这笔退款和两笔付款都能配上，结果扣了两遍。原本应该归零的订单，净额成了 **负 8.50 美元**。

### 在 Data Studio 里追问一个反例

SqlKit 的助手侧栏能读到当前查询和表结构，用来解释眼前这条 SQL 很方便。要从一笔订单查到所有门店，我们会打开 [Agentic Data Studio](/zh/docs/sqlkit/agentic-datastudio)，附上设为[只读](/zh/docs/sqlkit/ai-permissions)的样本库连接，贴进看板 SQL，在同一段对话里分两轮问。

> 订单数对得上，金额怎么差了这么多？先别动 11 月的截止日期。把订单 10001 关联后的每一行都列出来，我想看看每笔付款配上了哪几笔退款。
>
> 要是改用 `SUM(DISTINCT cents)`，那两笔付款会怎么算？再找一笔看板反而少算了的订单。按扣款次数和退款次数分组，看看能不能对上全部 12 个销售点的差额。

<figure class="report-figure">
  <a href="/blog/sqlite/sales-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sales-zh.webp" width="2544" height="1748" loading="lazy" decoding="async" alt="SqlKit Data Studio 模拟对话展示两笔方向相反的错账，并按付款和退款次数列出 259 笔订单的差额。" />
  </a>
  <figcaption>这段对话是我们根据查询结果在 SqlKit 里模拟的，没有调用模型。第二轮让助手找一笔少算的订单，看看先前的解释还成不成立。</figcaption>
</figure>

用<a href="/examples/reconcile-orders.sql" download>这条对账 SQL</a> 按扣款次数和退款次数分组，只有三组的金额对不上。正数是看板多算的钱，负数是少算的。

<div class="report-table">

| 扣款次数 | 退款次数 | 订单数 | 差额（美元） |
| ---: | ---: | ---: | ---: |
| 1 | 2 | 121 | +15,473.72 |
| 2 | 1 | 103 | −8,155.60 |
| 2 | 2 | 35 | +2,400.60 |

</div>

中间那 103 笔订单少算的钱，抵消了另外两组多算的一部分。把这 259 笔订单的差额加起来，正好是 **9,718.72 美元**。月末的截止日期一直没变。

Data Studio 需要 Ultimate，模型由你自己配置。想让模型在本地跑，可以用 Ollama 或 LM Studio。用云端模型时，服务商可能收到你的提问、表结构和查询结果。如果你也用 [DBeaver AI Chat](https://dbeaver.com/docs/dbeaver/AI-Smart-Assistance/)，不妨拿这三组数核对一下两边的回答。

### 改好 SQL，重新核对月报

财务按下单日算销售额。11 月下的单，只要成功扣过一次款，就算一笔已付款订单，后来全额退款也算。12 月 1 日前结清的退款要记回下单那天。所以，10 月买、11 月退的那笔钱不进这张月报。

<a href="/examples/sqlite-sales.sql" download>改好的 SQL</a> 先按订单号把付款和退款各自加起来。这样再关联时，同一个订单号在两边都最多出现一次。用 `LEFT JOIN` 就能保留没有退款的订单。

<<< @/public/examples/sqlite-sales.sql

<figure class="report-figure">
  <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-report.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 左侧列出七张 SQLite 表，右侧是 11 月销售对账查询，下方显示 360 行结果中的前 100 行。" />
  </a>
  <figcaption>SqlKit 里每行是一家店一天的销售汇总。看第一行，11 月 1 日「Store, East」有 16 笔已付款订单，净销售额为 2,232.44 美元。</figcaption>
</figure>

<figure class="report-figure">
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver 社区版运行修正后的 11 月月报，结果区显示 11 月 1 日各店数据，初次加载 200 行。" />
  </a>
  <figcaption>DBeaver 的第一行也是 16 笔，净销售额为 223,244 美分。按这次的设置，DBeaver 每次加载 200 行。</figcaption>
</figure>

11 月的 6,128 笔订单里，有 5,717 笔付了款。一共收了 747,252.09 美元，退了 58,139.08 美元。把 360 行的净额加起来，得到 **689,113.01 美元**，和财务的数对上了。

## 用 MCP 补回归测试

订单 10001 和 11412 正好可以留作回归测试。前一笔的付款和退款都算了两遍，后一笔只有退款扣了两遍。Ultimate 自带 [SqlKit MCP Bridge](/zh/docs/sqlkit/mcp-bridge)。通过这个桥接服务，Codex 在项目里写测试时就能直接查询你授权的 SQLite 样本库。

1. 把样本连接的 AI 权限设为「只读」，其他连接设为「无权限」。逐个检查有没有单独设置过权限。
2. 打开「设置 → MCP 桥接」，确认服务已经启动，再用下面的命令在 Codex 里注册。SqlKit 1.1.0 要求 MCP 包的版本至少是 0.1.15。
3. 运行 `codex mcp list` 查看注册结果。新开一个会话，让 Codex 列出它能看到的连接。如果出现了测试范围以外的库，先停下来检查授权。

```bash
codex mcp add data-studio -- npx -y @geek-fun/data-studio-mcp@latest
```

<figure class="report-figure">
  <a href="/blog/sqlite/bridge-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/bridge-zh.webp" width="2516" height="2264" loading="lazy" decoding="async" alt="SqlKit 的 MCP 桥接设置页选中了 Codex 和只读权限，当前没有活动会话。" />
  </a>
  <figcaption>我们在 SqlKit 里演示了配置过程，没有实际发起 MCP 会话。服务启动了也可能还没有客户端接入，连上后记得看一眼会话列表。</figcaption>
</figure>

数据库凭据留在 SqlKit 里，查询结果仍有可能传给模型。确认 Codex 只能看到样本库后，我们会先让它复现错误，再核对修正后的明细。

> 用只读查询复现差额。先写个回归测试，确认现在的报表通不过，再给出修改 SQL 的建议。金额用整数美分，没有退款的订单也要保留。
>
> 订单 10001 的净额应该是 10,000 美分，11412 应该是零。多算和少算的钱有可能正好抵消。请按日期和门店，把改好的报表和财务那份逐行对一下。

案例包里的 <a href="/examples/check-close.py" download>Python 脚本</a>会先查这两笔订单，再核对 360 行里每个字段的值。哪怕整月的净额正好是 68,911,301 美分，只要有一家店某天的数字不对，脚本也能查出来。

DBeaver 26.3 的付费桌面版也有[本地 MCP 服务](https://dbeaver.com/docs/dbeaver/Model-Context-Protocol-Server/)。把连接交给编程助手之前，同样要先设成只读。

## 发给财务前核对 CSV {#check-the-comma-before-you-migrate}

我们把 <a href="/examples/sqlkit-november.csv" download>SqlKit 导出的 CSV</a> 和 <a href="/examples/dbeaver-november.csv" download>DBeaver 导出的 CSV</a> 逐行比了一遍。两份文件各有 360 行，每行 6 个字段，全部一致。

接着我们在 DBeaver 里勾选「Use fetched rows」，又导出了<a href="/examples/dbeaver-fetched.csv" download>一份只有 200 行的 CSV</a>。最后一行是 Central 店 11 月 17 日的销售额。前 200 行一处都没错，只抽查开头几行，根本看不出后面少了 160 行。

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

用<a href="/examples/sqlite-product-mix.sql" download>商品销量查询</a>能查到，零售顾客一共下单买了 1,250 块电池。扣掉退货，还剩多少块？退款记录只关联到订单。光看这几张表，分不清退回来的是电池还是同一单里的其他商品。

## 换用 SqlKit 要花多少钱？ {#plans}

如果仓库把退货明细存在 MongoDB 里，我们会从 SqlKit 复制订单号，到 [DocKit](/zh/download#dockit) 里查这单退了什么。两款客户端的社区版都永久免费。用 DocKit 浏览 MongoDB 文档、用 PartiQL 查询 DynamoDB，都不用升级。

DBeaver 社区版不含 [MongoDB](https://dbeaver.com/docs/dbeaver/MongoDB/) 和 [DynamoDB](https://dbeaver.com/docs/dbeaver/AWS-DynamoDB/) 的官方驱动。包含这两个驱动的个人订阅里，最便宜的是 Lite，一年 113 美元。

**SqlKit 和 DocKit 共用一份 GEEKFUN Data Studio Ultimate 订阅。** 如果你已订阅 SqlKit 旗舰版，用同一个账号登录 DocKit 就能使用 AI 助手和 MCP 桥接，无需再付费。模型由你自己提供。

<div class="report-table">

| 个人订阅（美元） | 月付 | 年付 |
| --- | ---: | ---: |
| **GEEKFUN Data Studio Ultimate** | **$9.90** | **$99** |
| DBeaver Lite | $12 | $113 |
| DBeaver Enterprise | $26 | $255 |
| DBeaver Ultimate | 仅年付 | $510 |

</div>

按 2026 年 12 月 17 日的公开价格算，两款应用都用旗舰版，每年比订阅 [DBeaver Lite](https://dbeaver.com/edition/) 少花 **14 美元**。

换工具之前，建议先[下载 SqlKit 社区版](/zh/download#sqlkit)，把上个月的报表跑一遍。核对整份导出文件，再试试团队常用的 [JDBC 驱动](https://dbeaver.com/docs/dbeaver/Driver-Manager/)，确认没问题再迁移常用查询。在 SqlKit 里，[SSH、交互式关系图和批量迁移](/zh/docs/sqlkit/capabilities#requirements)需要旗舰版。

想知道 MCP 能帮上多少忙，可以[免费试用 Ultimate 7 天](/zh/pricing#trial)，不用绑信用卡。让 Codex 给订单 10001 和 11412 写个回归测试，看看两种错误能不能都查出来。用得顺手，再[按月或按年订阅](/zh/pricing#pricing)。
