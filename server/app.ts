import { Hono } from 'hono';

// API común a Cloudflare Workers (cloudflare.ts) y Node (node.ts).
// Aquí solo se usan APIs web estándar: nada de `node:*` ni de Cloudflare.
export const app = new Hono().basePath('/api');

// Las respuestas llevarán datos privados: que no se guarden en ninguna caché.
app.use(async (c, next) => {
  await next();
  c.header('Cache-Control', 'no-store');
});

app.get('/salud', (c) => c.json({ ok: true }));

app.notFound((c) => c.json({ error: 'No encontrado' }, 404));

app.onError((error, c) => {
  console.error(error);
  return c.json({ error: 'Error interno' }, 500);
});
