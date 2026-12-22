# JoinHook Web — preview cloud aislado con Cloudflare Workers

**Estado:** CONFIGURACIÓN PREPARADA / REQUIERE CUENTA Y AUTORIZACIÓN DEL USUARIO  
**Worker de laboratorio:** joinhook-web-lab  
**Proyecto raíz:** rebuild/

## 1. Motivo de la selección

La guía actual de Cloudflare para Angular recomienda Workers con Static Assets para proyectos nuevos. Worker Previews permite que cada rama no productiva tenga una URL propia y ajustes separados. Es adecuada para revisar la interfaz y validar rutas en la nube sin usar cPanel ni conectar el dominio público.

La configuración del repositorio es rebuild/wrangler.jsonc:
- Worker: joinhook-web-lab.
- Assets: dist/web/browser.
- SPA fallback: single-page-application.
- Variable de entorno preview: JOINHOOK_ENVIRONMENT=preview.

## 2. Qué se obtiene

- Preview URL por rama.
- URL única para una versión concreta.
- Variables y bindings separados para Preview.
- Header noindex para previews en workers.dev.
- No requiere modificar DNS de joinhook.cl ni el document root de producción.

Las URLs de preview son públicas por defecto. Antes de compartir contenido no público, habilitar Cloudflare Access y restringir usuarios o correos autorizados.

## 3. Configuración en Cloudflare Dashboard

Requiere iniciar sesión en la cuenta Cloudflare y autorizar GitHub. No se ha realizado desde este cambio de código.

1. Abrir Cloudflare Dashboard → Workers & Pages.
2. Crear aplicación → Workers → conectar GitHub.
3. Autorizar solo el repositorio fjcamp/joinhook.
4. Seleccionar joinhook-web-lab como nombre del Worker, coincidente con wrangler.jsonc.
5. Configurar el directorio raíz como rebuild.
6. Build command: npm ci && npm run build:web.
7. Deploy command para la rama de producción del Worker de laboratorio: npx wrangler deploy.
8. Habilitar Preview Builds para ramas distintas de la rama de producción.
9. Preview command: npx wrangler preview.
10. Mantener sin custom domain, sin rutas a joinhook.cl y sin variables/secretos productivos.
11. No añadir bindings D1, R2, KV, Durable Objects, colas, correo ni conexiones de base de datos en esta etapa.

## 4. Control de ramas

- Rama de desarrollo feature/web-ux-cpanel-hardening-2026-12-22-2: genera Worker Preview.
- Rama base rebuild/angular-nestjs-cloud-first: mantener como rama de integración y revisión.
- Repositorio main conserva legado; no usarlo como base de la nueva web sin verificar que contiene rebuild/.

Para reducir riesgo, no conectar el Worker a un dominio personalizado ni usar joinhook.cl. El Worker es un laboratorio de revisión visual, sin usuarios ni clientes reales.

La rama que Cloudflare trate como production branch debe seleccionarse de forma explícita en el panel y mantenerse protegida. Ningún commit de esta fase debe asociarse a un dominio público ni a recursos de producción.

## 5. Comandos locales de preview

Desde rebuild/, después de instalar dependencias y ejecutar el build:

~~~powershell
npm run preview:cloudflare
~~~

Para desplegar una Preview vinculada a la rama Git actual:

~~~powershell
npx wrangler preview
~~~

Cloudflare devuelve una Preview URL y una URL de deployment específica. No asumir que funcionó hasta copiar y abrir la URL que informe Wrangler.

## 6. Separación de entornos

| Elemento | Preview | Producción |
|---|---|---|
| Nombre | joinhook-web-lab / branch preview | No configurar en esta fase |
| Dominio personalizado | Ninguno | joinhook.cl permanece en WordPress/Divi |
| API | No conectada | No conectada |
| Base de datos | Ninguna | Ninguna |
| Formularios | Deshabilitados | No usar |
| Secretos | Ninguno | Ninguno |
| Indexación | noindex | Política de producción por definir |

## 7. Criterios de aceptación

- Home, tres recorridos y navegación se muestran correctamente.
- Las rutas profundas responden y se recargan.
- JS, CSS e imágenes cargan sin 404.
- Consola sin excepciones críticas.
- Mobile, tablet y desktop se revisan.
- Worker Preview tiene noindex.
- No se conectan datos ni servicios productivos.
- PR conserva SHA, URL de preview, capturas y resultado QA.

## 8. Documentación oficial

- Angular en Cloudflare Workers: https://developers.cloudflare.com/workers/framework-guides/web-apps/angular/
- Workers Builds: https://developers.cloudflare.com/workers/ci-cd/builds/
- Build branches: https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/
- Worker Previews: https://developers.cloudflare.com/workers/previews/
- Preview setup: https://developers.cloudflare.com/workers/previews/get-started/
- Wrangler preview: https://developers.cloudflare.com/workers/wrangler/commands/workers/#preview

**Regla:** ninguna conexión a joinhook.cl, producción, bases de datos o secretos se habilita en este laboratorio.
