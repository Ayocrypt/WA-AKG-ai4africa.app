# Deploy (simple)

## Before you deploy

1. Copy the example env and **edit it**:

```bash
cp .env.example .env
```

2. Change at least these in `.env` (no quotes):

```
AUTH_SECRET=paste-a-long-random-string
BASE_URL=https://YOUR-APP.fly.dev
NEXTAUTH_URL=https://YOUR-APP.fly.dev
NEXT_PUBLIC_APP_URL=https://YOUR-APP.fly.dev
NEXT_PUBLIC_API_URL=https://YOUR-APP.fly.dev/api
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=change-this
```

The Dockerfile **copies `.env` into the image**. Update `.env`, then build/deploy. No extra Fly/Render secret setup.

`.env` stays out of Git. It is only packed when you build on your machine / Fly builder.

---

## 1. Single Dockerfile — Fly, Render, Railway (SQLite)

```bash
# Laptop
docker build -t wa-akg .
docker run --rm -p 3030:3000 wa-akg

# Fly — first deploy should auto-give free shared IPv4 (via [http_service] in fly.toml)
fly deploy
```

If the URL does not open (name not found / no A record), allocate IPs once:

```bash
fly ips list
fly ips allocate-v4 --shared
fly ips allocate-v6
```

Then wait a minute and open `https://YOUR-APP.fly.dev`. Log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

Leave `[[mounts]]` commented in `fly.toml` if you do not want to pay for volumes (data can reset on redeploy).

## 2. VPS + MySQL or PostgreSQL (heavier / SaaS)

```bash
# Set DB_PROVIDER=mysql (or postgresql) and DATABASE_URL in .env
docker compose up -d --build
```
