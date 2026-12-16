---
title: "SqlKit 能替代 DBeaver 吗？用 SQLite 实测月末对账和 CSV 导出"
description: "用 8,093 笔模拟订单实测 SqlKit 和 DBeaver 社区版。下载 SQLite 样本库、查询和两份 CSV，复现为什么同一份 360 行的月报可能只导出 200 行。"
date: 2026-12-17
summary: "两款客户端都能导出完整的 360 行月报。在 DBeaver 里选择「只导出已加载的行」后，文件只到 11 月 17 日。前 200 行一条也没错，后面却少了 160 行。"
tags: ["SqlKit", "SQLite", "DBeaver"]
cover:
  screenshot: true
  src: /blog/sqlite/sqlkit-report.webp
  width: 2784
  height: 1824
  alt: "SqlKit 左侧列出七张 SQLite 表，右侧为 11 月销售对账查询，下方显示 360 行结果中的前 100 行。"
---

# SqlKit 能替代 DBeaver 吗？用 SQLite 实测月末对账和 CSV 导出

如果你平时用 DBeaver 打开本地 SQLite 文件、跑一段保存好的 SQL，再把 CSV 发给同事，**SqlKit 社区版就能完成这套工作**。我们逐行核对了两款客户端导出的完整月报，每个字段都相同。如果你常常需要在“只导出已加载的数据”和“重新查库”之间切换，DBeaver 的导出向导可以直接选。

我们是开发 SqlKit 的极客范团队。2026 年 12 月 17 日，我们在同一台 Mac 上，用 SqlKit 1.1.0 和 DBeaver Community 26.3.0 打开同一个 SQLite 文件。整个过程只用到免费功能，测试期间没有改动数据。这次没测启动速度和内存占用。

## 实际导出了多少行？ {#what-changes-when-you-switch}

<div class="report-table">

| 导出方式 | 行数 | 截至 | 净额（美分） |
| --- | ---: | --- | ---: |
| SqlKit 导出 CSV | 360 | 11 月 30 日 | 68,911,301 |
| DBeaver 重新查库 | 360 | 11 月 30 日 | 68,911,301 |
| DBeaver 只导出已加载的行 | 200 | 11 月 17 日 | 36,098,008 |

</div>

<a href="/examples/dbeaver-fetched.csv" download>只有 200 行的那份 CSV</a> 可以正常打开，表头和前 200 行都对，最后一条却是 11 月 17 日 Central 门店的记录。只抽查开头几行，看不出后面还少了 **160 行**。

看 <a href="/blog/sqlite/sqlkit-report.webp" target="_blank" rel="noopener">SqlKit 窗口原图</a>底部的 `Showing 1–100 of 360 rows`。我们停留在第一页，点击结果工具栏的导出按钮，四页数据都写进了文件。这次验证的范围是 360 行。SQL 里的 `LIMIT` 或客户端的结果上限仍可能影响可导出的行数。

<figure>
  <a href="/blog/sqlite/dbeaver-report.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-report.webp" width="4064" height="2384" loading="lazy" decoding="async" alt="DBeaver 社区版运行相同的 SQLite 月报，下方是 11 月 1 日各门店的记录和首次加载的 200 行。" />
  </a>
  <figcaption>DBeaver 首次加载了 200 行。两次导出前，我们都让表格停在顶部。点击图片可以放大查看底部状态栏。</figcaption>
</figure>

## 在两个客户端里跑同一份月报 {#run-the-same-query-in-both-clients}

先下载 <a href="/examples/sales.sqlite" download>SQLite 样本库 sales.sqlite（1.4 MiB）</a>和<a href="/examples/sqlite-sales.sql" download>月末对账 SQL</a>。库里的数据全部由脚本模拟生成，文中的查询只读。

这家摄影器材店有 12 个销售点，网店也算一个。库里有 1,800 位客户、12 种商品、8,093 笔订单、20,156 条商品明细、9,855 条支付记录和 1,834 条退款记录。订单日期从 10 月 25 日跨到 12 月 3 日，漏掉日期条件就会把其他月份的订单算进来。

