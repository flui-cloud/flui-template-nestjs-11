# Flui Template — NestJS 11

A minimal demo application built with **NestJS 11** and ready to deploy on [Flui](https://flui.cloud).

This template includes:

- ⚡ NestJS 11 with Express
- 🩺 `/health` endpoint
- 📦 In-memory item store with full CRUD (`/items`)
- 📖 OpenAPI 3.0 spec auto-generated via `@nestjs/swagger` (`/api/openapi`)
- 📚 Swagger UI at `/docs`
- 🐳 Multi-stage Dockerfile (`#flui-managed`)
- ✅ Validation with `class-validator`

## Local development

```bash
npm install
npm run start:dev
```

App runs on http://localhost:3000

## Build with Docker

```bash
docker build -t flui-demo-nestjs .
docker run -p 3000:3000 flui-demo-nestjs
```

## Environment variables

| Variable | Default | Description |
|----------|---------|-------------|
| `APP_NAME` | `Flui Demo NestJS` | App name |
| `APP_VERSION` | `1.0.0` | App version |
| `PORT` | `3000` | HTTP port |

## Deploy with Flui

1. Click **Use this template** on GitHub
2. Connect to Flui
3. Click **Deploy**

## License

MIT
