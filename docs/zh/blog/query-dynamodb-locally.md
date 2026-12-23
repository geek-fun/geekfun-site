---
title: 使用 DocKit 访问和管理本地 DynamoDB
description: 学习如何使用 DocKit 访问和管理 DynamoDB Local，完成本地离线开发、表查询、数据调试、初始化配置以及 CI/CD 集成的完整分步实践。
date: 2026-04-08
tags: ["DynamoDB", "DocKit"]
cover:
  src: /blog/covers/query-dynamodb-locally.webp
  thumbnail: /blog/covers/query-dynamodb-locally-thumb.webp
  alt: "在 DocKit 中管理本地 DynamoDB 实例的表。"
head:
  - - meta
    - name: keywords
      content: access DynamoDB Local, manage DynamoDB Local, DynamoDB Local GUI, DocKit DynamoDB, DynamoDB local setup, DynamoDB Local management, offline DynamoDB development
  - - link
    - rel: canonical
      href: https://www.geekfun.club/zh/blog/query-dynamodb-locally
  - - link
    - rel: alternate
      hreflang: en
      href: https://www.geekfun.club/blog/query-dynamodb-locally
  - - link
    - rel: alternate
      hreflang: zh
      href: https://www.geekfun.club/zh/blog/query-dynamodb-locally
  - - link
    - rel: alternate
      hreflang: x-default
      href: https://www.geekfun.club/blog/query-dynamodb-locally
  - - script
    - type: application/ld+json
    - |
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "使用 DocKit 访问和管理本地 DynamoDB",
        "description": "学习如何使用 DocKit GUI 访问和管理 DynamoDB Local。离线开发、查询表、管理数据的分步设置，以及 CI/CD 集成。",
        "image": "https://www.geekfun.club/blog/covers/query-dynamodb-locally.webp",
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
        "datePublished": "2026-04-08",
        "dateModified": "2026-12-22",
        "inLanguage": "zh-CN",
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.geekfun.club/zh/blog/query-dynamodb-locally"
        },
        "keywords": ["DynamoDB Local", "管理 DynamoDB", "DocKit", "本地开发"],
        "articleSection": "Database Development"
      }
---

# 使用 DocKit 访问和管理本地 DynamoDB

先用 **DynamoDB Local** 复现查询，再到团队的 AWS 测试账号验证权限和实际表现。本篇会用 DocKit 连接本地端点、查询测试记录，并把同一套数据用到自动化测试里。

## 为什么要本地查询 DynamoDB？

例如，订单列表漏了一条记录。可以在本地表里写入几条分区键相同、排序键不同的测试数据，逐步调整查询范围。每次修改后都用同一组订单号核对结果，避免碰到线上数据。

