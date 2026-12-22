# JoinHook — despliegue del frontend Angular estático en cPanel

**Fecha:** 2026-12-22  
**Estado:** DISEÑO DE DESPLIEGUE / NO EJECUTADO  
**Alcance:** frontend institucional Angular; no incluye despliegue del API NestJS, cambios de DNS ni reemplazo de producción.

## Decisión

Servir el frontend Angular como archivos estáticos desde el document root del subdominio de staging. Compilar en GitHub Actions o en una máquina CI con Node.js vigente; no compilar en cPanel.

El frontend público no requiere un proceso Node/Passenger permanentemente activo. cPanel se limita a servir HTML, CSS, JavaScript e imágenes mediante Apache/LiteSpeed.

Esta separación evita que la disponibilidad del sitio institucional dependa del proceso Node del API y reduce presión sobre los límites de CPU, RAM, procesos e I/O del hosting compartido.

## Topología objetivo

GitHub branch / Pull Request
→ GitHub Actions (Node.js 26 LTS)
→ npm ci (requiere package-lock.json versionado)
→ pruebas / auditoría / build Angular
→ inspección del artefacto y smoke tests
→ artefacto estático con SHA de commit
→ cPanel — document root de staging.joinhook.cl

El API NestJS, cuando esté listo, será un servicio separado (por ejemplo api-staging.joinhook.cl) y tendrá su propio gate de runtime, memoria, conexiones, seguridad y persistencia. No debe compartir despliegue ni rollback con los archivos estáticos.

## Directorios

- Producción actual joinhook.cl: WordPress + Divi, según último reporte del usuario; conservar sin cambios hasta aprobar relevo.
- Staging: subdominio y document root aislados. Confirmar ruta real desde cPanel antes de subir artefactos.
- No asumir rutas antiguas /home/... como vigentes; son antecedentes de instalaciones previas.
- No alojar credenciales ni archivos .env en public_html.

## Inventario integral de cPanel y dominio

| Componente | Qué verificar | Regla de no regresión |
|---|---|---|
| Dominios y DNS | dominio principal, subdominios, A/AAAA/CNAME, TTL y nameservers | staging usa subdominio aislado; no modificar A/AAAA/MX de producción en una prueba. |
| Document root | ruta real del dominio/subdominio y permisos | separar staging de WordPress/Divi y de cualquier Application Root Passenger. |
| Servidor web | Apache/LiteSpeed, módulos mod_rewrite/mod_headers, AllowOverride y soporte .htaccess | comprobar en staging; no suponer que toda directiva Options está permitida. |
| TLS/SSL | AutoSSL, certificado y redirección HTTPS en cada subdominio | HTTPS verificado antes de publicar; evitar loops con proxy/HTTPS del proveedor. |
| Node/Passenger | OS CloudLinux, selector Node, versión, Application Root, startup file, logs, reinicio | solo API; no usar Passenger para el frontend estático. |
| Recursos LVE | CPU, RAM, Entry Processes, NPROC, IO/IOPS, disco, inodos y throttling | build fuera del hosting; observar consumo real en staging. |
| Bases de datos | motor disponible, versión, host/socket, cuotas, usuarios, grants, conexiones locales y remotas | no declarar PostgreSQL operativo hasta completar prueba de conexión y restauración. |
| Correo | MX, SPF, DKIM, DMARC, buzones y SMTP transaccional | no cambiar correo o MX durante el reemplazo web; el formulario debe usar un canal validado. |
| Tareas programadas | Cron Jobs, zona horaria, propietario, logs y solapamientos | no crear cron sin caso de uso, bloqueo y observabilidad. |
| Seguridad | usuarios cPanel/FTP/SSH, 2FA si disponible, permisos, firewall, WAF/ModSecurity, IP allowlist | mínimo privilegio; secretos fuera de public_html y del repositorio. |
| Respaldos y logs | copias automáticas, retención, restauración, error/access logs y logs Passenger | hacer copia antes de cada cambio y probar restore, no solo confirmar que el backup existe. |
| Caché/CDN | cache del proveedor, Cloudflare si se utiliza, TTL, invalidación y proxy | no cachear HTML de modo que mantenga bundles antiguos; no introducir CDN en paralelo sin comprobar DNS y SSL. |

### Reglas específicas de .htaccess

La plantilla `apache-angular-spa.htaccess.example` solo aplica en un document root limpio. Algunos alojamientos restringen `Options` por `AllowOverride`; si esa directiva causa HTTP 500, no modificar producción: retirar o ajustar la directiva en staging y consultar al proveedor. También debe confirmarse que mod_rewrite y mod_headers estén disponibles. Si el servidor real usa OpenLiteSpeed o una configuración distinta a la ficha comercial, verificar expresamente el comportamiento de .htaccess antes de desplegar.

