# Deploy options (AI4Africa)

## 1. Single Dockerfile (cheap / free-tier friendly) — Fly, Render, Railway

- One container, **SQLite** baked in. No MySQL service, **no paid volume mounts**.
- Good for connecting a couple of WhatsApp numbers per customer.
- On Fly: keep `[[mounts]]` **commented** in `fly.toml` (volumes cost money).
- Trade-off: SQLite/media on the machine disk can disappear on redeploy/restart. Fine if you do not need that data forever.

```bash
docker build -t wa-akg .
docker run --rm -p 3030:3000 --env-file .env wa-akg

# Fly
fly secrets set AUTH_SECRET=... BASE_URL=https://YOUR-APP.fly.dev NEXTAUTH_URL=https://YOUR-APP.fly.dev
fly deploy
```

## 2. VPS + MySQL or PostgreSQL (better for SaaS / heavier use)

- Rent a small VPS, run `docker compose` (or install MySQL/Postgres yourself).
- Persistent DB, better for multi-tenant / high message volume / real product hosting.
- Use when a customer pays for a serious always-on setup.

```bash
docker compose up -d --build
```