1. **SqlKit** 打开「连接 → 新建连接」，选择「SQLite → 文件 → 打开」，选中 `sales.sqlite` 并测试连接。保存后连接数据库，新建查询。[SQLite 驱动](/zh/docs/sqlkit/sqlite-gui-client#sqlite)已内置。
2. **DBeaver** 新建 [SQLite 连接](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/)，在 Path 里选择同一个文件，打开这个连接的 SQL 编辑器。本次使用新工作区时，DBeaver 提示下载 Xerial SQLite JDBC 3.55.0.0。需要离线工作的话，建议联网时先测试一次连接。
3. 在两个编辑器里分别粘贴并运行完整语句。先别在结果表里加筛选条件，核对首行数据后再导出。

### 哪些款项算进 11 月？

店长要按下单日核对各销售点的净收入。只看 **11 月下单的订单**，退款算到 11 月底。样本里的成功扣款都发生在下单当天。一笔订单即使分两次付款也只计一单，后来全额退款的订单仍计入已付款订单数。12 月 1 日前已结算的退款扣回原下单日。10 月下单、11 月退款的记录不在这张报表里。

<<< @/public/examples/sqlite-sales.sql

11 月共下单 6,128 笔，其中 5,717 笔至少成功扣过一次款。按 30 天和 12 个销售点汇总，共 360 行。扣款合计 74,725,209 美分，减去已结算的退款 5,813,908 美分，净额为 68,911,301 美分。

## 导出前要核对哪些设置？ {#check-the-comma-before-you-migrate}

在 **SqlKit** 的[查询结果工具栏](/zh/docs/sqlkit/query-editor#browse-and-export-data)点击「导出 CSV」并保存文件。社区版就能导出查询结果。另一个用于[批量传输](/zh/docs/sqlkit/import-export)的工作区需要旗舰版。

在 **DBeaver** 里右键点击结果表，选择 **Export data → CSV**。在 **Extraction settings** 选 **Query the database**，让它重新执行查询。保留逗号分隔符、表头和 UTF-8 编码，选择输出目录，点击 **Proceed**。其他格式可以参考 [DBeaver 导出文档](https://dbeaver.com/docs/dbeaver/Data-export/)。

要复现只有 200 行的文件，重新执行月报，停留在首批加载的 200 行。选择 **Use fetched rows**，保持 **Selected rows only** 和 **Selected columns only** 都未勾选，换个文件名保存。只想发一份样本给同事时，这个选项很方便。如果业务库还在写入，重新查库则可能读到刚刚发生的交易。

<figure>
  <a href="/blog/sqlite/dbeaver-extraction.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/dbeaver-extraction.webp" width="3932" height="2252" loading="lazy" decoding="async" alt="DBeaver 的 Extraction settings 选中 Use fetched rows，未勾选仅导出所选行或所选列。" />
  </a>
  <figcaption>这次选择只导出已加载的行，得到 200 条记录。要重新执行整条 SQL，选左侧的 Query the database。</figcaption>
</figure>

### 直接对比两个客户端导出的文件

下载 <a href="/examples/sqlkit-november.csv" download>SqlKit 导出的 CSV</a> 和 <a href="/examples/dbeaver-november.csv" download>DBeaver 导出的 CSV</a>。SqlKit 文件开头的三行如下。

```csv
order_day,store,paid_orders,gross_cents,refund_cents,net_cents
2026-11-01,"Store, East",16,244578,21334,223244
2026-11-01,Web,30,331489,27592,303897
```

DBeaver 给表头和日期也加了双引号。两个文件都把 `Store, East` 保留在同一列，也都保留了 `Café Market` 里的重音符号。直接比较文件内容会看到差异，用 CSV 解析器读取后，360 行的顺序和每行 6 个字段的值都一致。

把两个文件放在同一目录，运行这段 Python 3 代码即可复核。也可以把自己导出的文件改成相同的文件名再跑一次。

```python
import csv

def read_report(filename):
    with open(filename, encoding="utf-8-sig", newline="") as source:
        return list(csv.reader(source))

a = read_report("sqlkit-november.csv")
b = read_report("dbeaver-november.csv")
assert a == b, "两份 CSV 的内容不同"
assert len(a) == 361 and all(len(row) == 6 for row in a)
assert a[1][1] == "Store, East" and a[-1][:2] == ["2026-11-30", "Outlet"]
assert sum(int(row[5]) for row in a[1:]) == 68911301
print("360 行数据，每行 6 个字段，合计金额一致")
```

## 订单 10001 的金额为什么会翻倍？

两份 CSV 相同，也可能是同一段 SQL 把金额算错了。新开一个查询标签页，运行<a href="/examples/order-10001.sql" download>订单明细 SQL</a>，把商品、扣款和退款分开看。商品行用于核对订单原价，算资金进出时只看扣款和退款。

<<< @/public/examples/order-10001.sql

<figure>
  <a href="/blog/sqlite/sqlkit-order.webp" target="_blank" rel="noopener">
    <img src="/blog/sqlite/sqlkit-order.webp" width="2784" height="1824" loading="lazy" decoding="async" alt="SqlKit 显示订单 10001 的相机背带和单肩包、两笔各 6000 美分的扣款，以及 1500 和 500 美分的两笔退款。" />
  </a>
  <figcaption>订单原价 12,000 美分，分两次退款共 2,000 美分，计入月报的净额应为 10,000 美分。</figcaption>
</figure>

如果直接按 `order_id` 连接两条付款和两条退款记录，就会得到四种组合。此时求和会把扣款算成 24,000 美分，退款算成 4,000 美分。改用 `SUM(DISTINCT cents)` 也会出错。两笔扣款恰好都是 6,000 美分，按金额去重就漏掉了一笔真实扣款。

所以月报先在付款表和退款表里分别按订单汇总，再用 `LEFT JOIN` 保留没有退款的已付款订单。我们还单独从两张表汇总了扣款和退款，核对整月金额。

## 采购同事想知道哪种商品卖得最多

企业客户和零售客户分别买得最多的是什么？运行<a href="/examples/sqlite-product-mix.sql" download>按客户类型统计商品销量的 SQL</a>。这条查询连接客户、订单、商品明细和商品表，用 `EXISTS` 检查订单是否成功扣款。分两次付款也不会把购买数量算两遍。

企业客户买得最多的是滤镜（Filter），共 326 件。零售客户买得最多的是电池（Battery），共 1,250 件。这里统计的是下单件数。退款记录只能追溯到订单，无法确定退回了哪种商品，因此也无法算出客户最终留下多少块电池。

## 哪些场景值得换？

如果每月都执行固定的 SQL，再交付一份标准 CSV，我们会选 [SqlKit 社区版](/zh/download#sqlkit)。如果报表依赖特定的 [JDBC 驱动](https://dbeaver.com/docs/dbeaver/Driver-Manager/)，或需要经常切换已加载结果和重新查询两种导出方式，我们会保留 DBeaver。

迁移其他工作前，也要核对 [SqlKit 的版本差异](/zh/docs/sqlkit/capabilities#requirements)。SSH 隧道、交互式 ER 图和批量传输都需要旗舰版。替换日常报表流程前，先拿一个已经结账的月份跑一遍，核对最后一天的记录和整月净额。
