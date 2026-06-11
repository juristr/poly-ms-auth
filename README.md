# poly-ms-auth

Part of the [poly-ms](https://github.com/juristr/poly-ms) microservices suite.

Authentication service for the **PolyShop** Fastify microservices demo. It is the
only service that knows the `JWT_SECRET`; it issues and verifies JWTs. Other
services verify tokens by calling `GET /verify` over HTTP.

- **Port:** `3001`
- **Stack:** Fastify 5, `@fastify/jwt`, `@fastify/sensible`, `close-with-grace`,
  ESM TypeScript run via `tsx` (no build step).

## Run

```bash
npm install
npm run dev    # tsx watch (reload on change)
npm start      # tsx (single run)
```

### Environment

Copy `.env.example` to `.env` (optional; defaults are baked in).

| Var          | Default              | Description                |
| ------------ | -------------------- | -------------------------- |
| `PORT`       | `3001`               | HTTP port                  |
| `JWT_SECRET` | `dev-secret-poly-ms` | Secret used to sign/verify |

## Endpoints

| Method | Path      | Auth          | Response                                                          |
| ------ | --------- | ------------- | ---------------------------------------------------------------- |
| GET    | `/health` | none          | `{ status: "ok" }`                                               |
| POST   | `/login`  | none          | `200 { token, user:{id,email,role,name} }` / `401 { error }`     |
| GET    | `/verify` | Bearer token  | `200 { valid:true, user:{id,email,role,name} }` / `401 { valid:false }` |
| GET    | `/me`     | Bearer token  | `200 user (no password)` / `401 { error:"unauthorized" }`        |

JWT payload: `{ sub: <userId>, email, role }`, where `role` is `"customer"` or `"admin"`.

## Seeded logins

| Email                | Password   | Role     |
| -------------------- | ---------- | -------- |
| `customer@poly.shop` | `password` | customer |
| `admin@poly.shop`    | `password` | admin    |

## Examples

```bash
curl localhost:3001/health

TOKEN=$(curl -s localhost:3001/login \
  -H 'content-type: application/json' \
  -d '{"email":"customer@poly.shop","password":"password"}' | jq -r .token)

curl localhost:3001/verify -H "authorization: Bearer $TOKEN"
curl localhost:3001/me     -H "authorization: Bearer $TOKEN"
```
