---
title: "DynamoDB GUI 客户端 | DocKit"
description: "用 PartiQL 或可视化查询构建器访问 AWS 上的表和 DynamoDB Local。DocKit 社区版支持 macOS、Windows 和 Linux。"
layout: dockit-client
database: DynamoDB
preview: "在 PartiQL 语句下方逐行查看返回的属性。右侧的 AI 助手需要旗舰版。"
head:
  - - meta
    - name: keywords
      content: dynamodb gui客户端, dynamodb桌面客户端, dynamodb gui, dynobase替代方案, nosql workbench替代方案, dynamodb partiql编辑器, dynamodb查询工具, 开源dynamodb客户端, dynamodb mac客户端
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
        "alternateName": ["DynamoDB GUI 客户端", "Dynobase 替代方案"],
        "description": "用 PartiQL 或可视化查询构建器访问 AWS 上的表和 DynamoDB Local。DocKit 社区版支持 macOS、Windows 和 Linux。",
        "applicationCategory": "DatabaseApplication",
        "operatingSystem": "Windows, macOS, Linux",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "downloadUrl": "https://www.geekfun.club/zh/download#dockit",
        "author": { "@type": "Organization", "name": "GEEKFUN", "url": "https://www.geekfun.club" },
        "license": "https://github.com/geek-fun/dockit/blob/master/LICENSE",
        "sameAs": ["https://github.com/geek-fun/dockit"]
      }
---

## 为什么用 DocKit 查询 DynamoDB？ {#features}

可以先在 DynamoDB Local 上复现问题，再到 AWS 上验证同一条查询。为每个环境单独保存连接，切换后核对表名、区域和键名，避免查错环境。

### 按键查找记录

在[可视化查询构建器](/zh/docs/dockit/dynamodb-query-editor)里选择表或索引，填写分区键，再通过排序键缩小范围。留空分区键时，构建器会提示需要扫描。属性筛选发生在读取之后，无法代替键条件。

![在 DynamoDB 查询构建器中填写分区键并查看匹配的记录](/dockit-dynamodb-query-ui.webp)

### 复用 PartiQL 语句

下面的只读查询适用于以字符串 `OrderId` 为分区键的 `Orders` 表。请根据实际表结构替换表名、键名和键值。

```sql
SELECT * FROM "Orders" WHERE "OrderId" = 'ORD#10001';
```

在 macOS 上按 **⌘ + Enter**，在 Windows 或 Linux 上按 **Ctrl + Enter** 执行。编辑器可以补全表名和属性名。以前运行过的语句和可视化查询都可以从[查询历史](/zh/docs/dockit/query-history)重新打开。

### 导出查询结果或迁移整张表

导出本次查询返回的记录，用结果工具栏即可。要迁移整张表，可以使用旗舰版的[导入导出向导](/zh/docs/dockit/import-export)，选择 JSON 或 CSV。导入前先核对数字、列表和映射等属性类型。

![在 DynamoDB 导入向导中核对来源字段和目标字段](/dockit-dynamodb-import-export.webp)

### 检查容量与权限

在[旗舰版](/zh/pricing)的管理面板里查看索引、容量和 CloudWatch 指标。让 Agentic Data Studio 起草查询前，先检查[连接权限](/zh/docs/dockit/ai-permissions)。模型服务商可能收到表结构和工具返回的结果。

## DocKit 和 Dynobase 怎么选？ {#comparison}

| 任务 | DocKit | Dynobase |
| --- | --- | --- |
| 查找记录 | 使用可视化查询构建器或编写 PartiQL。 | 打开表，在网格中筛选记录。 |
| 设计数据模型 | 检查现有表的键和索引。 | 在[建模工具](https://dynobase.dev/)中设计单表模型。 |
| 导出数据 | 导出查询结果，或用旗舰版进行批量传输。 | 导出选中的记录，或安排本地定时导出。 |
| 跨服务核对订单 | 在同一客户端连接 DynamoDB 和搜索集群。 | 专门处理 DynamoDB 数据。 |

如果需要先建模再建表，也可以看看 AWS NoSQL Workbench。[五款 DynamoDB 客户端对比](/zh/blog/best-dynamodb-gui-client-2026)还介绍了 DynamoDB Admin 和 Dynomate。

[查看 DocKit 和 Dynobase 的详细对比](/zh/products/dockit/dockit-vs-dynobase)

## 连接 DynamoDB {#getting-started}

1. [下载 DocKit](/zh/download#dockit)，打开**新建连接**，选择 DynamoDB。
2. 连接 [DynamoDB Local](/zh/blog/setup-dynamodb-local) 时，填写本地端点（通常为 `http://localhost:8000`）、区域和非空的占位凭据。连接 AWS 时，选择表所在区域和账号要求的[认证方式](/zh/docs/dockit/connect-to-server)。
3. 测试并保存连接，选择一张表。编辑数据前，先按分区键查一条记录。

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

可以。启动本地实例，在 DocKit 中填入本地端点和占位凭据。多个客户端连接同一个实例时，请使用相同的区域和端点。

### 社区版包含哪些功能？

开源社区版提供可视化查询构建器、PartiQL 编辑器和查询历史。使用 AWS 配置文件、SSO、角色切换、表管理、批量传输和 AI 工具需要旗舰版。

### AWS 凭据保存在哪里？

DocKit 把连接配置保存在本机，发送请求时使用配置的凭据进行认证。请勿把凭据写进要分享的查询或 AI 提示词。

### 可以管理表和索引吗？

可以。使用旗舰版且具备相应的 AWS 权限时，可以创建表、检查索引、调整容量并查看 CloudWatch 指标。
