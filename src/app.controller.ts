import { Controller, Get, Header } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';

@ApiExcludeController()
@Controller()
export class AppController {
  @Get()
  @Header('content-type', 'text/html; charset=utf-8')
  home(): string {
    const appName = process.env.APP_NAME ?? 'Flui Demo NestJS';
    const version = process.env.APP_VERSION ?? '1.0.0';
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${appName}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0a0a0f; color: #e8e8ed; min-height: 100vh;
    }
    a { color: #4f9eff; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .page { max-width: 800px; margin: 0 auto; padding: 4rem 2rem; }
    .badge {
      display: inline-block; padding: 0.4rem 0.9rem; border-radius: 999px;
      background: linear-gradient(135deg, #4f9eff, #a855f7); color: #fff;
      font-size: 0.8rem; font-weight: 600; margin-bottom: 1.5rem;
    }
    h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
    .subtitle { color: #888; margin-bottom: 2rem; }
    .card {
      background: #15151c; border: 1px solid #2a2a35; border-radius: 12px;
      padding: 1.5rem; margin-bottom: 2rem;
    }
    .card h2 { font-size: 1.2rem; margin-bottom: 1rem; }
    ul { list-style: none; display: grid; gap: 0.5rem; }
    code {
      display: inline-block; background: #2a2a35; color: #4f9eff;
      padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.75rem;
      font-weight: 600; margin-right: 0.4rem;
    }
    footer {
      margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #2a2a35;
      color: #666; font-size: 0.85rem; text-align: center;
    }
  </style>
</head>
<body>
  <main class="page">
    <div class="badge">🚀 Flui Demo Application</div>
    <h1>${appName}</h1>
    <p class="subtitle">NestJS 11 · Express · OpenAPI · v${version}</p>
    <section class="card">
      <h2>API Endpoints</h2>
      <ul>
        <li><code>GET</code> <a href="/health">/health</a> — health</li>
        <li><code>GET</code> <a href="/items">/items</a> — list items</li>
        <li><code>POST</code> /items — create item</li>
        <li><code>GET</code> <a href="/api/openapi">/api/openapi</a> — spec</li>
        <li><code>GET</code> <a href="/docs">/docs</a> — Swagger UI</li>
      </ul>
    </section>
    <footer>Powered by <a href="https://flui.cloud">Flui</a></footer>
  </main>
</body>
</html>`;
  }
}
