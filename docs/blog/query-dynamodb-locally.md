---
title: Access and Manage Local DynamoDB with DocKit
description: Learn how to access and manage DynamoDB Local with DocKit GUI. Step-by-step setup for offline development, querying tables, managing data, and CI/CD integration.
date: 2026-04-08
tags: ["DynamoDB", "DocKit"]
cover:
  src: /blog/covers/query-dynamodb-locally.webp
  thumbnail: /blog/covers/query-dynamodb-locally-thumb.webp
  alt: "DocKit managing tables on a local DynamoDB instance."
head:
  - - meta
    - name: keywords
      content: access DynamoDB Local, manage DynamoDB Local, DynamoDB Local GUI, DocKit DynamoDB, DynamoDB local setup, DynamoDB Local management, offline DynamoDB development
  - - link
    - rel: canonical
      href: https://www.geekfun.club/blog/query-dynamodb-locally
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
        "headline": "Access and Manage Local DynamoDB with DocKit",
        "description": "Learn how to access and manage DynamoDB Local with DocKit GUI. Step-by-step setup for offline development, querying tables, managing data, and CI/CD integration.",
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
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://www.geekfun.club/blog/query-dynamodb-locally"
        },
        "keywords": ["DynamoDB Local", "manage DynamoDB", "DocKit", "local development"],
        "articleSection": "Database Development"
      }
---

# Access and Manage Local DynamoDB with DocKit

Use **DynamoDB Local** to reproduce a query, then verify permissions and performance in your team’s AWS test account. This guide covers connecting DocKit to a local endpoint, querying test items and reusing fixtures in automated tests.

## Why Query DynamoDB Locally?

Suppose one order is missing from a customer’s order history. Add a few test items with the same partition key and different sort keys to a local table. Adjust the range condition and check the returned order IDs against the same sample each time.