## Requisitos antes de desplegar

1. Crear/verificar subdominio staging con document root separado del sitio público actual.
2. Confirmar SSL/AutoSSL para staging antes de forzar HTTPS.
3. Obtener un respaldo y comprobar una restauración en entorno aislado.
4. Crear package-lock.json usando Node/NPM seleccionados y versionarlo. En este repositorio actualmente no se encontró lockfile.
5. Angular Application Builder entrega para alojamiento estático el contenido de dist/web/browser. Confirmarlo en el primer build real y empaquetar ese directorio, no la carpeta padre completa.
6. Revisar todas las rutas de SITE-MAP.md, metadata y redirecciones 301 desde URLs históricas.
7. Incorporar fotografías únicamente cuando origen, licencia/autorización, texto alternativo y destino editorial estén registrados.

## Configuración de Apache/LiteSpeed

apache-angular-spa.htaccess.example es una plantilla para un document root Angular limpio. Su objetivo:

- servir archivos y directorios existentes directamente;
- resolver rutas del Angular Router hacia index.html;
- mantener en 404 los archivos estáticos inexistentes, evitando que una ruta .js o .css devuelva HTML;
- desactivar MultiViews y listados de directorios;
- no cachear index.html;
- cachear bundles CSS/JS con hash por un año;
- usar una caché más corta para imágenes y recursos manualmente nombrados;
- añadir headers básicos de seguridad.

No copiar este archivo encima del .htaccess existente de WordPress o Passenger. En staging limpio, instalarlo después de guardar una copia de la configuración anterior. En producción, cualquier combinación de reglas debe revisarse para no interferir con WordPress, Passenger, AutoSSL o reglas del proveedor.

En staging, activar el header X-Robots-Tag: noindex, nofollow, noarchive. Retirarlo al generar el artefacto o configuración de producción. El HTML de producción no debe llevar una directiva noindex heredada del staging.

## Node.js y cPanel

Node.js no es necesario para servir el frontend estático. Solo será requerido para compilar en CI y ejecutar el API NestJS, si se decide alojarlo en cPanel.

Para construir Angular 22 se debe usar Node 22.22.3+, 24.15+ o 26.x según la matriz oficial de compatibilidad. Preferir Node 26 Active LTS en CI; Node 24 es alternativa Maintenance LTS. Node 20 está EOL y no es una base aceptable para la nueva línea.

CloudLinux Node.js Selector usa Passenger y sus versiones disponibles dependen del sistema operativo del servidor: Node 26 está publicado para CloudLinux 8 y 9; Node 24 para 8, 9 y 10. No asumir que la cuenta dispone de esas versiones; verificar el selector real y el OS de la máquina.

CloudLinux documenta una limitación de Passenger al cargar módulos ECMAScript directamente. El API NestJS de esta rama se configuró como CommonJS en su package.json específico y se incluye un ejemplo de startup CJS para evitar depender de un wrapper ESM. El resultado debe validarse con el Passenger exacto del proveedor antes de aceptar el despliegue.

Para alojar NestJS en cPanel, comprobar en la cuenta real:
- Node 24 o 26 disponible en Setup Node.js App / CloudLinux Node.js Selector;
- Passenger soportado y estado de la aplicación;
- CPU, RAM, Entry Processes, NPROC, IO/IOPS y límites de tiempo;
- puertos internos y variable PORT;
- certificados TLS del subdominio API;
- conexiones salientes y restricciones de red;
- soporte efectivo de PostgreSQL local, versión, cuota y conexión desde Passenger;
- logs accesibles, restart y rollback.

Si solo aparece Node 20.20.2, no desplegar una nueva aplicación NestJS allí. Mantener el API fuera de ese hosting compartido o solicitar al proveedor el runtime soportado; no degradar Angular/Nest ni usar runtime EOL para adaptarse al panel.

## Protocolo de despliegue

1. PR aprobado en la rama de reconstrucción.
2. CI verde para el SHA exacto.
3. Descargar artefacto de ese mismo SHA.
4. Conservar copia íntegra del staging anterior.
5. Extraer primero en un directorio temporal dentro del staging.
6. Verificar que index.html, bundles con hash y recursos esperados están en el nivel correcto.
7. Sincronizar el artefacto completo de forma controlada; no mezclar bundles de dos builds.
8. Validar rutas profundas, CSS, JS, imágenes, favicon, navegación móvil y consola del navegador.
9. Comprobar que un archivo .js inexistente devuelve 404 y no 200 text/html.
10. Confirmar X-Robots-Tag: noindex, nofollow en staging.
11. Ejecutar QA móvil/teclado/accesibilidad y probar formularios (todavía desconectados).
12. Guardar SHA, artefacto, fecha, evidencia y resultado en bitácora.

