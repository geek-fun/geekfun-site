---
title: "DynamoDB GUI 客户端 | DocKit"
description: "在 macOS、Windows 和 Linux 上用 DocKit 连接 AWS 或 DynamoDB Local。可以写 PartiQL，也可以在可视化界面里按分区键查找记录。旗舰版支持 AWS SSO 和 AWS CLI 配置文件。"
layout: dockit-client
database: DynamoDB
preview: "在 PartiQL 语句下方逐行查看返回的属性。右侧的 AI 助手需要旗舰版。"
head:
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/products/dockit/dynamodb-gui-client
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/products/dockit/dynamodb-gui-client
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "DocKit",
        "description": "在 macOS、Windows 和 Linux 上用 DocKit 连接 AWS 或 DynamoDB Local。可以写 PartiQL，也可以在可视化界面里按分区键查找记录。旗舰版支持 AWS SSO 和 AWS CLI 配置文件。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 查询 DynamoDB Local 和 AWS 上的表 {#features}

临时查一笔订单，直接在可视化界面里填分区键的值就行。要反复查同一批订单，可以在 PartiQL 编辑器里保存查询。两种方式都适用于本地和 AWS 上的表。

### 用 DynamoDB Local 验证查询

[启动 DynamoDB Local](/zh/blog/setup-dynamodb-local) 后，在 DocKit 中选择 **新建连接 → DynamoDB → 本地**，填写端点，例如 `http://127.0.0.1:8000`。DocKit 会自动填写占位凭据。即使还没建表，也能先连接，无需 AWS 账号。

