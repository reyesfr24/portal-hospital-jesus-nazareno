import { app } from './app.ts';

type Env = { ASSETS: { fetch: (request: Request) => Promise<Response> } };

// Solo llegan aquí las rutas de `run_worker_first` (wrangler.jsonc).
// El resto de la web la sirve Cloudflare directamente.
export default {
  fetch(request: Request, env: Env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith('/api/')) return app.fetch(request, env);

    // Todas las rutas del panel cargan la misma página, gestion.html.
    url.pathname = '/gestion';
    return env.ASSETS.fetch(new Request(url, request));
  },
};
