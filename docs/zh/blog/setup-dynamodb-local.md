---
title: DynamoDB Local 安装指南（Docker、Docker Compose 和 Java）
description: 用 Docker、Docker Compose 或 Java 启动 DynamoDB Local。在 DocKit 中连接空库、建表，按分区键查订单，用 PartiQL 更新通知记录，再验证容器重建后数据是否保留。
date: 2026-04-23
tags: ["DynamoDB", "教程"]
cover:
  src: /blog/covers/setup-dynamodb-local.webp
  thumbnail: /blog/covers/setup-dynamodb-local-thumb.webp
  preview: /blog/dynamodb-local/partiql-zh.webp
  alt: "DocKit 用 PartiQL 从 DynamoDB Local 查到四笔订单，右侧 AI 助手标出尚未通知的 Tacoma 订单 SO-10478。"
head:
  - - meta
    - name: keywords
      content: DynamoDB Local, Docker, Docker Compose, AWS CLI, Java, DocKit, PartiQL
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/blog/setup-dynamodb-local
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/blog/setup-dynamodb-local
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "DynamoDB Local 安装指南（Docker、Docker Compose 和 Java）",
        "description": "用 Docker、Docker Compose 或 Java 启动 DynamoDB Local。在 DocKit 中连接空库、建表，按分区键查订单，用 PartiQL 更新通知记录，再验证容器重建后数据是否保留。",
        "image": "https://www.geekfun.club/blog/covers/setup-dynamodb-local.webp",
        "author": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "url": "https://www.geekfun.club"
        },
        "publisher": {
          "@type": "Organization",
          "name": "GEEKFUN",
          "logo": {
            "@type": "ImageObject",
            "url": "https://www.geekfun.club/geekfun.png"
          }
        },
        "datePublished": "2026-04-23",
        "dateModified": "2026-12-23",
        "inLanguage": "zh-CN",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.geekfun.club/zh/blog/setup-dynamodb-local"
        },
        "keywords": ["DynamoDB Local", "Docker", "Docker Compose", "AWS CLI", "Java", "DocKit", "PartiQL"],
        "articleSection": "Database Development"
      }
---

<script setup>
import BlogScreenshot from '../../.vitepress/theme/components/blog/BlogScreenshot.vue'
</script>

# DynamoDB Local 安装指南（Docker、Docker Compose 和 Java）