按[搭建指南](/zh/blog/setup-dynamodb-local#test-item)把示例客户写入 `Users` 表后，在 PartiQL 编辑器中运行以下语句。

```sql
SELECT "name", "lastOrder", "delivery".city
FROM "Users"
WHERE "userId" = 'demo-1'
```

查询只返回一行。客户是 Maya Chen，订单号是 `SO-10482`，收货城市是 Seattle。能打开表却查不到这笔订单，先核对 `userId`。如果只有 CLI 能看到表，检查[本地数据库配置](#local-tables)。

在[完整配送示例](/zh/blog/setup-dynamodb-local#partiql)里，上午有四笔订单要送，调度员已经联系了三位客户。用 PartiQL 查出这四笔订单后，让旗舰版 AI 助手对照通话名单，就能找出还没接到通知的那位客户。

[![DocKit 的 PartiQL 查询返回四笔订单，右侧 AI 助手找出尚未联系的 Eli Martin](/blog/dynamodb-local/partiql-zh.webp)](/blog/dynamodb-local/partiql-zh.webp)

### 用 AWS SSO 区分测试和生产环境

两个账号里都有一张 `Orders` 表时，可以给测试和生产环境各存一个连接。在 DocKit 旗舰版选择 **SSO**，通过 AWS IAM Identity Center 登录，再选账号、角色和区域。可以把生产环境的只读连接命名为 `prod-readonly · us-east-1`，实际权限由 AWS 角色决定。

要沿用 AWS CLI 的命名配置文件，选 **Profile**。跨账号访问时，[通过 Assume Role 连接](/zh/docs/dockit/connect-to-server#连接到-dynamodb)，指定源配置文件和目标角色的 ARN。

### 按键查找记录

在[可视化查询构建器](/zh/docs/dockit/dynamodb-query-editor)里选好表或索引，填入分区键的值。要缩小读取范围，可以加上排序键条件。DynamoDB 读完数据才按属性筛选。分区键留空时，DocKit 会提醒你这次查询需要扫描。

[![在 DynamoDB 查询构建器中填写分区键并查看匹配的记录](/dockit-dynamodb-query-ui.webp)](/dockit-dynamodb-query-ui.webp)

### 复用 PartiQL 语句

假设 `Orders` 的分区键 `OrderId` 是字符串，下面的语句只读取指定分区。如果只用普通属性 `Status` 筛选，就会[扫描整张表](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.select.html)。

```sql
SELECT * FROM "Orders" WHERE "OrderId" = 'ORD#10001';
```

在 macOS 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter** 执行。编辑器可以补全表名和属性名。以前运行过的语句和可视化查询都可以从[查询历史](/zh/docs/dockit/query-history)重新打开。

### 导出查询结果或迁移整张表

当前查询结果可以直接从结果工具栏导出。要迁移整张表，打开旗舰版的[导入导出向导](/zh/docs/dockit/import-export)，选择 JSON 或 CSV。导入前先核对数字、列表和映射等属性类型。

[![在 DynamoDB 导入向导中核对来源字段和目标字段](/dockit-dynamodb-import-export.webp)](/dockit-dynamodb-import-export.webp)

### 检查容量与权限

在[旗舰版](/zh/pricing)的[管理面板](/zh/docs/dockit/dynamodb-manage-metrics)里查看二级索引、容量和 CloudWatch 指标。经常按客户查订单时，可以先看看有没有以 `CustomerId` 为分区键的索引。

也可以问 [Agentic Data Studio](/zh/docs/dockit/agentic-datastudio)，“按客户查订单，Orders 表上哪个索引能避免全表扫描？列出它的分区键和排序键。” 使用前请核对[连接权限](/zh/docs/dockit/ai-permissions)，模型服务商可能收到表结构和工具返回的结果。

## DocKit 和 Dynobase 怎么选？ {#comparison}

| 任务 | DocKit | Dynobase |
| --- | --- | --- |
| 查找记录 | 使用可视化查询构建器或编写 PartiQL。 | 打开表，在网格中筛选记录。 |
| 设计数据模型 | 检查现有表的键和索引。 | 在[建模工具](https://dynobase.dev/)中设计单表模型。 |
| 导出数据 | 导出查询结果，或用旗舰版进行批量传输。 | 导出选中的记录，或安排本地定时导出。 |
| 跨服务核对订单 | 在同一客户端连接 DynamoDB 和搜索集群。 | 专门处理 DynamoDB 数据。 |

[对比 DocKit 和 Dynobase 的价格、AWS 登录方式与 AI 功能](/zh/products/dockit/dockit-vs-dynobase)

### 什么情况下用 NoSQL Workbench？

如果还在规划分区键和二级索引，可以用 [AWS NoSQL Workbench](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/workbench.html) 建模。表建好后，在 DocKit 里用同一个订单号查 DynamoDB，再切到 OpenSearch 核对索引里的订单状态。

[在同一张表上对比五款 DynamoDB 客户端](/zh/blog/best-dynamodb-gui-client-2026)

## 连接本地实例或 AWS {#getting-started}

[下载 DocKit](/zh/download#dockit)。Mac 用通用 DMG，Windows x64 用 EXE 或 MSI，Linux x86-64 可选 DEB、RPM 或 AppImage。打开**新建连接**，选择 **DynamoDB**。

- 连接 DynamoDB Local 时，选**本地**，填入端点。测试并保存连接后，打开表，用已知的分区键值查一条记录。
- 连接 AWS 时，选表所在的区域。社区版支持访问密钥。使用 AWS 配置文件、SSO 或 Assume Role 需要旗舰版，详见[连接指南](/zh/docs/dockit/connect-to-server#连接到-dynamodb)。

### 为什么 CLI 能看到本地表，DocKit 却看不到？ {#local-tables}

先确认 DocKit 和 CLI 连的是同一个端点。未启用 [`-sharedDb`](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html) 时，DynamoDB Local 会按访问密钥 ID 和区域选择数据库文件。DocKit 2.1.0 的本地模式用的是 `dummy` 和 `us-east-1`。在新测试环境里，先启用 `-sharedDb` 再建表，两边就能读写同一个文件。已有的表仍保存在原来的文件里。

<video controls playsinline preload="none" width="1382" height="864" poster="/dockit-dynamodb-connection-demo.webp" src="/dockit-dynamodb-connection-demo.mp4" aria-label="在 DocKit 中连接 DynamoDB"></video>

[在 YouTube 上观看 DynamoDB 操作演示](https://www.youtube.com/watch?v=UE1hDLXvxuo)

<details>
<summary>查看更多 PartiQL 示例、分页和行内编辑</summary>

## PartiQL 查询模式

临时查一条记录，可以直接在可视化查询构建器里填入键值。经常按不同日期或键值查询时，可以把 PartiQL 语句保存下来复用。

### 基本表查询

下面的示例使用 `Orders` 表，分区键为 `OrderId`，排序键为 `CreatedAt`，两者均为字符串。

**按分区键查询**

```sql
SELECT *
FROM "Orders"
WHERE "OrderId" = 'ORD#10001';
```

**用排序键把查询范围限定在 2026 年 5 月**

```sql
SELECT "OrderId", "CreatedAt", "Status", "Total"
FROM "Orders"
WHERE "OrderId" = 'ORD#10001'
  AND "CreatedAt" BETWEEN '2026-05-01T00:00:00Z' AND '2026-05-31T23:59:59Z';
```

**扫描小型测试表，筛选待处理的订单**

```sql
SELECT *
FROM "Orders"
WHERE "Status" = 'PENDING'
  AND "Total" >= 500;
```

这条语句没有指定分区键，DynamoDB 会先扫描表再筛选结果。即使只匹配到几条记录，也可能消耗大量读取容量。

### GSI 查询

要按客户查询订单，请在表名后面指定全局二级索引（GSI）。这里假设索引的分区键为 `CustomerId`，排序键为 `CreatedAt`，投影属性包含 `Status` 和 `Total`。

```sql
SELECT "OrderId", "CustomerId", "CreatedAt", "Status", "Total"
FROM "Orders"."CustomerId-CreatedAt-index"
WHERE "CustomerId" = 'CUST#42'
  AND "CreatedAt" >= '2026-05-01T00:00:00Z';
```

### 插入、更新和删除测试记录 {#批量操作}

请在空的测试表上逐条执行。第二条[更新语句](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ql-reference.update.html)会修改刚插入记录的两个属性，最后一条会删除该记录。

```sql
INSERT INTO "Orders" VALUE {
  'OrderId': 'ORD#10002',
  'CreatedAt': '2026-05-15T09:30:00Z',
  'CustomerId': 'CUST#42',
  'Status': 'PENDING',
  'Total': 149.99
};

UPDATE "Orders"
SET "Status" = 'PAID'
SET "Total" = 159.99
WHERE "OrderId" = 'ORD#10002'
  AND "CreatedAt" = '2026-05-15T09:30:00Z';

DELETE FROM "Orders"
WHERE "OrderId" = 'ORD#10002'
  AND "CreatedAt" = '2026-05-15T09:30:00Z';
```

## 分页

用翻页按钮前后浏览查询结果。每页可以显示 10、25、50、100、200 或 300 条记录。

## 行内编辑 {#行内-crud}

可以直接在结果表里修改属性值，也可以打开属性编辑器新增记录。新增属性时要选择类型，例如字符串、数字、布尔值、列表或映射。确认删除前，先核对分区键和排序键。

</details>

<details>
<summary>查看表管理和二级索引</summary>

## 表管理

打开[旗舰版的管理面板](/zh/docs/dockit/dynamodb-manage-metrics)，先核对 AWS 账号和区域。每项操作都需要相应的 AWS 权限。

### 查看表

可以逐表查看记录数、存储占用、状态、计费模式、分区键、排序键和索引数量。

### 创建表

1. 输入表名和分区键，按需添加排序键。键的类型可以是字符串、数字或二进制。
2. 选择按需模式，或指定预置的读写容量。
3. 配置二级索引。如果启用 DynamoDB Streams，还需选择要记录的变更内容。
4. 核对键、容量和数据流设置后创建表。

### 修改表

- 切换计费模式和表类别，为预置容量设置自动扩缩范围。
- 管理全局二级索引，指定过期时间（TTL）属性，配置数据流。
- 检查加密、时间点恢复和删除保护设置。用标签标记负责人或所属环境。

### 监控

对照过去 24 小时的 CloudWatch 指标，查看发生限流时读写容量的使用情况。

### 高级操作

**清空表**会删除所有记录，保留表结构和设置。**删除表**会一并移除表本身。操作前请核对区域、表名和可用备份。

## GSI 与 LSI

本地二级索引（LSI）需要在建表时定义，全局二级索引（GSI）可以在建表后增删。打开索引可以查看状态、键、投影属性、记录数和存储占用。预置模式下还可以查看吞吐量设置。

</details>

## 常见问题 {#faq}

### 没有 AWS 账号也能使用 DynamoDB Local 吗？

可以。在 DocKit 里选择本地模式，填写已启动的 DynamoDB Local 端点，再打开 PartiQL 编辑器查询本地表。社区版支持 PartiQL 和可视化查询。

### 可以沿用团队的 AWS 配置文件和 MFA 吗？

可以。旗舰版会读取 `~/.aws/config` 和 `~/.aws/credentials`，支持基于 SSO 的配置文件和需要 MFA 的角色。通过访问密钥连接或使用 DynamoDB Local 时，社区版即可运行可视化查询和 PartiQL。

### AWS 凭据保存在哪里？

DocKit 把连接配置保存在本机，发送请求时使用配置的凭据进行认证。请勿把凭据写进要分享的查询或 AI 提示词。

### 可以管理表和索引吗？

可以。使用旗舰版且具备相应的 AWS 权限时，可以创建表、检查索引、调整容量并查看 CloudWatch 指标。
