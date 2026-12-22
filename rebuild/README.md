# Nueva web JoinHook

**Estado:** reconstrucción Angular + NestJS; primeras pruebas, empaquetado y previews en preparación. Build y despliegue todavía pendientes.  
**Rama base:** rebuild/angular-nestjs-cloud-first  
**Rama de mejora:** feature/web-ux-cpanel-hardening-2026-12-22-2  
**PR #51:** https://github.com/fjcamp/joinhook/pull/51

La carpeta rebuild mantiene la reconstrucción institucional separada del legado Next.js de la raíz y de la rama main.

## Tecnología fijada

- Angular framework 22.3.4.
- Angular CLI / build 22.3.2.
- TypeScript 6.0.3 (Angular 22 requiere >=6.0 y <6.1).
- Node 26 LTS para desarrollo y CI; Node 24.15+ como alternativa compatible.
- NestJS 12.7.3, arquitectura hexagonal y CommonJS para posible Passenger.
- Vitest 5.1.2 + jsdom 31.3.0.
- Playwright 1.66.1 + Chromium para E2E.
- Wrangler 4.176.0 para Cloudflare Worker Previews.
- PostgreSQL continúa como destino potencial sin conexión validada.

## Primer inicio en Windows

Lee docs/LOCAL-DEVELOPMENT-WINDOWS.md. Requiere Visual Studio Code, Node 26 LTS y Git for Windows.

Una vez clonado el repositorio y dentro de esta carpeta:
1. Primera instalación: npm install (genera package-lock.json).
2. Versionar y subir package-lock.json a esta rama.
3. Instalaciones siguientes: npm ci.
4. Ejecutar npm test y npm run build:web.
5. Ejecutar npm run dev:web y abrir http://localhost:4200.

## Pruebas y publicación

- docs/TESTING-AND-CI.md describe las pruebas y los gates.
- docs/CLOUD-WORKER-PREVIEW.md describe el entorno cloud aislado.
- docs/CPANEL-STATIC-ANGULAR-DEPLOYMENT.md y docs/CPANEL-ZIP-VERIFICATION-AND-EXTRACTION.md describen el paquete ZIP y su extracción.
- El workflow .github/workflows/joinhook-web-ci.yml genera el artefacto de staging, checksum SHA-256 y atestación cuando el lockfile, tests, audit y builds pasan.

## Hosting

El frontend se compila en CI y se sirve como archivos estáticos desde un document root separado en cPanel. NestJS no se necesita para representar las páginas y solo se desplegará si el hosting supera la verificación de runtime, Passenger, recursos, conectividad y base de datos.

## Formularios y límites

Los formularios permanecen deshabilitados. No hay CRM, persistencia, ni receptor de consultas conectado. No insertar secretos, .env, credenciales, datos personales ni documentos privados en el repositorio público.

No modificar producción, DNS, cPanel, WordPress/Divi, correo o bases de datos sin autorización expresa.
