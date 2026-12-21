# web-angular-aql-docs

![Angular 22](https://img.shields.io/badge/Angular-22-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Material UI](https://img.shields.io/badge/Material%20UI-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Python 3.12](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Node.js 22](https://img.shields.io/badge/Node.js-22-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

## Description
A secured api/frontend for the AQL platform.
Features
- Getting-Started
- Query-Language
- Examples
- Sources
- Script

---

## Screenshots

![Home](https://bearddaniel80-netizen.github.io/web-assets-lib/aql-docs/angular_docs_00.png)
![Quick Start](https://bearddaniel80-netizen.github.io/web-assets-lib/aql-docs/angular_docs_01.png)
![Samples](https://bearddaniel80-netizen.github.io/web-assets-lib/aql-docs/angular_docs_02.png)

---

## Dependencies

- [Aegis Link](https://github.com/bearddaniel80-netizen/aegis-link.git)
- [Angular Component Library](https://github.com/bearddaniel80-netizen/typescript-angular-lib.git)
- [AQL Public](https://github.com/bearddaniel80-netizen/aql-public.git)

---

## Endpoints
These endpoint can also be reached with 
```bash
curl -ikL localhost
```
while services are running.

### /api/examples/list
Displays all possible files in examples directory.

### /api/examples/{filename}
Shows individual files

### /api/scripts/list
Displays all possible files in scripts directory.

### /api/scripts/{filename}
Shows individual files

### /api/sources/list
Displays all possible files in sources directory.

### /api/sources/{filename}
Shows individual files

### /api/{filenames}
Shows `getting-started` and `query-langage` files.

---

## To run

### Kubernetes

```bash
# copy your real files over the placeholders first
cp ./minio/init-minio.sh stack/files/init-minio.sh
cp ./minio/policy.json   stack/files/policy.json

helm install myapp ./stack \
  --set minio.bucket=YOUR_BUCKET \
  --set secrets.fastapiInternalKey=... \
  --set secrets.minioAppUser=... --set secrets.minioAppPassword=... \
  --set secrets.minioRootUser=... --set secrets.minioRootPassword=...
```

### Start services
```bash
docker compose up --build
```

### View frontend
[localhost](https://localhost)

### Health check
```bash
curl -ikL localhost/health
```

### Call API
```bash
curl -ikL localhost/api/data
```

### Run playwrite tests
```bash
docker compose --profile test up
```

### Stop services
```bash
docker compose down
```

### Cleanup docker
```bash
docker volume prune && docker system prune
```
---

## Services

### Caddy
Reverse proxy with additional rate limit plugin. Manages self-signed ssl certificates.

### FastAPI
A python based api only gateway protected by docker secrets file. Being python based, can use `subprocess` function to make external calls to AQL platform applications.

### Frontend
A Typescript / Angular simple page that displays api data.

### Node
A nodejs express BFF (backend for frontend) gateway protected by docker secrets file.

### Playwrite
Tests browser and api.

---

## Creating docker secrets
```bash
openssl rand -hex 32
```

---

## How docker secrets are shared
```text
             Docker secret
                  │
          ┌───────┴────────┐
          ▼                ▼
       Node.js           FastAPI
          │                │
          └── same key ────┘
```

---
## Network Flow

```text
                  PUBLIC
        ┌───────────┼───────────┐
        │           │           │
      Caddy      frontend     MinIO
        │                       │
        │                       │
        └───────────────────────┘

                  BACKEND
        ┌───────────┼───────────┐
        │           │           │
       Node      FastAPI       MinIO
```
---

## System Flow

```mermaid
flowchart TB
    %% Application Architecture
    node_0["Browser"]
    node_1["Frontend"]
    node_0 --> node_1
    node_2["Caddy"]
    node_1 --> node_2
    node_3["Node"]
    node_2 --> node_3
    node_4["FastAPI"]
    node_3 --> node_4
```

## Reference
This is a web implementation of a [CLI tool](https://github.com/bearddaniel80-netizen/aql-public.git).