临时跑几条查询，用 Docker 在内存里运行 DynamoDB Local 就够了。下次启动还要用这批数据，可以选 [Docker Compose](#compose)。没装 Docker 也可以[用 Java 运行 JAR](#java)。三种方式都用 `8000` 端口，一次只启动一个实例。

本地服务已经启动的话，直接[用 DocKit 连接](#dockit)。导入示例订单后，就能[按分区键查配送时段](#lookup)，或[用 PartiQL 核对通知名单](#partiql)。

<div id="快速开始-dynamodb-local-设置"></div>

## 用 Docker 启动 DynamoDB Local {#docker}

启动 Docker 后，打开一个新的 Bash 或 Zsh 终端，运行 [Amazon 提供的 DynamoDB Local 镜像](https://hub.docker.com/r/amazon/dynamodb-local)。

```bash
docker run -d --rm --name dynamodb-local \
  -p 127.0.0.1:8000:8000 \
  amazon/dynamodb-local:latest \
  -jar DynamoDBLocal.jar -inMemory -sharedDb
```

DynamoDB Local 的地址是 `http://127.0.0.1:8000`。加上 `-sharedDb`，AWS CLI 和 DocKit 就能读写同一个数据库。这里用了 `-inMemory`，数据只存在内存里，**容器一停，所有表和记录都会清空**。

## 从 DocKit 连接 DynamoDB Local {#dockit}

DynamoDB Local 启动后，DocKit 就能直接连接空库，不用先建表或配置 AWS CLI。

1. 打开 [DocKit](/zh/download#dockit) 的「连接」页面，点右下角的 **+**，选择 **DynamoDB**。
2. 连接方式选 **本地**，给连接起个名字，在 **端点 URL** 里填入 `http://127.0.0.1:8000`。
3. 「表过滤」保留默认的 **全部表**，点 **测试连接**。测试成功后，点 **确认** 并打开刚保存的连接。

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/connection-zh.webp"
    :width="2784"
    :height="1824"
    alt="DocKit 连接列表上方打开了「新建连接」窗口。测试 http://127.0.0.1:8000 成功，匹配到 Users 表。"
  />
  <figcaption>图中的实例已经有了 Users 表。连接空库时，看到「测试连接成功」就可以保存，表列表为空也正常。</figcaption>
</figure>

<div id="创建您的第一个本地表"></div>

### 在 DocKit 旗舰版中创建 Users 表 {#dockit-create-table}

`Users` 表只保存每位客户最近的一笔订单。如果你用的是 DocKit 社区版，请[用 AWS CLI 建表](#verify)。

1. 打开 **管理**，选中刚才的本地连接，点击 **创建新表**。
2. 表名填 `Users`，分区键填 `userId`，类型选 **String**。排序键留空。
3. 容量选 **按需**，跳过二级索引。到「确认」页检查分区键，看到 `userId (S)` 后点 **创建表**。

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/table-zh.webp"
    :width="2784"
    :height="1824"
    alt="DocKit 管理页显示 Users 表状态为 ACTIVE，项目数量为 0，计费模式为按需。"
  />
  <figcaption>表的状态变成 ACTIVE，就可以写入第一条记录了。图中的「项目数量」还是 0。</figcaption>
</figure>

## 用 AWS CLI 验证本地连接 {#verify}

写入示例订单前，先用 [AWS CLI v2](https://aws.amazon.com/cli/) 列出本地有哪些表。CLI 给请求签名时需要密钥和区域。本地测试用下面这组临时值就行，无需 AWS 账号。

每条 AWS CLI 命令都要保留 `--endpoint-url`，让请求发往本机。

```bash
export AWS_ACCESS_KEY_ID=dummy AWS_SECRET_ACCESS_KEY=dummy
export AWS_REGION=us-east-1 AWS_PAGER=""
export DDB_LOCAL=http://127.0.0.1:8000

aws dynamodb list-tables --endpoint-url "$DDB_LOCAL" --output json
```

空库会返回 `{"TableNames": []}`。如果列表里已经有刚才在 DocKit 中创建的 `Users` 表，就[直接写入订单](#test-item)。

如果同名表里存着你自己的数据，请另开一个本地实例跑示例。

刚启动时 CLI 可能连不上，等几秒再试。浏览器访问同一地址时，即使服务正常也可能返回 HTTP 400。

后面的 AWS 命令都在这个终端里执行。用完后关掉终端，以免临时凭据影响其他 AWS 操作。

### 用 AWS CLI 创建 Users 表 {#create-your-first-local-table}

列表里没有 `Users` 时，再执行下面的建表命令。分区键是字符串类型的 `userId`。

```bash
aws dynamodb create-table --endpoint-url "$DDB_LOCAL" \
  --table-name Users \
  --attribute-definitions AttributeName=userId,AttributeType=S \
  --key-schema AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --query 'TableDescription.TableStatus' --output text

aws dynamodb wait table-exists --table-name Users --endpoint-url "$DDB_LOCAL"
aws dynamodb list-tables --endpoint-url "$DDB_LOCAL" --output json
```

CLI 会等表建好再列出表名。看到 `Users` 就可以写入了。

## 写入并读回一条客户记录 {#test-item}

Maya Chen 想知道订单 `SO-10482` 几点能送到。把订单号、配送城市和时段写进她的客户记录。写入时会先检查 `demo-1` 是否已存在，以免覆盖原记录。

```bash
aws dynamodb put-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --condition-expression 'attribute_not_exists(userId)' \
  --item '{
    "userId":    {"S":"demo-1"},
    "name":      {"S":"Maya Chen"},
    "tier":      {"S":"Gold"},
    "orders":    {"N":"12"},
    "lastOrder": {"S":"SO-10482"},
    "delivery":  {"M":{"city":{"S":"Seattle"},"slot":{"S":"09:00-12:00"}}}
  }'
```

写入成功时，终端没有输出。按分区键读回这条记录，核对姓名、订单号和城市。

```bash
aws dynamodb get-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --key '{"userId":{"S":"demo-1"}}' --consistent-read \
  --query 'Item.[name.S, lastOrder.S, delivery.M.city.S]' --output text
```

```text
Maya Chen    SO-10482    Seattle
```

如果用的是 Compose，可以先[重建容器](#recreate)，确认订单还在，再到 DocKit 里查 Maya 的配送时段。

<div id="使用-dockit-查询-dynamodb-local"></div>

## 在 DocKit 里按分区键查询 DynamoDB Local {#lookup}

在「连接」里打开[本地连接](#dockit)，选中 **Users**，切到 **查询 UI**。在「选择索引」里选 **Table - Users**。

在 `userId` 一栏填入 `demo-1`，不用加引号。点 **执行**，再切到 **JSON 视图**。

<figure class="report-figure">
  <div class="blog-frame">
    <video controls muted loop playsinline preload="none" width="1836" height="1140" style="width: 100%; height: auto" poster="/blog/dynamodb-local/lookup-zh.webp" src="/blog/dynamodb-local/lookup-zh.mp4" aria-label="在 DocKit 中按分区键 demo-1 查询并查看 JSON 配送信息">
      <a href="/blog/dynamodb-local/lookup-zh.mp4">播放查询演示</a>
    </video>
  </div>
  <figcaption>订单 SO-10482 的配送时段在 delivery.slot 字段里，上午 9 点到 12 点。<a href="/blog/dynamodb-local/lookup-zh.gif" target="_blank" rel="noopener">查看 GIF 动图</a></figcaption>
</figure>

<div id="partiql-编辑器"></div>

### 用 PartiQL 查出还有谁没接到通知 {#partiql}

西雅图、塔科马和雷德蒙德这条线路上，原定上午 9 点到 12 点送达的四笔订单都要延误，Maya 的订单也在其中。调度员的通知名单上正好有四个客户 ID。把名单和配送记录对照一下，看看有没有漏掉谁。

<figure class="report-figure">
  <BlogScreenshot
    src="/blog/dynamodb-local/partiql-zh.webp"
    :width="2784"
    :height="1824"
    alt="左边是三条 PartiQL 和四笔早班订单，右侧 DocKit AI 助手标出了唯一还没通知的客户 Eli Martin，订单号 SO-10478。"
  />
  <figcaption>左侧查到四笔上午配送的订单。调度员已经联系了三位客户，右侧的 AI 助手帮忙核对还有谁没接到通知。</figcaption>
</figure>

有了 Maya 的记录，就能跑第一条查询。要跑后两条，先<a href="/examples/dynamodb-local-users.json" download="dynamodb-local-users.json">下载另外 11 条模拟记录</a>，把 `dynamodb-local-users.json` 放到终端当前目录，再执行一次下面的导入命令。

```bash
aws dynamodb transact-write-items --endpoint-url "$DDB_LOCAL" \
  --transact-items file://dynamodb-local-users.json
```

只要 `demo-2` 到 `demo-12` 中有一个键已经存在，DynamoDB 就会取消整笔事务，表里的记录都不会变。

把三条语句粘贴到 **PartiQL 查询** 里，点每个 `SELECT` 左边的三角按钮，逐条执行。第一条查 Maya 的订单，第二条按通知名单里的客户 ID 查上午的订单，第三条按城市和时段查整条线路的订单。

```sql
SELECT "name", "lastOrder",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "userId" = 'demo-1';

SELECT "userId", "name", "lastOrder",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "userId" IN ['demo-1', 'demo-4', 'demo-6', 'demo-9']
  AND "delivery".slot = '09:00-12:00';

SELECT "lastOrder", "name", "userId", "tier",
       "delivery".city, "delivery".slot
FROM "Users"
WHERE "delivery".city IN ['Seattle', 'Tacoma', 'Redmond']
  AND "delivery".slot = '09:00-12:00';
```

名单上有四位客户，第二条查询却只返回三笔订单。少的是 `demo-4`。把第一条查询里的 `demo-1` 换成 `demo-4` 再跑一次，就能看到这单送往 Bellevue，配送时段是中午 12 点到下午 3 点。

第三条查询返回了上午要送的四笔订单。对照第二条查询的结果，名单里漏掉的是 Eli Martin。他的订单 **SO-10478** 要送到 Tacoma。

按客户 ID 查，只需读取四个分区键对应的记录。按线路查就得扫描全部 12 条记录，因为城市和配送时段都不是这张表的键。最后一条语句只在示例表上运行。在[可视化查询界面](/zh/docs/dockit/dynamodb-query-editor)里留空分区键，DocKit 会提示这次查询需要扫描。

如果用的是 DocKit 旗舰版，可以把最后一次查到的四行模拟数据贴到右侧的 [AI 助手](/zh/docs/dockit/agentic-datastudio#侧边栏助手)里，问它「已经通知了 demo-1、demo-6 和 demo-9，还要联系谁？」

### 记录通知结果，避免改错订单 {#update-order}

如果 Eli 在通话时又下了一单，客户 ID 还是 `demo-3`，`lastOrder` 却已经变了。更新时同时核对客户 ID 和订单号，可以避免把新订单误标为「已通知」。这次要标记的是 `SO-10478`。

打完电话后，在 DocKit 的 PartiQL 编辑器里先执行 `UPDATE`，再单独执行 `SELECT` 核对结果。

```sql
UPDATE "Users"
SET "notifiedOrder" = 'SO-10478'
WHERE "userId" = 'demo-3'
  AND "lastOrder" = 'SO-10478'
  AND attribute_not_exists(
    "notifiedOrder"
  );
```

```sql
SELECT "name", "lastOrder",
       "notifiedOrder"
FROM "Users"
WHERE "userId" = 'demo-3';
```

更新成功后，查到的姓名是 `Eli Martin`，`lastOrder` 和 `notifiedOrder` 都是 `SO-10478`。

如果订单号变了，或者记录里已有 `notifiedOrder` 字段，DynamoDB 就会拒绝更新。看到 `ConditionalCheckFailedException` 时，执行 `SELECT` 看看哪项条件没满足。

想再试一次，只删掉刚加的字段就行，客户记录会保留下来。

```sql
UPDATE "Users"
REMOVE "notifiedOrder"
WHERE "userId" = 'demo-3'
  AND "notifiedOrder" = 'SO-10478';
```

<div id="最佳实践"></div>

### 在本地和 AWS 上验证查询 {#aws-checks}

做集成测试时，每次都用新的内存实例，导入相同的 12 条记录，再核对返回的订单号。刚才的通知名单和配送路线各有四位客户，光看数量就会漏掉 Eli 那一单。

示例表只凭 `userId` 就能定位到一位客户。如果你的表还有排序键，更新时要在 `WHERE` 里同时指定分区键和排序键的值。

本地实例无法验证 AWS 角色的读取权限。用 DocKit [连接 AWS 测试账号](/zh/products/dockit/dynamodb-gui-client#features)，选好角色，再按分区键读取测试表中的一条记录。

### 停止临时容器 {#stop}

等示例数据用完再停掉[开头的临时容器](#docker)。Docker 会移除容器，**内存里的数据也会全部清空**。

```bash
docker stop dynamodb-local
```

## 用 Docker Compose 持久化 DynamoDB Local 数据 {#compose}

启动 Compose 前先腾出 `8000` 端口。下面的配置会在本机磁盘上新建一个独立的数据库，内存里的记录不会自动复制过来。

新建一个目录，把下面的配置保存为 `compose.yaml`。

```yaml
services:
  dynamodb:
    image: amazon/dynamodb-local:latest
    command: "-jar DynamoDBLocal.jar -sharedDb -dbPath ./data"
    working_dir: /home/dynamodblocal
    ports:
      - "127.0.0.1:8000:8000"
    volumes:
      - ./data:/home/dynamodblocal/data
```

启动 Compose 前，在同一目录下建好 `data` 文件夹，确认容器里的数据库进程有写入权限。

```bash
mkdir -p data
docker compose up -d
```

用 [DocKit](#dockit) 或 [AWS CLI](#verify) 连接并建表，再[写入示例订单](#test-item)。在 `compose.yaml` 旁边的 `data` 目录下，应该能找到 `shared-local-instance.db`。

### 重建容器后再查一次 {#recreate}

在同一目录里执行这两条命令。Compose 会移除旧容器，让新容器继续用原来的数据目录。

```bash
docker compose down
docker compose up -d
```

等 [`list-tables`](#verify) 列出 `Users`，直接读原来的记录，不要重新写入。

```bash
aws dynamodb get-item --endpoint-url "$DDB_LOCAL" --table-name Users \
  --key '{"userId":{"S":"demo-1"}}' --consistent-read \
  --query 'Item.[name.S, lastOrder.S, delivery.M.city.S]' --output text
```

再次查到 `Maya Chen`、`SO-10482` 和 `Seattle`，说明重建容器后订单还在。你可以[在 DocKit 里查看这条记录](#dockit)，也可以用下面的命令停止服务。数据库文件会留在本机。

```bash
docker compose down
```

## 用 Java 运行 DynamoDB Local（无需 Docker） {#java}

用 `java -version` 确认当前终端的 Java 版本至少是 17。如果 macOS 提示找不到 Java 运行时，检查 `JAVA_HOME`。

在空目录里运行下面的命令，从 [AWS](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.DownloadingAndRunning.html) 下载压缩包和校验文件。只有 SHA-256 校验通过，命令才会解压文件。

```bash
base=https://d1ni2b6xgvw0s0.cloudfront.net/v2.x
file=dynamodb_local_latest.tar.gz
curl -fsSLO "$base/$file" &&
  curl -fsSLO "$base/$file.sha256" &&
  shasum -a 256 -c "$file.sha256" &&
  tar -xzf "$file"
```

校验通过时，终端会显示 `dynamodb_local_latest.tar.gz: OK`。下载路径里写的是 `v2.x`，我们实测时解压出来的版本是 DynamoDB Local 3.3.2。

在解压目录里启动服务。

```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar -sharedDb -port 8000
```

保持这个终端打开。你可以[用 DocKit 连接](#dockit)，也可以另开一个终端[用 AWS CLI 验证连接](#verify)。

用完后，回到第一个终端按 **Ctrl+C** 停止服务。下次从同一目录启动 JAR，就能继续使用原来的数据库文件。

<div id="调试本地查询"></div>

## DynamoDB Local 常见问题 {#troubleshooting}

### 为什么 AWS CLI 能查到表，DocKit 却看不到？

先核对 AWS CLI 和 DocKit 的端点，再检查「表过滤」有没有排除这张表。我们测试 DocKit 2.1.0 时发现，切换端口后，过滤器预览偶尔还会显示旧端口的表名。重新打开保存的连接，就能核对当前的表名。

不加 `-sharedDb` 时，DynamoDB Local 会[根据访问密钥 ID 和区域选择数据库文件](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html)。我们用 `dummy` 和 `us-east-1` 建好表，在同一个端点上试了两次。一次只换密钥 ID，另一次只换区域，两次返回的都是空列表。

| 本地数据库文件 | 查到的表 |
| --- | --- |
| `dummy_us-east-1.db` | `Users` |
| `another_us-east-1.db` | 无 |
| `dummy_us-west-2.db` | 无 |

换回 `dummy` 和 `us-east-1` 后，原来的订单又能查到了。DocKit 2.1.0 的本地模式也用这组值。

要找回旧表，请用建表时的访问密钥 ID、区域和数据目录。事后加上 `-sharedDb` 只会打开另一个共享文件，不会合并已有的数据库文件。

### 端口 8000 被占用怎么办？

把 Docker 或 Compose 的端口映射改成 `127.0.0.1:8001:8000`。终端里的 `DDB_LOCAL` 和 DocKit 的 **端点 URL** 都要改成 `http://127.0.0.1:8001`。容器内的端口仍是 `8000`。

### 容器已经启动，为什么第一个请求就报错？

如果 SQLite 报错说打不开数据库文件，先检查容器用户能不能写入挂载到 `/home/dynamodblocal/data` 的目录。我们在 Mac 上遇到过这个问题。先在本机建好目录，再[用 Compose 挂载](#compose)，就能正常读写了。

### 为什么第二次写入失败？

如果再次写入 Maya 的订单时遇到 `ConditionalCheckFailedException`，说明 `demo-1` 已经存在。可以[读回原来的记录](#test-item)核对订单。

如果 CLI 提示缺少凭据或区域，在当前终端重新执行 [CLI 配置命令](#verify)。

*2026 年 12 月 22 日在 macOS 上实测，使用 Docker 29.8.2、Compose 5.6.0、AWS CLI 2.34.0、Java 21 和 DocKit 2.1.0。*
