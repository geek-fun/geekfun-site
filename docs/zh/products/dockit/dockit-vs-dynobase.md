---
title: "DocKit 与 Dynobase 对比，DynamoDB 客户端怎么选？"
description: "对比 DocKit 和 Dynobase 的 DynamoDB 查询、AWS SSO、AI 权限与订阅价格。用 2,400 笔订单核对查询结果，看 DocKit 如何在同一窗口查出 Elasticsearch 的旧数据。"
sidebar: false
pageClass: dockit-comparison
reviewed: '2026-12-22'
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dockit-vs-dynobase
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dockit-vs-dynobase
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "对比 DocKit 和 Dynobase 的 DynamoDB 查询、AWS SSO、AI 权限与订阅价格。用 2,400 笔订单核对查询结果，看 DocKit 如何在同一窗口查出 Elasticsearch 的旧数据。",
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

# DocKit vs Dynobase

客户说订单状态不对时，在 DocKit 里打开两个标签页，就能核对 DynamoDB 里的订单和 Elasticsearch 或 OpenSearch 里的副本。用旗舰版还可以让编程助手查这两个数据源。同一份订阅也包含 [SqlKit](/zh/products/sqlkit/)。

如果团队只用 DynamoDB，常做单表建模或查看 Streams，Dynobase 会更顺手。每天要给几十位客户跑同一条查询时，把它存成带参数的收藏，下次打开只要填客户 ID。

<div class="comparison-actions">
  <a class="gf-btn gf-btn-primary" href="/zh/download#dockit">下载 DocKit</a>
  <a class="gf-btn gf-btn-secondary" href="https://console.geekfun.club/subscribe?intent=trial">试用旗舰版</a>
</div>

我们是 DocKit 的开发团队。这次在 macOS 上用 DocKit 2.1.0 查了 2,400 笔模拟订单和 7,200 条状态记录。

