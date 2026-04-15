# Fake API

A tiny dependency-free JSON API that DigitalOcean App Platform can detect and deploy.

## Local Run

```bash
npm start
```

The API listens on `PORT` when provided, or `8080` locally.

## Endpoints

- `GET /`
- `GET /health`
- `GET /api/users`
- `GET /api/posts`
- `GET /api/products`

## DigitalOcean App Platform

When creating the app:

1. Connect this repo.
2. Keep the source directory as the repo root.
3. DigitalOcean should detect a Node.js service from `package.json`.
4. Use this run command if it asks: `npm start`.
5. Use `/health` as the health check path if it asks.
