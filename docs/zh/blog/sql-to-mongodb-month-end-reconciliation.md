---
title: "从 SQL 查到 MongoDB，月底这五笔退款对上了吗？"
cardTitle: "五笔退款，两件退货，月报里怎么只有一件？"
description: "从 SQLite 的退款明细查到 MongoDB 的仓库记录，找出重复投递和跨月写入的消息。下载样本库和查询，复现月末看板当时能看到的签收数。"
summary: "财务退了五笔钱，仓库收到了两件退货，11 月的看板上却只有一件。三个数字都没错。售后还得追一个包裹，但该联系谁？"
tags: ["SQLite", "MongoDB", "SqlKit", "DocKit"]
cover:
  src: /blog/month-end/cover-zh.webp
  thumbnail: /blog/month-end/thumb-zh.webp
  alt: "仓库在 11 月 30 日 23:54 扫码，14 分钟后，记录在 12 月 1 日 00:08 写入 MongoDB，时间均为 UTC。"
---

# 从 SQL 查到 MongoDB，月底这五笔退款对上了吗？

12 月 1 日，相机店的售后负责人拿到四个订单号，准备给还没寄回商品的顾客发提醒。

财务有五笔退款，看板上却只有一条签收记录。拿五减一，似乎该发四条提醒。把记录查完，我们发现**一条都不用发**。两笔钱是补差价，两件退货仓库已经收了。剩下那个包裹，要找承运商查。

下面从这四个订单号开始，看看每一步能排除哪种情况。案例使用 2026 年 11 月的模拟数据，时间统一用 UTC。

<a href="/examples/month-end/month-end.zip" download>下载对账案例包（ZIP）</a>。里面有一个包含七张表、8,093 笔订单的 SQLite 样本库，另有 2,394 条仓库消息、三段查询和一份 Python 脚本。想先看结果，解压后在目录里运行 `python3 reconcile.py`，全程可以离线完成。想自己查一遍，先打开退款表。

## 财务退了哪几笔钱？

用 [SqlKit](/zh/docs/sqlkit/sqlite-gui-client) 或其他 SQLite 客户端打开 `sales.sqlite`，运行 `return-cases.sql`。查询范围是工单上的四笔订单，只看 12 月 1 日之前已结清的退款。

<<< @/public/examples/month-end/return-cases.sql

<figure>
  <a href="/blog/month-end/orders-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/orders-zh.webp" alt="SqlKit 查询结果中有四笔订单、五笔退款。订单 10001 出现两次，两行的扣款总额都是 12,000 美分。" width="3324" height="1890" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>每行对应一笔退款。最后一列相加，财务一共退了 281.39 美元。</small></figcaption>
</figure>

先看订单 **10001**。顾客分两次付款，每次 60 美元。店里在 11 月 3 日退了 15 美元，7 日又退了 5 美元。我们已经在关联前把付款按订单求和，但这笔订单的 120 美元仍会在退款明细里出现两次。要算退款总额，加的是 `refund_cents`。直接把 `gross` 一列加起来，就会把这位顾客付的钱算两遍。

记下五个退款号 **1、2、340、1232 和 1251**，同时保留各自的订单号，待会儿用来核对仓库消息有没有串单。光看财务流水，还不知道哪些顾客需要寄回商品。

## 退了钱，就一定有包裹吗？

用 `mongoimport` 把 `warehouse-events.jsonl` 导入本机一个空的测试集合，执行一次即可。后面的排查只需读取权限。

```bash
mongoimport --db ops --collection warehouse_events --file warehouse-events.jsonl
```

在 [DocKit 的 MongoDB 编辑器](/zh/docs/dockit/mongodb-workspace)或 `mongosh` 中打开 `ops` 库，运行 `history.js`。先看所有类型的消息。只查签收记录，很容易漏掉两笔无需退货的退款。

<<< @/public/examples/month-end/history.js

<figure>
  <a href="/blog/month-end/history-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/history-zh.webp" alt="DocKit 显示 11 条消息，列出了退款号、订单号、事件类型、投递次数、发生时间和写入时间。" width="3164" height="1864" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>先看 type 列，再比对两条 event_id 为 R340-received 的消息。</small></figcaption>
</figure>

订单 10001 下的退款 **1 和 2** 都有 `price_adjustment` 记录。店里给顾客补了差价，相机背带和斜挎包都留在顾客手里。五笔退款里，只有三笔涉及实物退货。

