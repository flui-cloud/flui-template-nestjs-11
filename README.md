# Flui Template — NestJS 11

A minimal demo application built with **NestJS 11** and ready to deploy on [Flui](https://flui.cloud).

Includes:

- NestJS 11 on Express
- `/health` endpoint
- In-memory item store with full CRUD on `/items`
- OpenAPI 3.0 spec via `@nestjs/swagger` at `/api/openapi`
- Swagger UI at `/docs`
- Multi-stage `#flui-managed` Dockerfile
- Validation with `class-validator`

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

This repo ships with a [`flui.yaml`](./flui.yaml) manifest describing the build strategy, port, healthcheck and resource profile.

From the CLI, with `flui` installed and authenticated against your cluster:

```bash
flui deploy ./flui.yaml
```

The CLI reads the manifest, triggers a build via GitHub Actions and rolls out the workload.

From the UI:

1. Click **Use this template** on GitHub.
2. Connect the new repository to Flui.
3. Click **Deploy**.

Built for [Flui](https://github.com/flui-cloud/flui-core) — see the main repo for cluster setup and CLI installation.

## License

MIT
