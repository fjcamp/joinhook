# JH-WEB-TESTS-CI-CP-2026-12-22-001

**Fecha:** 2026-12-22  
**Estado:** PRUEBAS Y PIPELINE PREPARADOS / EJECUCIÓN PENDIENTE / SIN DESPLIEGUE  
**PR:** https://github.com/fjcamp/joinhook/pull/51

## Rama y baseline

- Repositorio público: fjcamp/joinhook.
- Rama base: rebuild/angular-nestjs-cloud-first.
- Rama de propuesta: feature/web-ux-cpanel-hardening-2026-12-22-2.
- Node fijado en .nvmrc: 26.15.1.
- Angular framework: 22.3.4.
- Angular CLI / build: 22.3.2.
- TypeScript: 6.0.3 (compatibilidad Angular 22 >=6.0 y <6.1).
- NestJS: 12.7.3.
- Vitest: 5.1.2; jsdom: 31.3.0.
- Playwright: 1.66.1; Chromium.
- Wrangler: 4.176.0.

## Pruebas de código agregadas

- Angular Home: propuesta principal, tres recorridos y foco del carrusel.
- Sitemap: rutas únicas, rutas registradas y objetivos CTA.
- API Health use case: delegación en puerto y estado resultante.
- Playwright E2E: Home, ruta de terreno, scroll del carrusel móvil, menú responsive y formulario deshabilitado.
- Static output verifier: index.html, referencias JS/CSS, rutas de assets, source maps, archivos privados y patrones conocidos de secretos.

## CI y artefactos

Workflow: .github/workflows/joinhook-web-ci.yml

El workflow exige lockfile, ejecuta npm ci, npm audit (high), Vitest, Playwright Chromium, build Angular/Nest, verificación del output, creación de ZIP de staging, checksum SHA-256 y atestación GitHub.

- ZIP: joinhook-web-cpanel-staging-<SHA>.zip
- SHA256: archivo .sha256 adyacente.
- Atestación: actions/attest SLSA.
- Retención de ZIP: 14 días.
- Retención de Playwright report: 7 días.

No contiene credenciales de FTP/cPanel. No despliega por sí mismo a cPanel ni modifica DNS.

## ZIP cPanel

El generador de paquete copia exclusivamente dist/web/browser y añade:
- .htaccess SPA con fallback y 404 para assets ausentes;
- X-Robots-Tag noindex;
- robots.txt Disallow: /;
- BUILD-MANIFEST.txt y DEPLOYMENT-INSTRUCTIONS.txt.

El artefacto está marcado como STAGING ONLY y no debe extraerse sobre public_html o el dominio principal.

Procedimiento en rebuild/docs/CPANEL-ZIP-VERIFICATION-AND-EXTRACTION.md. En cPanel habilitar Show Hidden Files para comprobar .htaccess.

## Preview cloud

Cloudflare Worker Previews preparados en wrangler.jsonc y documentados en CLOUD-WORKER-PREVIEW.md. Requiere acceso a la cuenta y autorización GitHub del usuario. Worker de laboratorio joinhook-web-lab, sin custom domain ni recursos productivos. No hay Preview URL conectada todavía; Preview URLs son públicas por defecto y debe usarse Access para contenido no público.

## Desarrollo local

Guía: rebuild/docs/LOCAL-DEVELOPMENT-WINDOWS.md. VS Code, Node 26.15.1 y Git. Primera instalación npm install crea package-lock.json; después instalar con npm ci. Página en http://localhost:4200.

En Windows 11 o posterior, Playwright Chromium se puede instalar localmente. Para Windows 10, priorizar vista local y ejecutar E2E en GitHub Actions Linux si el navegador ya no está soportado por la versión instalada.

## Validación real al checkpoint

- package-lock.json: NO EXISTE.
- npm ci: NO EJECUTADO.
- npm test: NO EJECUTADO.
- npm audit: NO EJECUTADO.
- Angular/Nest build: NO EJECUTADO.
- ZIP: NO GENERADO.
- SHA256: NO GENERADO.
- Atestación: NO GENERADA/NO VERIFICADA.
- Cloudflare Worker: no conectado ni desplegado.
- cPanel: no inspeccionado ni modificado.
- Staging cPanel: no desplegado.
- Producción WordPress/Divi: intacta.
- DNS, correo, SSL y bases de datos: no modificados.

El entorno de esta sesión no pudo descargar dependencias ni generar un lockfile de forma reproducible; no se afirma que los tests o builds hayan pasado.

## Próximos pasos

1. Instalar Node 26.15.1 y Git en el PC.
2. Clonar esta rama y ejecutar npm install para crear package-lock.json.
3. Subir el lockfile y revisar el workflow CI.
4. Corregir todo error de install, audit, typecheck, tests o build con evidencia del log.
5. Esperar ZIP/attestation generados por el SHA exacto.
6. Conectar Cloudflare Worker Preview en el dashboard, sin dominio custom y con Access si requiere privacidad.
7. Revisar visualmente en preview.
8. Descargar ZIP, validar SHA/attestation y extraer solo en document root de staging cPanel.
9. Ejecutar QA, backup/restore y rollback.
10. Cambiar producción solo con aprobación expresa.

**Regla:** no hay ZIP de descarga hasta que el workflow complete sus gates. Código versionado no equivale a build verificado. NO EVIDENCE = NO CLAIM.

## Primera ejecución GitHub Actions

- Commit: `0992eed0b22ead3f47c3f1161e3d3802b9e35d5b`
- Workflow: `JoinHook Web — CI and cPanel staging package`
- Run: https://github.com/fjcamp/joinhook/actions/runs/50973525574
- Resultado: `failure` en el paso `Require committed lockfile`.
- La comprobación detectó que `rebuild/package-lock.json` no existe.
- Node setup, npm ci, audit, Vitest, Playwright, builds, ZIP y atestación fueron omitidos.
- Interpretación: el workflow se activó y aplicó el gate previsto; todavía no existe evidencia de instalación o compilación.
- Próxima acción necesaria en PC con Node 26.15.1: `npm install` en `rebuild/`, revisar y versionar package-lock.json; luego ejecutar CI otra vez.