再看退款 **340**。11 月 7 日 15:10，仓库发来一条 `R340-received`，15:12 又重发了一次。两条消息的 MongoDB `_id` 不同，但 `event_id` 和扫码时间都一样。直接数文档，就会把同一个包裹算成两件。

## 这次扫码该算在哪个月？

在这份数据里，`occurred_at` 是仓库实际扫码的时间，`recorded_at` 是报表系统收到记录的时间。两个字段都用固定长度的 UTC 字符串保存。11 月结账的截止点是 12 月 1 日零点。

运行 `receipts.js`，先筛选截止前发生的签收，再按源事件的 `event_id` 合并重复投递。每组保留最早的 `recorded_at`，就知道看板最早什么时候能查到这次扫码。

<<< @/public/examples/month-end/receipts.js

<figure>
  <a href="/blog/month-end/mongo-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/mongo-zh.webp" alt="聚合结果里，退款 340 的签收消息投递了两次，退款 1232 的扫码时间和写入时间跨了月。" width="2608" height="1784" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>每行代表一次扫码。看 first_seen 这一列，就能判断月底结账时看板能否算上它。</small></figcaption>
</figure>

差别出在退款 **1232**。仓库在 **11 月 30 日 23:54** 扫了码，系统到 **12 月 1 日 00:08** 才收到记录。只隔了 14 分钟，财务和仓库问的两个问题就有了不同的答案。

- **月底那一刻，看板里有几件？** 只数 `first_seen` 早于 `2026-12-01T00:00:00Z` 的行，只有退款 340 对应的那一件。
- **截至月底，仓库实际收到了几件？** 两件。退款 1232 对应的包裹也在 11 月扫了码。

要复现当晚的看板，在第一步 `$match` 中保留 `occurred_at` 条件，再加上 `recorded_at: { $lt: "2026-12-01T00:00:00Z" }`。去掉这条附加条件，得到的就是补齐迟到消息后的结果。保存月报时，给两份结果分别标上“结账时所见”和“补录后复算”，方便下个月追溯。

这里还有个前提。样本里每件包裹只有一次签收扫码。如果同一件包裹被扫了两次，系统又生成了不同的事件号，按 `event_id` 去重就不够了。还得拿到包裹号，并约定哪一类扫码才算正式签收。

## 售后还要找谁？

签收结果里没有退款 **1251**。回头看完整记录，订单 **15430** 的最后一条消息停在 11 月 28 日，状态是 `in_transit`，运输中。售后可以拿订单号请承运商查件。仅凭没有签收记录，还无法断定顾客没寄出，或是包裹已经丢失。

如果你用 [DocKit Data Studio](/zh/docs/dockit/agentic-datastudio)，可以给样本连接设好只读权限，让助手把每个判断和对应的记录一起列出来。

> **售后**　退款 1、2、340、1232、1251 里，哪些需要退货？逐笔给我看依据，先别动库存。
>
> **追问**　回到 UTC 时间 12 月 1 日零点，当时系统里能看到几件？今天重跑又多了哪一件？该把哪个订单号交给承运商？

<figure>
  <a href="/blog/month-end/receipts-zh.webp" target="_blank" rel="noopener">
    <img src="/blog/month-end/receipts-zh.webp" alt="DocKit Data Studio 模拟对话区分了差价补偿、消息重发、迟到的扫码记录和仍在途的包裹。" width="2544" height="1748" loading="lazy" decoding="async" />
  </a>
  <figcaption><small>根据查询结果编写的对话示例。需要承运商核查的是订单 15430。</small></figcaption>
</figure>

我们在 SQLite 和 MongoDB 8.0 上执行了查询，再把结果载入 SqlKit 1.1.0 和 DocKit 2.1.0 的界面截图。对话是模拟的。运行文中的查询和 Python 核对脚本都无需接入模型或订阅 AI 服务。

## 月报最后怎么写？

把退款金额和签收件数分开列。财务已经结清的五笔退款合计 **281.39 美元**。迟到的仓库消息会改变签收件数，退款金额保持不变。

离线脚本会按退款号核对订单号，再分别统计结账时能看到的签收数和补录后复算的签收数。输出的前四列如下。

```text
refund  order  at_close  restated
     1  10001         0         0
     2  10001         0         0
   340  11412         1         1
  1232  15351         0         1
  1251  15430         0         0
```

同样是两列零，处理方式却不同。前两笔是差价补偿，售后可以结单。最后一笔还在途中，要请承运商核查订单 15430。
