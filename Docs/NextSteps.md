# Next Steps: Testing & Deployment

## 1. Local & Automated Testing

### Backend Unit, Edge-Case, Build & Lint
```bash
cd backend
npm ci
npx prisma generate
npm run lint
npm test
npm test -- src/common/edge-cases.spec.ts
npm run build
```

### Edge Cases to Verify Before Deployment
- **Auth & RBAC**: Expired JWTs trigger `/api/auth/refresh`; revoked/reused refresh tokens are rejected; `CUSTOMER` cannot access `/api/admin/*` or `HELPER` endpoints; brute-force login hits `ThrottlerGuard` (429).
- **Payments & Idempotency**: Duplicate `POST /api/bookings` or `POST /api/payments/create` with the same `Idempotency-Key` returns the cached response without double-charging; invalid Razorpay signatures fail verification; circuit breaker opens on repeated gateway timeouts.
- **Database & Concurrency**: Concurrent booking/slot updates do not double-book; `GET /api/health/ready` returns `503` when PostgreSQL is stopped; `SIGTERM` cleanly drains in-flight requests and closes `pg.Pool`.
- **Input & Security**: Oversized pagination (`limit > 100`), negative offsets, and unknown DTO fields are rejected (400); unhandled 500s never leak stack traces or DB URLs; disallowed CORS origins are blocked.

### Backend E2E & Database Migration Verification
Ensure PostgreSQL is running (or start via Docker Compose):
```bash
docker compose up -d postgres redis
cd backend
npx prisma migrate deploy
npm run test:e2e
```

### Frontend Verification
```bash
cd frontend
npm ci
npm run build
```

### Full-Stack Container Smoke Test
```bash
docker compose up --build -d
curl -f http://localhost/api/health/live
curl -f http://localhost/api/health/ready
curl -f http://localhost/api/metrics
```

---

## 2. Security & Pre-Deployment Checks

1. **Secrets**: Rotate `JWT_SECRET`, `JWT_REFRESH_SECRET`, `RAZORPAY_SECRET`, and DB credentials before production. Never commit `.env`.
2. **Container Scan**: CI runs Trivy on `helpers-backend` (fails on `CRITICAL`/`HIGH`). Run locally with:
   ```bash
   docker build -t helpers-backend:local ./backend
   trivy image --severity CRITICAL,HIGH helpers-backend:local
   ```
3. **Database**:
   - Run `npx prisma migrate deploy` as a pre-deploy job (never `migrate dev` in prod).
   - Enable automated daily snapshots + point-in-time recovery (PITR).

---

## 3. Deployment Steps

### Option A: Docker Compose + Nginx (Single/Staging VM)
1. Provision VM with Docker & Docker Compose.
2. Configure `backend/.env` with production secrets and `FRONTEND_URL`.
3. Terminate TLS at Nginx/Cloudflare (HTTP/2 & HTTP/3) and run:
   ```bash
   docker compose up -d --build
   ```

### Option B: Kubernetes + Helm + Terraform (Production)
1. **Provision Cloud Infra** (`infra/terraform/main.tf`):
   ```bash
   cd infra/terraform
   terraform init
   terraform plan -out=tfplan
   terraform apply tfplan
   ```
2. **Create K8s Secrets**:
   ```bash
   kubectl create secret generic helpers-backend-secrets --from-env-file=backend/.env
   ```
3. **Deploy via Helm or Manifests**:
   ```bash
   kubectl apply -f infra/k8s/backend.yaml
   # Or with Helm:
   helm upgrade --install helpers infra/helm/helpers -f infra/helm/helpers/values.yaml
   ```
4. **Verify Rollout & Probes**:
   ```bash
   kubectl rollout status deployment/helpers-backend
   kubectl get hpa,pdb,pods
   ```
5. **Rollback (if needed)**:
   ```bash
   kubectl rollout undo deployment/helpers-backend
   ```

---

## 4. Concept Coverage Summary

| Area | Implemented in Repo | Requires Cloud / Runtime Infra |
| :--- | :--- | :--- |
| **Security & Auth** | Helmet + CSP, CORS, `trust proxy`, Joi env validation, JWT + Refresh rotation, RBAC (`RolesGuard`), `ValidationPipe` | WAF, DDoS (Cloudflare/AWS Shield), OAuth creds, KMS/Secrets Manager |
| **Resilience & API** | `ThrottlerModule` (env-driven), `CircuitBreaker`, `withRetry` (exp backoff + jitter), `withTimeout`, `IdempotencyInterceptor`, `PaginationQueryDto` | Distributed Redis rate-limit/idempotency store, BullMQ/SQS queues & DLQ |
| **Observability** | `AppLoggerService` (JSON + audit logs), `ObservabilityInterceptor` (`X-Request-Id`), `/api/health/live`, `/api/health/ready`, `/api/metrics` (P50/P95/P99, error rate) | Prometheus/Grafana, OpenTelemetry collector, PagerDuty/on-call alerts |
| **Database** | Prisma 7 + `pg.Pool` (max/idle/conn timeouts), indexes, ACID `$transaction`, `OnModuleDestroy` graceful disconnect | Managed Multi-AZ Postgres, Read Replicas, automated backups/PITR |
| **Infra & Delivery** | Multi-stage `Dockerfile`s (non-root), `docker-compose.yml`, `infra/nginx/nginx.conf`, `infra/k8s/backend.yaml` (HPA, PDB, RollingUpdate), Helm chart, Terraform, GitHub Actions CI/CD + Trivy | Live K8s cluster, CDN, Multi-region DNS failover, Canary/Blue-Green traffic controller (Argo Rollouts/Istio) |
