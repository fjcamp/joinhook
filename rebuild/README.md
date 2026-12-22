# Nueva web JoinHook

**Estado:** fundación Angular + NestJS y primera iteración UX; build, pruebas y despliegue todavía pendientes.  
**Rama base de reconstrucción:** rebuild/angular-nestjs-cloud-first  
**Rama de endurecimiento UX/hosting:** feature/web-ux-cpanel-hardening-2026-12-22-2

La carpeta rebuild mantiene la reconstrucción institucional separada del legado Next.js en la raíz y de la rama main.

## Aplicaciones

- apps/web: frontend público Angular.
- apps/api: backend NestJS con arquitectura hexagonal.

## Arquitectura prevista

- Angular + TypeScript para el sitio público.
- Frontend compilado en CI y servido como archivos estáticos desde un document root aislado de cPanel/Apache/LiteSpeed.
- NestJS para API privada/pública cuando exista un runtime compatible y capacidad de hosting verificada.
- PostgreSQL como persistencia objetivo, sujeto a proveedor, versión, conectividad y límites reales.
- GitHub como fuente de verdad del código.

## Estado de los formularios

Los formularios siguen siendo vistas previas deshabilitadas. No almacenar ni enviar información hasta que existan API, validación, protección antispam, almacenamiento seguro, política de privacidad y pruebas.

## Construcción y publicación

No ejecutar builds en cPanel. El historial del hosting registró agotamiento de memoria LVE durante builds Next/Turbopack. El despliegue Angular está documentado en docs/CPANEL-STATIC-ANGULAR-DEPLOYMENT.md.

No se encontró package-lock.json en la rama auditada. La instalación reproducible y la compilación quedan bloqueadas hasta generar y versionar el lockfile y ejecutar el gate de build en CI.

No modificar producción, DNS, cPanel, WordPress/Divi, correo o bases sin autorización explícita.