A local test won’t tell you whether your AWS role can read the table or how much throughput your workload needs. In DocKit Ultimate, [connect to a test account with AWS SSO](/products/dockit/dynamodb-gui-client#features), verify the region, role and table name, then run the same read query.

## Quick Start: DynamoDB Local Setup

### Option 1: Docker (Recommended)

Start the container with the [Docker command in the setup guide](/blog/setup-dynamodb-local#docker). You can connect to an empty database. In DocKit, choose **New Connection → DynamoDB → Local**, enter `http://127.0.0.1:8000`, then test and save the connection. You can also [check the endpoint with `list-tables`](/blog/setup-dynamodb-local#verify) in the AWS CLI.

If the guide’s `Users` table is already in place, skip to the visual query builder below. If only the CLI sees the table, check [the local database settings](/products/dockit/dynamodb-gui-client#local-tables).

### Option 2: JAR File (No Docker)

**Step 1: Download DynamoDB Local**
```bash
# Create directory
mkdir ~/dynamodb-local
cd ~/dynamodb-local

wget https://d1ni2b6xgvw0s0.cloudfront.net/v2.x/dynamodb_local_latest.tar.gz

# Extract
tar -xvzf dynamodb_local_latest.tar.gz
```

**Step 2: Run DynamoDB Local**
```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar \
  -sharedDb
```

**Step 3: Connect with DocKit** (same as Docker option above)

---

### Option 3: npm (For Node.js Projects)

**Step 1: Install as dev dependency**
```bash
npm install --save-dev dynamodb-local
```

**Step 2: Add to package.json**
```json
{
  "scripts": {
    "dynamodb": "dynamodb-local",
    "test": "npm run dynamodb & sleep 2 && jest"
  }
}
```

**Step 3: Start and connect**
```bash
npm run dynamodb
# Then connect DocKit to localhost:8000
```

---

## Creating Your First Local Table

### Using DocKit GUI

In Ultimate, open **Manage** and create a table named `Users`. Set the string partition key to `userId` and leave the sort key blank. The update and delete examples below identify each item by `userId` alone. With Community, create the table using the CLI instead.

### Using AWS CLI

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

**Note:** Always use `--endpoint-url http://localhost:8000` for local commands.

---

## Querying DynamoDB Local with DocKit

### Visual Query Builder

**1. Insert Sample Data**

Click "Insert Item" in DocKit:
```json
{
  "userId": "user-001",
  "email": "alice@example.com",
  "name": "Alice Smith",
  "createdAt": "2026-01-28T10:00:00Z"
}
```

**2. Query Using Visual Builder**

- Table: `Users`
- Operation: `Query`
- Partition Key: `userId = "user-001"`
- Execute (Cmd/Ctrl + Enter)

**Result:**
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

### PartiQL Editor

DocKit's PartiQL editor works identically with local and cloud DynamoDB:

**Select:**
```sql
SELECT * FROM Users WHERE userId = 'user-001'
```

**Insert:**
```sql
INSERT INTO Users VALUE {
  'userId': 'user-002',
  'email': 'bob@example.com',
  'name': 'Bob Johnson'
}
```

**Update:**
```sql
UPDATE Users 
SET email = 'alice.new@example.com' 
WHERE userId = 'user-001'
```

**Delete:**
```sql
DELETE FROM Users WHERE userId = 'user-002'
```

---

## Advanced Local Development Patterns

### 1. Reset Data Between Tests

Stopping the [in-memory container](/blog/setup-dynamodb-local#docker) clears its data. Run the startup command again, recreate the table and reload your fixtures.

For a file-backed instance, start the next test in a new, empty data directory to keep the original database intact.

### 2. Seed Data Script

**Node.js Example:**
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
  console.log('Seeded', users.length, 'users');
}

seed();
```

**Run:**
```bash
node seed-local-dynamodb.js
# Then query in DocKit
```

### 3. Docker Compose for Team Consistency

Use the [Compose configuration in the setup guide](/blog/setup-dynamodb-local#compose) so DynamoDB writes to the mounted directory. Each developer can start the service in a separate working directory, then [recreate the container and read the order back](/blog/setup-dynamodb-local#recreate) to check persistence.

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Test with DynamoDB Local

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
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Create test tables
        run: npm run create-tables
        env:
          DYNAMODB_ENDPOINT: http://localhost:8000
      
      - name: Run tests
        run: npm test
```

### Jest Testing

**jest.config.js:**
```javascript
module.exports = {
  setupFilesAfterEnv: ['./test-setup.js'],
  testEnvironment: 'node'
};
```

**test-setup.js:**
```javascript
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { CreateTableCommand } = require('@aws-sdk/client-dynamodb');

const client = new DynamoDBClient({
  endpoint: process.env.DYNAMODB_ENDPOINT || 'http://localhost:8000',
  region: 'us-east-1',
  credentials: { accessKeyId: 'test', secretAccessKey: 'test' }
});

beforeAll(async () => {
  // Create test table
  await client.send(new CreateTableCommand({
    TableName: 'Users',
    KeySchema: [{ AttributeName: 'userId', KeyType: 'HASH' }],
    AttributeDefinitions: [{ AttributeName: 'userId', AttributeType: 'S' }],
    BillingMode: 'PAY_PER_REQUEST'
  }));
});
```

---

## Differences: Local vs. Cloud DynamoDB

### Features NOT Available Locally

Use an AWS test account to verify IAM permissions, multi-region replication, point-in-time recovery, auto scaling and CloudWatch metrics.

### Behavior Differences

Local reads often return a new value immediately, even though the default read is eventually consistent. DynamoDB Local ignores provisioned throughput settings. DynamoDB Streams can also create shards at a different rate locally. See the [AWS usage notes for DynamoDB Local](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBLocal.UsageNotes.html).

---

## Best Practices

### 1. Use Environment Variables

```javascript
const DYNAMODB_CONFIG = {
  endpoint: process.env.DYNAMODB_ENDPOINT,
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: process.env.DYNAMODB_ENDPOINT ? {
    accessKeyId: 'local',
    secretAccessKey: 'local'
  } : undefined  // Use default AWS credentials in production
};
```

**.env.development:**
```
DYNAMODB_ENDPOINT=http://localhost:8000
```

**.env.production:**
```
# DYNAMODB_ENDPOINT not set = use AWS
```

### 2. Share a database between DocKit and the CLI {#_2-shared-database-vs-per-table-files}

With file storage and `-sharedDb`, all clients use `shared-local-instance.db`. Without that flag, DynamoDB Local chooses a file by access key ID and region. If a table appears in only one client, [check the settings used to create it](/blog/setup-dynamodb-local#troubleshooting).

### 3. Version Pin

Specify exact DynamoDB Local version:

**Docker:**
```yaml
# Instead of `latest`, use specific version
image: amazon/dynamodb-local:2.0.0
```

**npm:**
```json
{
  "devDependencies": {
    "dynamodb-local": "2.0.0"
  }
}
```

Prevents unexpected behavior changes.

---

## Debugging Local Queries

### Enable Verbose Logging

**JAR:**
```bash
java -Djava.library.path=./DynamoDBLocal_lib \
  -jar DynamoDBLocal.jar \
  -sharedDb \
  -inMemory \
  -port 8000 \
  -cors "*"
```

**Docker:**
```bash
docker logs dynamodb-local
```

### Common Issues

**Problem: Connection Refused**
```
Error: connect ECONNREFUSED 127.0.0.1:8000
```

**Solution:**
```bash
# Check if running
docker ps | grep dynamodb

# Start if not running
docker start dynamodb-local
```

**Signature errors or missing tables**

Check the endpoint, region and temporary credentials. Use the [local CLI setup](/blog/setup-dynamodb-local#verify) to list the tables and compare them with the saved connection in DocKit.

**Table already exists**

If you get `ResourceInUseException`, check the existing table’s key schema. If you already created the sample table, go straight to the queries. To start over, use a separate empty instance and keep the original table intact.

---

## DocKit Features for Local Development

### 1. Connection Profiles

Save multiple local setups:

- **Local (in-memory)**: `http://localhost:8000`
- **Local (persistent)**: `http://localhost:8001` (different port)
- **Docker Compose**: `http://localhost:8002`

Switch instantly with dropdown.

### 2. Query Templates

Save reusable local queries:

**Create Test User:**
```sql
INSERT INTO Users VALUE {
  'userId': 'test-{{timestamp}}',
  'email': 'test@example.com',
  'createdAt': '{{now}}'
}
```

DocKit replaces placeholders automatically.

### 3. Export/Import Data

**Export from Local:**
1. Query: `SELECT * FROM Users`
2. Export → JSON
3. Save as `users-fixture.json`

**Import to Local:**
1. Import → Select `users-fixture.json`
2. Table: `Users`
3. Batch import

Perfect for test fixtures!

---

## Migration from Local to Production

### 1. Test Data Cleanup

Never deploy test data:

```bash
# WRONG - test data in production
aws dynamodb put-item --table-name Users --item '{...}'

# RIGHT - seed only in local
if [ "$ENV" = "development" ]; then
  npm run seed-local-data
fi
```

### 2. Schema Migration

Use Infrastructure as Code (IaC):

**Terraform:**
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

Deploy same schema locally and in production.

### 3. Endpoint Configuration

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

## Learn More

- [Connect to DynamoDB with AWS SSO or Assume Role](/products/dockit/dynamodb-gui-client#features)
- [Compare AWS access, AI permissions and pricing in DocKit and Dynobase](/products/dockit/dockit-vs-dynobase)
- **[Best DynamoDB GUI Clients](/blog/best-dynamodb-gui-client-2026)** - Tool comparison
- [Download DocKit](/download#dockit) · [See Ultimate features and pricing](/pricing)

---

## Quick Reference Commands

- [Start a disposable DynamoDB Local container](/blog/setup-dynamodb-local#docker)
- [Configure the AWS CLI and list local tables](/blog/setup-dynamodb-local#verify)
- [Connect to an empty database and create a table in DocKit](/blog/setup-dynamodb-local#dockit)
