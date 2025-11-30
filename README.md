# EXERCISE TEST NEXTMEDIS

## Installation
``` sh
npm install
```

use docker
``` sh
docker compose up --build -d
```

run local
``` sh
npm run start:dev
```

## Content
- replication database
- rate limiter
- authentication guard
- catching use redis to increase performance

# User Activity Tracking System

> **High-performance backend for tracking API usage with Redis caching, JWT auth, and PostgreSQL**  
> Built for the **Backend Engineer Technical Test (Mid–Senior Level)**

---

## Features Overview

| Feature | Implementation |
|--------|----------------|
| **Dual Authentication** | `X-API-Key` for logging, JWT for sensitive data |
| **Usage Analytics** | Daily usage (per-client) + Top 3 clients (global) |
| **Smart Caching** | Redis primary + LRU fallback + Prefetch mechanism |
| **Real-time Cache Invalidation** | Redis Pub/Sub on log creation |
| **Rate Limiting** | 1000 requests/hour per `api_key` (IP fallback) |
| **Database Scalability** | PostgreSQL with read replicas, indexing, time partitioning |
| **Docker Ready** | Full containerization with `docker-compose` |
| **API Documentation** | Swagger/OpenAPI at `/docs` |
| **Graceful Degradation** | System remains operational if Redis/DB down |

---

## 🛠️ Tech Stack

- **Framework**: NestJS (TypeScript)
- **Database**: PostgreSQL (with read replica strategy)
- **Cache**: Redis (primary) + LRU (in-memory fallback)
- **Auth**: JWT + API Key (hashed)
- **Monitoring**: Swagger docs, structured logging
- **Infra**: Docker, Docker Compose

---