由于 Dynobase 3.0.9 桌面版试用已到期，我们用 [Dynobase 网页查询构建器](https://dynobase.dev/dynamodb-query-builder/)生成查询参数，再通过 AWS CLI 在同一个 DynamoDB Local 实例上执行。Dynobase 的截图都来自网页工具，桌面版功能以其官方文档为准。

## 价格和功能对比 {#feature-comparison}

| 选型要点 | DocKit | Dynobase |
| --- | --- | --- |
| 单人价格（美元） | [旗舰版](/zh/pricing)年付 99 美元，月付 9.90 美元，含 SqlKit | [Solo](https://dynobase.dev/#pricing) 年付 108 美元，也可以 199 美元买断 |
| 重复查询 | 保存 PartiQL 文件，也能在历史记录里找回可视化查询 | [带参数的收藏](https://dynobase.dev/dynamodb-query-workspace/)可以在每次执行时填入不同的值 |
| AWS 连接 | 社区版支持本地端点和访问密钥，旗舰版增加 AWS 配置文件、SSO 和 Assume Role | 可跨 AWS 配置文件和已加载的区域[搜索表名](https://dynobase.dev/dynamodb-table-search/) |
| 建模与管理 | 在旗舰版的[管理面板](/zh/docs/dockit/dynamodb-manage-metrics)查看二级索引、管理已有表 | [单表建模](https://dynobase.dev/)、记录变更历史、查看 Streams |
| AI 工具 | 旗舰版支持在一次对话中查询多个数据源，可按连接设置 MCP 权限 | Dynobase AI 生成代码，MCP 服务默认只读 |

我们在 {{ $frontmatter.reviewed }} 核对了价格。两款客户端都支持 macOS、Windows 和 Linux。在同一台 Apple Silicon Mac 上，我们用 `du -sk` 测量了安装后两个 `.app` 包的磁盘占用。DocKit 通用版占 **148.2 MiB**，Dynobase arm64 版占 **550.9 MiB**。

## 可视化查询和 PartiQL，哪种更适合反复查单？ {#query-builder}

客服查暂缓发货的订单，往往只需要换个商户 ID。用 [Dynobase 桌面版](https://dynobase.dev/dynamodb-query-workspace/)时，可以把商户 ID 设为参数，同事打开收藏后填入新值就能查。

在 [DocKit 编辑器](/zh/docs/dockit/dynamodb-query-editor)里，我们先用 **Query UI** 筛出暂缓发货的订单，再用 PartiQL 只取需要的五列，方便对照金额和更新时间。把语句存成 `.partiql` 文件，同事也能一起核对查询条件。

```sql
SELECT "orderId", "status", "warehouse", "totalCents", "updatedAt"
FROM "FulfillmentOrders"
WHERE "merchantId" = 'shop-042'
  AND "status" = 'HOLD'
```

<ComparisonShots label="按商户查询暂缓发货的订单" :shots="[
  { name: 'DocKit UI', src: '/dockit/dynobase/dockit-query.webp', caption: 'DocKit 按分区键 merchantId 查找，再用 status 过滤，返回 4 笔订单。' },
  { name: 'PartiQL', src: '/dockit/dynobase/dockit-holds.webp', caption: 'DocKit 的 PartiQL 编辑器只显示选定的五列，便于逐笔核对金额和更新时间。' },
  { name: 'Dynobase 网页', src: '/dockit/dynobase/dynobase-builder.webp', caption: 'Dynobase 网页工具生成的 AWS CLI 查询把 merchantId 放在键条件里，把 status 放在过滤表达式里。' }
]" />

DocKit 和 AWS CLI 查到了相同的 4 笔订单，合计 **871.38 美元**。为什么 CLI 返回的 `ScannedCount` 是 20？DynamoDB 先按分区键读出这个商户的 20 笔订单，再[按状态过滤](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.FilterExpression.html)。商户的订单越多，光看返回的行数就越容易低估读取量。

## 跨商户查订单，怎么选二级索引？ {#secondary-index}

Dynobase 的可视化查询构建器能[自动匹配索引](https://dynobase.dev/dynamodb-query-workspace/)。DocKit 旗舰版的 **Manage** 面板能直接查看索引键和投影属性。我们查到 `ByDispatch` 的分区键是 `dispatchQueue`，排序键是 `updatedAt`，投影类型为 `ALL`，所以查这个索引也能取到订单金额。

<ComparisonShots label="DocKit 表管理和二级索引" :shots="[
  { name: 'Manage', src: '/dockit/dynobase/dockit-schema.webp', caption: 'DocKit 显示 2,400 笔订单，ByDispatch 索引处于 ACTIVE 状态。DynamoDB Local 不提供 CloudWatch 指标。' }
]" />

西雅图仓库要跨商户查一批订单。这些订单目前仍在暂缓发货队列里，最后更新时间在 11 月 27 日 UTC 16 点到 17 点之间。我们用 `ByDispatch` 索引查 `SEA#HOLD` 分区。在 DocKit 里用 PartiQL 指定时间范围，在 Dynobase 网页工具里选 **Begins With**，填入 `2026-11-27T16:`。这批时间戳都用 UTC，精确到秒，两种写法覆盖的是同一个小时。

<ComparisonShots label="按仓库和时间段查询全局二级索引" :shots="[
  { name: 'DocKit', src: '/dockit/dynobase/dockit-index.webp', caption: 'DocKit 用 PartiQL 查询 ByDispatch，西雅图仓库这一小时共有 11 笔符合条件的订单。' },
  { name: 'Dynobase 网页', src: '/dockit/dynobase/dynobase-index.webp', caption: 'Dynobase 网页工具生成的 Query 指定了索引名，并在排序键上匹配时间前缀。' }
]" />

我们逐笔核对了订单号、金额和更新时间。DocKit 和 AWS CLI 都查到 **11 笔订单，合计 1,352.75 美元**。订单一旦恢复发货，就会离开这个分区。要查它什么时候进过队列，得看历史记录。

## 订单已经打包，为什么搜索页还显示暂缓发货？ {#cross-database}

用 Dynobase 的 [Streams 查看器和记录历史](https://dynobase.dev/dynobase-vs-dynotable/)可以查到 DynamoDB 里的变更。要确认客户在搜索页能看到什么，还得查索引。在 DocKit 里，这两份数据可以开在同一个窗口里。

订单 `ORD-10829` 在 16:24 暂缓发货，17:24 已打包。我们特意在 Elasticsearch 里保留了早一小时的副本。在 DocKit 里查到订单当前状态后，我们打开业务系统的 `OrderEvents` 表核对变更时间，再切到搜索标签页执行 `GET /dispatch_search/_doc/ORD-10829`。

<ComparisonShots label="同一笔订单在 DynamoDB 和 Elasticsearch 中的状态" :shots="[
  { name: 'DynamoDB', src: '/dockit/dynobase/dockit-current.webp', caption: 'DynamoDB 里的订单金额是 7,831 美分，状态为 PACKED，更新时间为 UTC 17:24:20。' },
  { name: '事件记录', src: '/dockit/dynobase/dockit-timeline.webp', caption: 'OrderEvents 显示，订单在 16:24:20 暂缓发货，一小时后已打包。' },
  { name: 'Elasticsearch', src: '/dockit/dynobase/dockit-replica.webp', caption: 'Elasticsearch 里的订单号和金额相同，状态仍为 HOLD，更新时间停在 16:24:20。' }
]" />

两边的金额都是 78.31 美元，搜索副本的更新时间却停在暂缓发货那一刻。遇到这种情况，我们会先查索引同步任务有没有处理后来的打包事件，暂时不改订单。只看这两份数据，还无法断定同步在哪一步出了问题。

## AI 助手能查哪些数据？ {#ai-and-mcp}

[Dynobase AI](https://dynobase.dev/dynobase-vs-dynotable/) 可以根据描述生成 DynamoDB 代码。它的[本地 MCP 服务](https://dynobase.dev/dynamodb-mcp-server/)允许编程助手通过已加载的 AWS 配置文件查表，写入功能需要手动开启。

DocKit 旗舰版的 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio) 可以在一次对话中使用两个连接。你可以选云端模型，也可以用 Ollama 或 LM Studio 在本地运行模型。我们给两个连接都选了 **Read-only for this conversation**，然后在输入框里写下这个问题。

> 查一下 shop-042 的订单 ORD-10829。对照 DynamoDB 里最后一条订单事件和 Elasticsearch 里的文档，列出两边的状态和 UTC 更新时间。不要修改任何记录。

<ComparisonShots label="Data Studio 会话权限" :shots="[
  { name: 'DocKit', src: '/dockit/dynobase/dockit-ai.webp', caption: 'Data Studio 中的 DynamoDB 连接只允许读取。输入框里是尚未发送的示例问题。' }
]" />

我们另外用 Codex 通过 [DocKit MCP Bridge](/zh/docs/dockit/mcp-bridge) 查了这笔订单。PartiQL 查到的是 `PACKED`，Elasticsearch 返回的是 `HOLD`。Data Studio 的只读设置只对当前对话生效，接入外部编程助手前还要检查[每个连接的 AI 权限](/zh/docs/dockit/ai-permissions)。

## 已经在用 Dynobase，值得换吗？ {#migration-from-dynobase-to-dockit}

如果已经买断 Dynobase，又离不开它的单表建模工具，可以保留它，遇到跨库查单时再试试 DocKit 社区版。按个人年付方案算，DocKit 旗舰版每人每年便宜 **9 美元**。平时还要查 PostgreSQL 或 MySQL 的话，同一份订阅也能用 [SqlKit](/zh/products/sqlkit/)。

如果测试和生产都有一张 `Orders` 表，Dynobase 可以跨账号搜表名。在 DocKit 旗舰版里，可以通过 [AWS SSO 登录并选择账号、角色和区域](/zh/docs/dockit/connect-to-server#连接到-dynamodb)，把生产连接命名为 `prod-readonly · us-east-1`。先用只读角色，按一组已知的分区键和排序键核对结果，再把常用的 PartiQL 复制过来。连接名只是提醒，实际权限取决于选用的角色。

::: details 用 DynamoDB Local 复现这两组查询
[下载模拟订单生成器和查询文件（ZIP）](/examples/dynamodb-dispatch.zip)。README 里有 Docker、Python 和 boto3 的运行说明。生成器只连接本机，在空实例上创建两张表和索引。我们使用的是 DynamoDB Local 3.3.2，启动时加了 `-sharedDb`。本地测试用于核对查询结果，无法据此推算 AWS 上的延迟和费用。

逐条执行 `orders.partiql` 里的语句。`shop.json` 和 `queue.json` 是两组 AWS CLI 查询参数。没有安装 Elasticsearch 也可以直接打开 `search-copy.json`，跟最后一条订单事件核对。
:::

## 常见问题

### 没有 AWS 账号，可以用 DocKit 连接 DynamoDB Local 吗？

可以。在 **新建连接 → DynamoDB → Local** 填入本地端点即可。如果 CLI 能看到表，DocKit 里却找不到，先检查 [DynamoDB Local 使用的数据库文件](/zh/products/dockit/dynamodb-gui-client#local-tables)。

### 用 PartiQL 查二级索引需要旗舰版吗？

社区版就能用可视化查询构建器或 PartiQL 查二级索引。要在管理面板查看或修改索引定义、通过 AWS 配置文件或 SSO 登录，或使用 AI 工具，才需要旗舰版。

### 从 Dynobase 切换到 DocKit，要迁移数据吗？

不用，表仍在原来的数据库中。DocKit 不会自动导入 Dynobase 的收藏。可以把常用查询保存为本地文件，再用一条已知记录核对结果。
