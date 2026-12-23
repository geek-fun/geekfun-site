---
title: "DocKit 与 MongoDB Compass 实测对比，怎么选 MongoDB 客户端？"
description: "用同一批 2,400 笔订单实测 DocKit 和 MongoDB Compass。对比文档查询、聚合调试、执行计划、跨库核对、AI 与 MCP，看看哪些场景值得订阅旗舰版。"
sidebar: false
pageClass: dockit-comparison
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-mongodb-compass
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dockit-vs-mongodb-compass
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-mongodb-compass
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dockit-vs-mongodb-compass
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "用同一批 2,400 笔订单实测 DocKit 和 MongoDB Compass。对比文档查询、聚合调试、执行计划、跨库核对、AI 与 MCP，看看哪些场景值得订阅旗舰版。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

<script setup>
import ComparisonShots from '../../../.vitepress/theme/components/product/ComparisonShots.vue'
</script>

# DocKit vs MongoDB Compass

经常要核对 MongoDB 和 Elasticsearch 或 OpenSearch 里的数据，**用 DocKit 更顺手**。两边的查询可以开在同一个窗口里。用旗舰版时，Codex 等编程助手还能通过 MCP 复用这些连接，帮你查数据。

如果日常工作主要是调聚合管道、分析慢查询，**建议保留 [MongoDB Compass](https://www.mongodb.com/products/tools/compass)**。哪一步改变了记录数，MongoDB 最后选了哪个索引，Compass 都有专门的视图。

我们是 DocKit 的开发团队。这次在同一台 Mac 上，用 DocKit 2.1.0 和 Compass 1.54.1 连接同一个 MongoDB 8.0.38 实例，查了同一批 [2,400 笔合成订单](#test-data)。下文截图来自这两个桌面客户端。

<div class="comparison-actions">
  <a class="gf-btn gf-btn-primary" href="/zh/download#dockit">下载 DocKit</a>
  <a class="gf-btn gf-btn-secondary" href="https://console.geekfun.club/subscribe?intent=trial">试用旗舰版</a>
</div>

## 两款 MongoDB 客户端怎么选？ {#comparison}

| 日常工作 | DocKit | MongoDB Compass |
| --- | --- | --- |
| 查文档 | 写 `find()`，结果可以切换表格、树形或 JSON 视图。 | 在 Documents 里填筛选条件，在 Options 里选字段、排序、限制条数。 |
| 写聚合 | 把完整的 `aggregate()` 和相关查询写在一起。 | 可以直接写管道，也可以逐阶段查看输入和输出。 |
| 查慢查询 | 在编辑器里核对命中数，在旗舰版的管理页查看集合统计。 | 打开 Explain，查看实际使用的索引和扫描量。 |
| 看结构 | 在查询结果里展开嵌套字段，逐条看原文。 | 用 [Schema](https://www.mongodb.com/docs/compass/schema/) 查看抽样文档的字段类型和分布。 |
| 跨库核对 | 同一个窗口可以打开 MongoDB、Elasticsearch、OpenSearch、DynamoDB 和 EasySearch。 | 查独立的 Elasticsearch 或 OpenSearch 集群需要另开工具。 |
| 跳板机 | 旗舰版可以让多个连接共用一份 SSH 配置。 | 在连接窗口设置[代理或 SSH 隧道](https://www.mongodb.com/docs/compass/connect/advanced-connection-options/ssh-connection/)。 |
| 导入导出 | 查询结果可导出为 CSV 或 JSON。旗舰版支持批量导入导出。 | 可在集合里[导入导出 JSON 或 CSV](https://www.mongodb.com/docs/compass/import-export/)。 |
| AI 查询 | 旗舰版可选云端或本地模型，同一段对话可添加多个数据源。 | 用自然语言生成 MongoDB 筛选条件或聚合管道。 |
| 编程助手 | 旗舰版通过本地 MCP 桥接服务复用已保存的连接。 | MongoDB 另行提供 [MCP 服务器](https://www.mongodb.com/docs/mcp-server/)。 |

## 查文档，复用已有查询 {#documents}

同事发来一段筛选条件，在 Compass 里可以直接粘贴到 **Documents**。例如输入 `{ _id: "ORD-10106" }`，展开 `shipments`，就能看到这笔订单分了两个仓库发货。如果刚接手这个库，想知道有多少文档缺少这个字段，可以先去 Schema 看样本。

在 [DocKit 的 MongoDB 编辑器](/zh/docs/dockit/mongodb-workspace)里，我们把查订单和查包裹的两条语句放在一起，点行首的运行按钮就能单独执行。客服经常问到拆单发货的情况，把这两条查询存进同一个本地文件，下次改一下订单号就能再查。

<ComparisonShots label="两款客户端中的同一份订单文档" :shots="[
  { name: 'DocKit', src: '/dockit/compass/dockit-document.webp', caption: '在 DocKit 树形视图里展开 shipments，可以看到 SEA 和 PDX 两个仓库发出的包裹。' },
  { name: 'Compass', src: '/dockit/compass/compass-document.webp', caption: 'Compass 的 Documents 视图展开了两个包裹，邮编 02205 也保留了开头的零。' }
]" />

把 Compass 里保存的筛选条件放进 `db.orders.find(...)` 的第一个参数，要显示哪些字段写在第二个参数里，排序和数量限制接在后面。下面这条查询按下单时间倒序，取网站上最近的 25 笔已付款订单。下单时间相同时，再按订单号排序。

```javascript
db.orders.find(
  { marketplace: "web", state: "paid" },
  { _id: 1, "shipments.parcel": 1 }
).sort({ orderedAt: -1, _id: 1 }).limit(25)
```

## 调试聚合管道，哪一步改变了计数？ {#aggregation}

聚合结果和预期对不上时，Compass 的[可视化管道编辑器](https://www.mongodb.com/docs/compass/aggregation-pipeline-builder/)更方便。把管道数组粘到 **Text**，切到 **Stages**，选中某个阶段，就能对照这一步前后的数据。

比如，网站上已付款的订单里，有多少笔还有包裹在途？第一步匹配到 727 笔订单。经过 `$unwind`，每行代表一个包裹。此时筛选 `in_transit` 再计数，得到的是 **249 个在途包裹**。先按订单号分组再计数，结果是 **229 笔订单**。两者相差 20，正好有 20 笔订单各有两个包裹在途。

<ComparisonShots label="同一条六阶段聚合管道" :shots="[
  { name: 'Compass', src: '/dockit/compass/compass-aggregation.webp', caption: 'Compass 在第二次 $group 左侧显示输入样本，右侧显示汇总后的订单数和包裹数。' },
  { name: 'DocKit', src: '/dockit/compass/dockit-aggregation.webp', caption: 'DocKit 在同一页显示完整管道和 JSON 结果，分别是 229 笔订单和 249 个包裹。' }
]" />

阶段预览可能只显示样本。我们在 Compass 里点 **Run** 跑完全部数据，又在 DocKit 里执行了相同的六个阶段，两边的结果一致。管道调好以后，日常复查用 DocKit 就很顺手，汇总数字有疑问，直接在旁边补一条查询看原始订单。

## 这次查询到底用了哪个索引？ {#explain}

在 DocKit 里执行 `db.orders.countDocuments({ marketplace: "web", state: "paid" })`，可以核对命中的 727 笔订单。我们又在 2.1.0 的编辑器里给 `find()` 追加了 `.explain("executionStats")`，得到 100 份普通文档和一条结果截断提示。想看执行计划，建议直接用 Compass 或 `mongosh`。

同样的筛选条件，在 [Compass 的 Explain 视图](https://www.mongodb.com/docs/compass/query-plan/)里能看到 `IXSCAN` 和后续的 `FETCH`。MongoDB 用了由 `marketplace`、`state` 和 `orderedAt` 组成的复合索引，检查了 727 个索引键、727 份文档，最终返回 727 份文档。

<ComparisonShots label="核对命中数与检查执行计划" :shots="[
  { name: 'Compass', src: '/dockit/compass/compass-explain.webp', caption: 'Compass 显示这次查询用到的索引、扫描量和实际返回的文档数。' },
  { name: 'DocKit', src: '/dockit/compass/dockit-count.webp', caption: 'DocKit 单独执行 countDocuments 得到 727，上方另一条语句的 25 条限制不影响计数。' }
]" />

## 在一个窗口里核对 MongoDB 和 Elasticsearch {#cross-database}

如果业务数据写入 MongoDB，搜索结果来自独立的 Elasticsearch 集群，用 Compass 查完原文后，还要切到另一个工具查索引。在 DocKit 社区版里，我们保留了 MongoDB 的查询，切到隔壁标签页执行 `GET /orders_search/_doc/ORD-10106`。

<ComparisonShots label="在 DocKit 的两个标签页核对同一笔订单" :shots="[
  { name: 'MongoDB', src: '/dockit/compass/dockit-mongodb.webp', caption: 'MongoDB 原文有两个包裹，更新时间是 UTC 10:45。' },
  { name: 'Elasticsearch', src: '/dockit/compass/dockit-elasticsearch.webp', caption: 'Elasticsearch 副本里只有 PKG-105-0，更新时间是 UTC 09:45。' }
]" />

两边的订单状态都是 `paid`，只看状态就会漏掉这次差异。我们在测试副本里刻意少放了包裹 `PKG-105-1`，并把更新时间设早了一小时。线上遇到这种情况，可以拿订单号和这段时间去查索引任务的日志。至于是任务失败，还是转换数据时丢了第二个包裹，单靠这两条记录还无法判断。

## AI 辅助查询、本地模型和 MCP {#ai}

查单个集合时，[Compass 的自然语言查询](https://www.mongodb.com/docs/compass/query-with-natural-language/prompt-natural-language-query/)就能帮你生成筛选条件或聚合管道。按 [MongoDB 的说明](https://www.mongodb.com/docs/compass/query-with-natural-language/)，这项功能会将提示词和数据库结构信息发送给 Microsoft 和 OpenAI 处理。团队对数据外发有要求的话，启用前要先核对这一点。

要让 AI 同时查订单库和搜索索引，可以在 DocKit 旗舰版的 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio) 里添加两个连接。模型由你选，想在本机推理可以用 Ollama 或 LM Studio。我们给两个数据源都选了「本次对话只读」，核对权限后写下了这条示例提问。

> 帮我对比 MongoDB 和 Elasticsearch 里的订单 ORD-10106。分别列出两边的包裹编号和 UTC 更新时间。搜索结果少了哪个包裹？

<ComparisonShots label="Data Studio 对话中的数据源权限" :shots="[
  { name: 'DocKit', src: '/dockit/compass/dockit-permissions.webp', caption: 'MongoDB 数据源只允许读取，写入和管理操作均被禁用。输入框里是尚未发送的提问。' }
]" />

我们实际用 Codex 通过 [DocKit 的 MCP 桥接服务](/zh/docs/dockit/mcp-bridge) 读取了两个数据源，核对出同一个缺失的包裹。单独跑计数查询，也确认了有 229 笔订单还有包裹在途，其中 20 笔各有两件。

接入外部编程助手时，还要检查[每个连接的 AI 权限](/zh/docs/dockit/ai-permissions)。Data Studio 里的「本次对话只读」只对当前对话生效。外部工具执行前是否弹窗确认，由 MCP 客户端控制。

## 价格和切换成本 {#pricing}

Compass 无需单独购买许可。用 DocKit 社区版就可以打开两个标签页核对数据、导出查询结果。[旗舰版](/zh/pricing)按美元计价为每月 9.90 美元或每年 99 美元，同一份订阅也能用 SqlKit。云端模型的费用由服务商另计。

如果团队已经在用 Compass，可以挑一张以前处理过的工单，在[七天试用期](https://console.geekfun.club/subscribe?intent=trial)里用平时写代码的助手再查一遍。比如你正在看索引同步逻辑，能否让助手直接读两个库，列出同一笔订单缺失的字段？如果这类排查每周都要做，省下的就是来回切换工具、复制查询和结果的时间。

在这台 Mac 上，用 `du -sk` 测得 DocKit 安装后占用约 **148 MiB** 磁盘空间，Compass 约 **406 MiB**。这里只统计应用包实际占用的磁盘空间，下载大小、运行内存和启动速度需要单独测量。

## 测试数据与复现方法 {#test-data}

::: details 用同一批数据复核结果
[下载合成订单和查询文件（ZIP）](/examples/mongodb-compass-orders.zip)。在临时 MongoDB 实例中创建空集合 `fulfillment_lab.orders`，导入 `orders.json`。按 README 的说明建立复合索引。压缩包里也有可选的 Elasticsearch 8.2.3 示例。

在 Compass 的 **Aggregations → Text** 里粘贴 `pipeline.json` 中的数组。在 DocKit 里选中 `fulfillment_lab`，把数组放进 `db.orders.aggregate(...)` 执行。两边都应得到 `{ "orders": 229, "parcels": 249 }`。如果不想启动搜索集群，可以直接打开 `orders-search.json` 核对旧副本。

上面的聚合结果来自两个桌面编辑器。本次 Codex 通过 MCP 查文档、列索引和计数都成功了，但调用聚合时没能解析管道参数。
:::

## 常见问题

### 在 Linux 上可以用 DocKit 替代 MongoDB Compass 吗？

日常查文档、写聚合、跨库核对数据都可以。[DocKit 的 Linux 下载页](/zh/download#dockit)提供 x86-64 的 AppImage、DEB 和 RPM 包。两个客户端也都支持 macOS 和 Windows。如果经常逐阶段调试管道，或者用到 [Compass 内置的 MongoDB Shell](https://www.mongodb.com/docs/compass/embedded-shell/)，建议保留 Compass。

### 原来的 MongoDB Atlas 连接串能复用吗？

直连时，把 Atlas 连接串粘贴到 [DocKit 连接窗口](/zh/products/dockit/mongodb-gui-client#getting-started)的 **URI Auth**。通过旗舰版的 SSH 隧道连接时，需要使用单主机的 `mongodb://` 地址。`mongodb+srv://` 和多主机 URI 请用直连，详见 [SSH 连接说明](/zh/docs/dockit/remote-connections)。

### 对比 MongoDB 和 Elasticsearch 需要订阅旗舰版吗？

社区版就能在两个标签页里分别执行查询。需要在一段 AI 对话里查两个库、接入 MCP、使用 SSH 隧道、管理集合或[批量导入导出](/zh/docs/dockit/import-export)时，再考虑旗舰版。
