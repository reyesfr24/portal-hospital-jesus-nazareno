<div align="center">

<img src="src/assets/logos/logo-positivo.png" alt="Emblema del Hospital de Jesús Nazareno" width="110" />

# Portal del Hospital de Jesús Nazareno

**La web de una residencia de mayores con más de 200 años de historia,<br />y el portal que la conecta con las familias.**

![React](https://img.shields.io/badge/React-19-640679?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-640679?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-640679?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-640679?logo=vite&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-5-640679?logo=hono&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-640679?logo=cloudflare&logoColor=white)

[Estado](#estado-del-proyecto) · [Arquitectura](#arquitectura) · [Arrancar en local](#arrancar-en-local)

<br />

<img src="docs/capturas/portada.webp" alt="Portada de la web, con la fachada de la residencia" width="100%" />

</div>

## El proyecto

El Hospital de Jesús Nazareno, fundado en 1819, es una residencia de mayores de Villanueva de Córdoba. Este proyecto empezó como su web y está creciendo hasta ser un portal con tres partes:

| Parte | Para quién | Qué ofrece |
|---|---|---|
| **Web pública** | Cualquier persona | Historia, servicios, galería y contacto |
| **Zona de familias** | Familiares de residentes | Comunicados, actividades con fotos y menús semanales, con un código de acceso |
| **Panel de gestión** | Trabajadores del centro | Publicar todo lo anterior con formularios sencillos, sin conocimientos técnicos |

## Estado del proyecto

En desarrollo activo.

- [x] Web pública, adaptada a móvil, tablet y escritorio
- [x] Interfaz del panel de gestión, con dos roles y modo oscuro
- [x] Base de la API, preparada para Cloudflare Workers y para Docker
- [ ] Acceso de las familias con código
- [ ] Comunicados, menús y actividades con datos reales
- [ ] Acceso de los trabajadores con Microsoft 365 y almacenamiento en SharePoint

> [!NOTE]
> El panel de gestión es todavía una demostración: el acceso es simulado, los datos son inventados y no se incluye en la web publicada.

## Capturas

<table>
  <tr>
    <td width="50%"><img src="docs/capturas/gestion-inicio.webp" alt="Inicio del panel de gestión, con accesos directos y lo último publicado" /></td>
    <td width="50%"><img src="docs/capturas/gestion-codigos.webp" alt="Listado de códigos de acceso de residentes de ejemplo" /></td>
  </tr>
  <tr>
    <td align="center"><b>Panel de gestión</b></td>
    <td align="center"><b>Códigos de acceso</b> (datos de ejemplo)</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/capturas/galeria.webp" alt="Galería de fotos del centro, con miniaturas" /></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><b>Galería de la web pública</b></td>
  </tr>
</table>

## Arquitectura

```mermaid
flowchart LR
    V([Visitantes]) --> W[Web pública]
    F([Familias]) -.-> Z[Zona de familias]
    T([Trabajadores]) --> G[Panel de gestión]
    Z -.-> A[API con Hono]
    G -.-> A
    A -.-> S[(SharePoint)]
    T -.-> M[Microsoft 365]
```

*Línea continua: ya existe. Línea discontinua: previsto.*

Algunas decisiones de diseño:

- **Una API, dos destinos.** `server/app.ts` solo usa APIs web estándar, así que el mismo código funciona en Cloudflare Workers y en Node. El proyecto puede pasar a un servidor propio sin reescribirlo.
- **Panel separado de la web.** Es una página independiente, con sus propios estilos. Quien visita la web no descarga el código del panel.
- **Los datos, en casa.** Las fotos y los documentos se guardarán en el SharePoint que la organización ya utiliza, no en una base de datos externa.
- **Permisos por rol.** El Administrador lo gestiona todo; el Editor, solo actividades y menús.

## Tecnologías

| Capa | Herramientas |
|---|---|
| Interfaz | React 19, TypeScript, Tailwind CSS 4, Framer Motion |
| Panel de gestión | React Router, flatpickr y componentes basados en TailAdmin |
| API | Hono |
| Compilación | Vite, pnpm |
| Despliegue | Cloudflare Workers o Docker |

## Arrancar en local

Necesitas **Node.js 22.18** o superior y **pnpm**.

```bash
pnpm install
pnpm dev
```

| Dirección | Qué se ve |
|---|---|
| `http://localhost:5173` | Web pública |
| `http://localhost:5173/gestion` | Panel de gestión, en demostración |
| `http://localhost:5173/api/salud` | Comprobación de la API |

### Comandos

| Comando | Qué hace |
|---|---|
| `pnpm dev` | Web, panel y API en desarrollo |
| `pnpm build` | Comprueba los tipos y compila en `dist` |
| `pnpm start` | Sirve lo compilado con Node, en el puerto 8080 |
| `pnpm start:cloudflare` | Sirve lo compilado con el entorno local de Cloudflare |

### Con Docker

```bash
docker build -t portal-hospital .
docker run --rm -p 8080:8080 portal-hospital
```

## Estructura

```text
├── index.html           Entrada de la web pública
├── gestion.html         Entrada del panel de gestión
├── src/
│   ├── components/      Secciones de la web
│   ├── pages/           Aviso legal, cookies, accesibilidad y ayudas
│   └── gestion/         Panel de gestión
├── server/
│   ├── app.ts           API común
│   ├── cloudflare.ts    Entrada para Cloudflare Workers
│   └── node.ts          Entrada para Node y Docker
├── wrangler.jsonc       Configuración de Cloudflare
└── Dockerfile           Imagen con la web y la API
```

## Autoría y licencia

Diseño y desarrollo de [Francisco Reyes](https://github.com/reyesfr24).

El código se publica para consulta: todos los derechos reservados. El nombre, los logotipos y las fotografías pertenecen a sus titulares. El panel incluye componentes de [TailAdmin](https://tailadmin.com), con [licencia MIT](src/gestion/LICENSE-TailAdmin.md).
