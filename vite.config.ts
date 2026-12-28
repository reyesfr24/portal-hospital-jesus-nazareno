import { getRequestListener } from '@hono/node-server'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// El panel de gestión es una página aparte: todas sus rutas cargan gestion.html.
// En producción hacen lo mismo server/cloudflare.ts, server/node.ts y netlify.toml.
const servirGestion = (req: { url?: string }, _res: unknown, next: () => void) => {
  if (/^\/gestion(\/[^.]*)?(\?.*)?$/.test(req.url ?? '')) req.url = '/gestion.html'
  next()
}

const rutasGestion: Plugin = {
  name: 'rutas-gestion',
  configureServer: (server) => void server.middlewares.use(servirGestion),
  configurePreviewServer: (server) => void server.middlewares.use(servirGestion),
}

// En desarrollo, la API de server/app.ts responde en el mismo puerto que la web.
const api: Plugin = {
  name: 'api',
  configureServer: (server) =>
    void server.middlewares.use((req, res, next) => {
      if (!req.url?.startsWith('/api/')) return next()
      server
        .ssrLoadModule('/server/app.ts')
        .then(({ app }) => getRequestListener(app.fetch)(req, res))
        .catch(next)
    }),
}

// El panel aún es una demo sin acceso real: no se publica. En desarrollo sí se ve.
// Para incluirlo en la compilación: PUBLICAR_GESTION=1.
const paginas = ['index.html']
if (process.env.PUBLICAR_GESTION === '1') paginas.push('gestion.html')

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    rutasGestion,
    api,
  ],
  build: {
    rollupOptions: {
      input: paginas,
    },
  },
})
