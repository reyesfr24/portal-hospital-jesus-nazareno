import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// El panel de gestión es una página aparte: todas sus rutas cargan gestion.html.
// En producción hace lo mismo public/_redirects.
const servirGestion = (req: { url?: string }, _res: unknown, next: () => void) => {
  if (/^\/gestion(\/[^.]*)?(\?.*)?$/.test(req.url ?? '')) req.url = '/gestion.html'
  next()
}

const rutasGestion: Plugin = {
  name: 'rutas-gestion',
  configureServer: (server) => void server.middlewares.use(servirGestion),
  configurePreviewServer: (server) => void server.middlewares.use(servirGestion),
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    rutasGestion,
  ],
  build: {
    rollupOptions: {
      input: ['index.html', 'gestion.html'],
    },
  },
})