本地实例无法验证团队的 IAM 权限和真实吞吐量。准备切到 AWS 时，先在 DocKit 旗舰版中[通过 AWS SSO 连接测试账号](/zh/products/dockit/dynamodb-gui-client#features)，核对区域、角色和表名，再运行同一条只读查询。

## 快速开始：DynamoDB Local 设置

### 选项 1：Docker（推荐）

按照[搭建指南](/zh/blog/setup-dynamodb-local#docker)启动容器。空库也能连接。在 DocKit 中选择**新建连接 → DynamoDB → 本地**，输入 `http://127.0.0.1:8000`，测试并保存连接。也可以用 AWS CLI 的 [`list-tables` 命令](/zh/blog/setup-dynamodb-local#verify)检查端点。

如果已经按指南建好了 `Users` 表，直接从下面的可视化查询构建器开始。CLI 能列出表，DocKit 却看不到时，先检查[本地实例配置](/zh/products/dockit/dynamodb-gui-client#local-tables)。

### 选项 2：JAR 文件（无 Docker）

**步骤 1：下载 DynamoDB Local**
```bash
# 创建目录
mkdir ~/dynamodb-local
cd ~/dynamodb-local

wget https://d1ni2b6xgvw0s0.cloudfront.net/v2.x/dynamodb_local_latest.tar.gz

# 解压
tar -xvzf dynamodb_local_latest.tar.gz
```

**步骤 2：运行 DynamoDB Local**
```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar \
  -sharedDb
```

**步骤 3：使用 DocKit 连接**（与上面的 Docker 选项相同）

---

### 选项 3：npm（用于 Node.js 项目）

**步骤 1：作为开发依赖项安装**
```bash
npm install --save-dev dynamodb-local
```

**步骤 2：添加到 package.json**
```json
{
  "scripts": {
    "dynamodb": "dynamodb-local",
    "test": "npm run dynamodb & sleep 2 && jest"
  }
}
```

**步骤 3：启动并连接**
```bash
npm run dynamodb
# 然后将 DocKit 连接到 localhost:8000
```

---

## 创建您的第一个本地表

### 使用 DocKit GUI

在旗舰版中打开**管理**，创建 `Users` 表。分区键填 `userId`，类型选字符串，排序键留空。以下更新和删除操作只用 `userId` 定位记录。社区版用户可以用下面的 CLI 命令建表。

### 使用 AWS CLI

```bash
AWS_ACCESS_KEY_ID=dummy AWS_SECRET_ACCESS_KEY=dummy AWS_DEFAULT_REGION=us-east-1 \
  aws dynamodb create-table \
  --endpoint-url http://localhost:8000 \
  --table-name Users \
  --attribute-definitions \
    AttributeName=userId,AttributeType=S \
  --key-schema \
    AttributeName=userId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST
```

**注意：** 对于本地命令，始终使用 `--endpoint-url http://localhost:8000`。

---

## 使用 DocKit 查询 DynamoDB Local

### 可视化查询构建器

**1. 插入示例数据**

在 DocKit 中单击"插入项目"：
```json
{
  "userId": "user-001",
  "email": "alice@example.com",
  "name": "Alice Smith",
  "createdAt": "2026-01-28T10:00:00Z"
}
```

**2. 使用可视化构建器查询**

- 表：`Users`
- 操作：`Query`
- 分区键：`userId = "user-001"`
- 执行（Cmd/Ctrl + Enter）

**结果：**
```json
{
  "Items": [
    {
      "userId": "user-001",
      "email": "alice@example.com",
      "name": "Alice Smith",
      "createdAt": "2026-01-28T10:00:00Z"
    }
  ],
  "Count": 1
}
```

### PartiQL 编辑器

DocKit 的 PartiQL 编辑器在本地和云端 DynamoDB 上工作相同：

**查询：**
```sql
SELECT * FROM Users WHERE userId = 'user-001'
```

**插入：**
```sql
INSERT INTO Users VALUE {
  'userId': 'user-002',
  'email': 'bob@example.com',
  'name': 'Bob Johnson'
}
```

**更新：**
```sql
UPDATE Users 
SET email = 'alice.new@example.com' 
WHERE userId = 'user-001'
```

**删除：**
```sql
DELETE FROM Users WHERE userId = 'user-002'
```

---

## 高级本地开发模式

### 1. 在测试之间重置数据

如果测试用的是[内存模式的临时容器](/zh/blog/setup-dynamodb-local#docker)，停止容器就会清空数据。重新运行启动命令，再建表并导入测试数据。

使用持久化存储时，为下一次测试另建空目录，保留原来的数据库文件。

### 2. 种子数据脚本

**Node.js 示例：**
```javascript
// seed-local-dynamodb.js
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({
  endpoint: 'http://localhost:8000',
  region: 'us-east-1',
  credentials: {
    accessKeyId: 'dummy',
    secretAccessKey: 'dummy'
  }
});

const docClient = DynamoDBDocumentClient.from(client);

const users = [
  { userId: 'user-001', name: 'Alice', email: 'alice@example.com' },
  { userId: 'user-002', name: 'Bob', email: 'bob@example.com' },
  { userId: 'user-003', name: 'Charlie', email: 'charlie@example.com' }
];

async function seed() {
  for (const user of users) {
    await docClient.send(new PutCommand({
      TableName: 'Users',
      Item: user
    }));
  }
  console.log('已种子', users.length, '个用户');
}

seed();
```

**运行：**
```bash
node seed-local-dynamodb.js
# 然后在 DocKit 中查询
```

### 3. Docker Compose 实现团队一致性

使用[搭建指南中的 Compose 配置](/zh/blog/setup-dynamodb-local#compose)，让数据库把文件写入挂载目录。每位开发者在自己的目录中启动服务，再[重建容器并读回订单](/zh/blog/setup-dynamodb-local#recreate)，检查数据是否保留。

---

## CI/CD 集成

### GitHub Actions 示例

```yaml
name: 使用 DynamoDB Local 测试

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      dynamodb:
        image: amazon/dynamodb-local
        ports:
          - 8000:8000
    
    steps:
      - uses: actions/checkout@v3
      
      - name: 设置 Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: 安装依赖项
        run: npm install
      
      - name: 创建测试表
        run: npm run create-tables
        env:
          DYNAMODB_ENDPOINT: http://localhost:8000
      
      - name: 运行测试
        run: npm test
```

---

## 差异：本地 vs. 云端 DynamoDB

### 本地不可用的功能

请在 AWS 测试账号中验证 IAM 权限、跨区域复制、时间点恢复、自动扩缩容和 CloudWatch 指标。

### 行为差异

本地查询通常很快就能读到刚写入的数据，但默认读取仍是最终一致的。本地实例会忽略预置吞吐量设置，DynamoDB Streams 创建分片的频率也可能与线上不同。详见 [AWS 的 DynamoDB Local 使用说明](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html)。

---

## 最佳实践

### 1. 使用环境变量

```javascript
const DYNAMODB_CONFIG = {
  endpoint: process.env.DYNAMODB_ENDPOINT,
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: process.env.DYNAMODB_ENDPOINT ? {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  } : undefined  // 生产中使用默认 AWS 凭证
};
```

**.env.development：**
```
DYNAMODB_ENDPOINT=http://localhost:8000
```

**.env.production：**
```
# DYNAMODB_ENDPOINT 未设置 = 使用 AWS
```

### 2. 让 DocKit 和 CLI 读写同一个数据库 {#_2-共享数据库-vs-每表文件}

用 `-sharedDb` 启动磁盘模式时，所有客户端共用 `shared-local-instance.db`。省略这个参数后，DynamoDB Local 根据访问密钥 ID 和区域选择文件。只在一个客户端里能看到表时，先[核对建表时的配置](/zh/blog/setup-dynamodb-local#troubleshooting)。

### 3. 版本固定

指定确切的 DynamoDB Local 版本：

**Docker：**
```yaml
# 而不是 `latest`，使用特定版本
image: amazon/dynamodb-local:2.0.0
```

**npm：**
```json
{
  "devDependencies": {
    "dynamodb-local": "2.0.0"
  }
}
```

防止意外的行为更改。

---

## 调试本地查询

### 启用详细日志记录

**JAR：**
```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar \
  -sharedDb \
  -inMemory \
  -port 8000 \
  -cors "*"
```

**Docker：**
```bash
docker logs dynamodb-local
```

### 常见问题

**问题：连接被拒绝**
```
错误：连接 ECONNREFUSED 127.0.0.1:8000
```

**解决方案：**
```bash
# 检查是否运行
docker ps | grep dynamodb

# 如果未运行则启动
docker start dynamodb-local
```

**签名错误或找不到表**

先核对本地端点、区域和临时凭据。可以按[本地 CLI 配置](/zh/blog/setup-dynamodb-local#verify)列出表名，再与 DocKit 中保存的连接对照。

**表已存在**

遇到 `ResourceInUseException` 时，先检查现有表的键结构。如果已经创建了示例表，直接运行查询。要从头测试，请另开一个空实例，保留原表。

---

## DocKit 本地开发功能

### 1. 连接配置

保存多个本地设置：

- **本地（内存）**：`http://localhost:8000`
- **本地（持久）**：`http://localhost:8001`（不同端口）
- **Docker Compose**：`http://localhost:8002`

使用下拉菜单即时切换。

### 2. 查询模板

保存可重用的本地查询：

**创建测试用户：**
```sql
INSERT INTO Users VALUE {
  'userId': 'test-{{timestamp}}',
  'email': 'test@example.com',
  'createdAt': '{{now}}'
}
```

DocKit 自动替换占位符。

### 3. 导出/导入数据

**从本地导出：**
1. 查询：`SELECT * FROM Users`
2. 导出 → JSON
3. 另存为 `users-fixture.json`

**导入到本地：**
1. 导入 → 选择 `users-fixture.json`
2. 表：`Users`
3. 批量导入

非常适合测试fixtures！

---

## 从本地迁移到生产

### 1. 测试数据清理

永远不要部署测试数据：

```bash
# 错误 - 生产中的测试数据
aws dynamodb put-item --table-name Users --item '{...}'

# 正确 - 仅在本地种子
if [ "$ENV" = "development" ]; then
  npm run seed-local-data
fi
```

### 2. 架构迁移

使用基础设施即代码（IaC）：

**Terraform：**
```hcl
resource "aws_dynamodb_table" "users" {
  name         = "Users"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "userId"

  attribute {
    name = "userId"
    type = "S"
  }
}
```

在本地和生产中部署相同的架构。

### 3. 端点配置

```typescript
const getDynamoDBClient = () => {
  const config = {
    region: process.env.AWS_REGION || 'us-east-1'
  };

  if (process.env.NODE_ENV === 'development') {
    config.endpoint = 'http://localhost:8000';
    config.credentials = {
      accessKeyId: 'local',
      secretAccessKey: 'local'
    };
  }

  return new DynamoDBClient(config);
};
```

---

## 了解更多

- [在 DocKit 中用 AWS SSO 或 Assume Role 连接 DynamoDB](/zh/products/dockit/dynamodb-gui-client#features)
- [对比 DocKit 和 Dynobase 的 AWS 登录方式、AI 权限和价格](/zh/products/dockit/dockit-vs-dynobase)
- **[最佳 DynamoDB GUI 客户端](/zh/blog/best-dynamodb-gui-client-2026)** - 工具对比
- [下载 DocKit](/zh/download#dockit) · [查看旗舰版功能和价格](/zh/pricing)

---

## 快速参考命令

- [启动 DynamoDB Local 临时容器](/zh/blog/setup-dynamodb-local#docker)
- [配置 AWS CLI 并列出本地表](/zh/blog/setup-dynamodb-local#verify)
- [在 DocKit 中连接空库并建表](/zh/blog/setup-dynamodb-local#dockit)
