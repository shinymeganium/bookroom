# Kirjahuone

Full-stack-sovellus kirjojen hallintaan.
**Stack:** React (Vite) · Express · MongoDB · Docker

## Vaatimukset

- Node.js 20+
- Docker ja Docker Compose

## Käynnistys

```bash
# 1. Käynnistä MongoDB
docker compose up -d

# 2. Käynnistä backend
cd backend && npm install && npm run dev

# 3. Käynnistä frontend (uusi terminaali)
cd frontend && npm install && npm run dev
```

Avaa selain: http://localhost:5173

## Ympäristömuuttujat

Luo tiedosto `backend/.env`:

```
PORT=3001
MONGODB_URI=mongodb://admin:salasana123@localhost:27017/kirjahuone?authSource=admin
```