## Mejora SEO recomendada

La primera compilación debe asegurar que las rutas de Angular funcionan con fallback SPA. En una segunda iteración, incorporar prerenderizado estático de las rutas públicas mediante Angular SSR/SSG en CI. Angular puede generar HTML por ruta y copiarlo como archivos estáticos, sin mantener un Node server en cPanel. No activar outputMode static hasta configurar y probar Server Routes y las rutas reales de la web; el objetivo es SEO/rendering, no añadir un servidor productivo.

## Gate de promoción a producción

No sustituir WordPress/Divi hasta cumplir todos:
- staging aprobado visual y funcionalmente;
- todas las rutas críticas y redirecciones verificadas;
- activos reales y derechos de imagen revisados;
- metadatos, sitemap, robots, analítica y Search Console revisados;
- formulario real y API implementados, con seguridad y privacidad evaluadas, o contacto explícitamente limitado a un canal que ya esté confirmado;
- respaldo de producción y rollback probado;
- ventana de cambio acordada y aprobación explícita del usuario.

## Incidentes que no se deben repetir

- Compilar proyectos pesados directamente en el hosting compartido: un build histórico Next/Turbopack agotó memoria LVE.
- Reiniciar Passenger esperando que eso repare un 404 de recursos estáticos: el incidente anterior se debió a la separación entre runtime y document root.
- Mezclar bundles, estilos o assets de distintos SHA/builds.
- Ejecutar despliegue a producción desde un branch no aprobado o sin artefacto CI.
- Sobrescribir public_html/.htaccess sin revisar reglas WordPress/Passenger.
- Suponer que almacenamiento/base de datos "ilimitados" significan CPU, RAM o procesos ilimitados.
- Abrir formularios si todavía no existe receptor, validación, almacenamiento seguro, consentimiento y aviso correcto.
- Declarar PostgreSQL disponible solo porque aparece una opción en el panel; probar conexión real y límites.

## Estado del frontend al 22-12-2026

- Angular y NestJS están versionados bajo rebuild/.
- La Home tiene una primera implementación de carrusel horizontal con controles y espacios marcados para fotografía autorizada; aún faltan activos visuales reales.
- El formulario de captación se mantiene deshabilitado deliberadamente.
- No se encontró package-lock.json, no se ha confirmado un build, QA funcional ni despliegue de esta rama.
- La rama de mejora es una propuesta separada; no está fusionada a la rama base de reconstrucción.


## Generación y descarga del ZIP de staging

El ZIP no se crea manualmente desde el código fuente ni desde una carpeta de node_modules. Se genera solo después de:
- npm ci con package-lock.json versionado;
- npm test;
- npm audit --audit-level=high;
- build Angular;
- comprobación de rutas JS/CSS y recursos;
- type check y build API.

El workflow `.github/workflows/joinhook-web-ci.yml` produce:
- `joinhook-web-cpanel-staging-<SHA>.zip`;
- `joinhook-web-cpanel-staging-<SHA>.zip.sha256`;
- atestación GitHub de procedencia del ZIP, cuando la ejecución proviene de la rama del repositorio.

La retención del artefacto está fijada en 14 días. La descarga se realiza desde Actions → ejecución del SHA → Artifacts. No se debe publicar un enlace de descarga externo permanente ni almacenar ZIP en el repositorio.

Verificación en Windows:
```powershell
Get-FileHash .\joinhook-web-cpanel-staging-<SHA>.zip -Algorithm SHA256
Get-Content .\joinhook-web-cpanel-staging-<SHA>.zip.sha256
gh attestation verify .\joinhook-web-cpanel-staging-<SHA>.zip --repo fjcamp/joinhook
```

La atestación requiere GitHub CLI actualizado. Si no se dispone de gh, el SHA-256 sigue siendo obligatorio; la comprobación de procedencia criptográfica quedará pendiente y no se debe afirmar como verificada.

El paso operativo completo de cPanel está documentado en `CPANEL-ZIP-VERIFICATION-AND-EXTRACTION.md`.

## Preparación de prueba cloud

Para revisar la interfaz sin cPanel se prepara un Worker Preview independiente en Cloudflare:
- nombre `joinhook-web-lab`;
- root `rebuild/`;
- build `npm ci && npm run build:web`;
- preview `npx wrangler preview`;
- sin custom domain, sin joinhook.cl y sin recursos productivos.

Los Worker Previews son públicos por defecto; habilitar Cloudflare Access antes de compartir una preview con contenido privado. La configuración no crea ni autoriza por sí misma una cuenta Cloudflare ni un despliegue.
