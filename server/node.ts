import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { Hono } from 'hono';
import { app } from './app.ts';

// Servidor propio (Docker): la API y la web compilada en `dist`.
const servidor = new Hono();
servidor.all('/api/*', (c) => app.fetch(c.req.raw));
servidor.use(serveStatic({ root: './dist' }));
servidor.get('/gestion/*', serveStatic({ path: './dist/gestion.html' }));
servidor.get('*', serveStatic({ path: './dist/index.html' }));

const port = Number(process.env.PORT ?? 8080);
const proceso = serve({ fetch: servidor.fetch, port }, () => console.log(`Escuchando en el puerto ${port}`));

// Docker avisa con SIGTERM antes de parar el contenedor.
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.on(signal, () => proceso.close());
