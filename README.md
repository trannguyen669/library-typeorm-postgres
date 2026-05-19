## Smoke Test

### 1. Create author

HTTP 201

```json
{
  "id": "65ec2f02-8999-49cf-8495-0690a573742a",
  "name": "George Orwell",
  "bio": "English novelist",
  "createdAt": "2026-05-19T09:34:35.286Z",
  "updatedAt": "2026-05-19T09:34:35.286Z"
}
```

### 2. Create book

HTTP 201

```json
{
  "id": "b813f723-d854-4cd0-905e-9dcdd3e2239f",
  "title": "1984",
  "publishedYear": 1949,
  "author": {
    "id": "65ec2f02-8999-49cf-8495-0690a573742a",
    "name": "George Orwell",
    "bio": "English novelist",
    "createdAt": "2026-05-19T09:34:35.286Z",
    "updatedAt": "2026-05-19T09:34:35.286Z"
  },
  "authorId": "65ec2f02-8999-49cf-8495-0690a573742a",
  "tags": [
    {
      "id": "d89ef00f-8c94-472d-8349-5fc1f58d2625",
      "name": "dystopia"
    },
    {
      "id": "42d598d5-286f-4ebb-8293-fcc46408cc98",
      "name": "classic"
    }
  ],
  "createdAt": "2026-05-19T09:34:35.330Z",
  "updatedAt": "2026-05-19T09:34:35.330Z"
}
```

### 3. Get author with books

HTTP 200

```json
{
  "id": "65ec2f02-8999-49cf-8495-0690a573742a",
  "name": "George Orwell",
  "bio": "English novelist",
  "books": [
    {
      "id": "b813f723-d854-4cd0-905e-9dcdd3e2239f",
      "title": "1984",
      "publishedYear": 1949,
      "authorId": "65ec2f02-8999-49cf-8495-0690a573742a",
      "createdAt": "2026-05-19T09:34:35.330Z",
      "updatedAt": "2026-05-19T09:34:35.330Z"
    }
  ],
  "createdAt": "2026-05-19T09:34:35.286Z",
  "updatedAt": "2026-05-19T09:34:35.286Z"
}
```

### 4. Filter books by tag

HTTP 200

```json
[
  {
    "id": "b813f723-d854-4cd0-905e-9dcdd3e2239f",
    "title": "1984",
    "publishedYear": 1949,
    "authorId": "65ec2f02-8999-49cf-8495-0690a573742a",
    "tags": [
      {
        "id": "d89ef00f-8c94-472d-8349-5fc1f58d2625",
        "name": "dystopia"
      }
    ],
    "createdAt": "2026-05-19T09:34:35.330Z",
    "updatedAt": "2026-05-19T09:34:35.330Z"
  }
]
```

### 5. Filter books by missing tag

HTTP 200

```json
[]
```

### 6. Cascade delete author

```txt
authorId: bb9e55d5-49c6-4d88-8b4b-efbf332a9963
bookId: 8e4490ae-971a-446f-9a59-69bc9297128b
SELECT COUNT(*) FROM books WHERE author_id = 'bb9e55d5-49c6-4d88-8b4b-efbf332a9963';
before DELETE /authors/:id: 1
DELETE /authors/:id HTTP 200 {"deleted":true}
after DELETE /authors/:id: 0
```

### 7. PostgreSQL tables

```txt
           List of relations
 Schema |    Name    | Type  |  Owner
--------+------------+-------+---------
 public | authors    | table | library
 public | book_tags  | table | library
 public | books      | table | library
 public | migrations | table | library
 public | tags       | table | library
(5 rows)
```

### 8. Migration run log

```txt
PS D:\Repositories\Challenge-full-stack\module2-2\library-typeorm-postgres> npm run migration:run

> library-typeorm-postgres@0.0.1 migration:run
> npm run typeorm -- migration:run -d src/database/data-source.ts


> library-typeorm-postgres@0.0.1 typeorm
> typeorm-ts-node-commonjs migration:run -d src/database/data-source.ts

◇ injected env (5) from .env // tip: ◈ secrets for agents [www.dotenvx.com]
query: SELECT version()
query: SELECT * FROM current_schema()
query: CREATE EXTENSION IF NOT EXISTS "uuid-ossp"
query: SELECT * FROM "information_schema"."tables" WHERE "table_schema" = 'public' AND "table_name" = 'migrations'
query: SELECT * FROM "migrations" "migrations" ORDER BY "id" DESC
No migrations are pending
```

## ERD

```mermaid
erDiagram
  AUTHORS ||--o{ BOOKS : writes
  BOOKS }o--o{ TAGS : tagged_with
```
