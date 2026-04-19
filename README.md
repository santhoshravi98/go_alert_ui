# GoAlert Frontend

Phase 1 frontend for the GoAlert movie alert experience.

## Stack

- React
- TypeScript
- Vite
- React Router
- Docker + Nginx for production deployment

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## VPS deployment

This repo includes a production Docker image that builds the app and serves the static output with Nginx.

### Build and run with Docker

```bash
docker build -t go-alert-ui .
docker run -d --name go-alert-ui -p 8080:80 --restart unless-stopped go-alert-ui
```

Then put Nginx on the VPS in front of the container and proxy your domain to `127.0.0.1:8080`.

### Build and run with Docker Compose

```bash
docker compose up -d --build
```

The container listens on port `8080` on the VPS host.

### Suggested VPS reverse proxy

- Public Nginx on the VPS
- Domain pointed to the VPS IP
- Let's Encrypt SSL with Certbot
- Proxy traffic to `127.0.0.1:8080`

## Current scope

- Marketing landing section
- Upcoming movie list
- Movie details page
- Alert configuration panel
- Alerts feed preview

Backend integration is not wired yet. The UI currently uses local mock data that matches the Phase 1 PRD.
