# JoinHook Web — estrategia de testing y CI

**Corte:** 2026-12-22  
**Estado:** PRUEBAS INICIALES PREPARADAS / EJECUCIÓN PENDIENTE  
**Workflow:** .github/workflows/joinhook-web-ci.yml

## 1. Principio

Cada cambio del sitio pasa por instalación reproducible, pruebas, build y comprobación del artefacto. Un job correcto es evidencia para el SHA que ejecutó el workflow, no para otros commits.

La ausencia de un fallo detectado no demuestra que una función completa esté correcta. Conservar la salida de los tests, SHA, artefacto y evidencia del entorno.

## 2. Capas de prueba

| Capa | Alcance | Herramienta |
|---|---|---|
| Unit testing frontend | Componentes, estados e interacción | Angular test builder + Vitest + jsdom |
| Unit testing API | Casos de uso y puertos hexagonales | Vitest |
| Consistencia editorial | Rutas únicas, rutas registradas y CTA válidos | Vitest |
| Type checking | TypeScript estricto frontend/API | Angular build y tsc |
| Build | Bundle Angular de producción y API NestJS | Angular CLI / Nest CLI |
| Static artifact | index.html, JS/CSS, recursos y ausencia de secretos/source maps | verify-static-output.mjs |
| Security | Dependencias vulnerables | npm audit |
| Deployment package | ZIP staging, contenido, SHA-256 y procedencia | ZIP + sha256sum + GitHub attestations |
| Browser QA | Rutas, CSS, JS, responsive, teclado y formularios | navegador real, manual |
| E2E | Home, navegación, carrusel móvil y formulario deshabilitado | Playwright 1.66.1 + Chromium |

## 3. Pruebas presentes en esta rama

- Home muestra la propuesta de valor y tres tarjetas de recorrido.
- Contenedor del carrusel tiene foco de teclado.
- Sitemap no contiene rutas duplicadas.
- Cada página editorial está registrada en Angular Router.
- Los CTA internos apuntan a rutas existentes.
- Caso de uso Health API delega en el puerto de salida y devuelve el estado recibido.
- El verificador comprueba que index.html referencia archivos JS/CSS presentes en el directorio estático y que no hay source maps ni archivos secretos.

## 4. Comandos locales

Desde rebuild/:

~~~powershell
npm ci
npx playwright install chromium
npm test
npm run build:web
npm run check:api
npm run build:api
npm run verify:static
npm audit --audit-level=high
~~~

Para desarrollo visual:

~~~powershell
npm run dev:web
~~~

La interfaz queda en http://localhost:4200.

## 5. Workflow GitHub Actions

El workflow JoinHook Web — CI and cPanel staging package:
1. Descarga exactamente el SHA de GitHub.
2. Usa Node 26 definido en .nvmrc.
3. Exige package-lock.json.
4. Ejecuta npm ci.
5. Ejecuta npm audit --audit-level=high.
6. Ejecuta pruebas frontend y API.
7. Compila Angular y NestJS.
8. Inspecciona el contenido estático.
9. Crea un ZIP exclusivo de staging.
10. Calcula SHA-256 y prueba integridad del ZIP.
11. Publica el artefacto durante 14 días.
12. Genera atestación de procedencia del ZIP mediante GitHub Actions.

El workflow debe fallar si no hay lockfile, si una prueba falla, si el build falla, si falta un recurso estático, si detecta archivos prohibidos o si el ZIP no se puede abrir.

## 6. Revisión externa pendiente

No declarar la web lista hasta revisar en navegador:
- Chrome y Edge en Windows.
- 1366×768, 1920×1080, tablet y móvil.
- Scroll horizontal con mouse, touch y teclado.
- Menú móvil y foco visible.
- Contraste y zoom.
- Rutas profundas y recarga directa.
- 404 real de JavaScript, CSS, imágenes y páginas desconocidas.
- Errores de consola, fuentes y recursos externos.
- Tamaño total de assets y tiempo de carga.

### Accesibilidad

Criterios mínimos para la siguiente fase:
- WCAG 2.2 AA como referencia de aceptación.
- Jerarquía semántica, landmarks y orden de encabezados.
- Textos alternativos para imágenes informativas.
- Contraste suficiente en texto, enlaces y controles.
- Navegación íntegra por teclado.
- Estado accesible del menú y carrusel.
- Movimiento reducido.
- Formularios con etiquetas, instrucciones y errores accesibles.

### E2E

Playwright 1.66.1 cubre Home, tres recorridos, navegación a detalle, scroll en móvil, menú responsive y estado deshabilitado del formulario. En CI se instala solo Chromium para controlar tiempo y tamaño. El informe HTML, capturas y trazas se guardan como artefacto durante siete días cuando se ejecuta el workflow.

## 7. Seguridad de cadena de suministro

- Acciones GitHub fijadas a commit SHA, no solo etiquetas móviles.
- npm ci con lockfile versionado.
- npm audit para dependencias.
- No permitir secretos en bundles.
- ZIP staging con SHA-256.
- Atestación SLSA de procedencia para el ZIP.
- Verificación de atestación con GitHub CLI antes de extraer.
- Retención del artefacto limitada a 14 días.
- No automatizar FTP/cPanel con credenciales permanentes en GitHub.

## 8. Evidencia actual

A la fecha de este documento:
- las pruebas están creadas como código;
- package-lock.json no existe;
- npm ci no se ha ejecutado;
- tests, audit y build no se han ejecutado en GitHub ni local;
- no existe ZIP de staging publicado;
- no existe atestación verificable;
- no existe preview Cloudflare conectado;
- no existe staging cPanel probado.

Por tanto, el estado correcto es TESTS IMPLEMENTED / EXECUTION PENDING, no VERIFIED.
