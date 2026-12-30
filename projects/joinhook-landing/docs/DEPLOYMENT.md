# Despliegue — destinos.joinhook.cl

Estado: PLANIFICADO; no publicado.

## Objetivo
Alojar el build estático de Next.js en el document root del subdominio destinos.joinhook.cl.

## Procedimiento propuesto
1. Verificar proveedor y acceso a DNS/cPanel.
2. Confirmar que el subdominio existe o documentar la configuración requerida, sin modificar DNS todavía.
3. Verificar SSL, document root, cuota, permisos, compresión y reglas de fallback.
4. Ejecutar npm ci, npm run typecheck y npm run build en entorno limpio.
5. Revisar contenido de out/ y probar localmente.
6. Crear respaldo del document root objetivo antes de transferir.
7. Subir solo los archivos de out/ al document root confirmado.
8. Verificar HTTPS, rutas, responsive, metadatos y consola.
9. Mantener rollback disponible.

## No hacer
- No modificar joinhook.cl principal.
- No cambiar DNS, MX ni certificados sin autorización específica.
- No publicar formulario de captación hasta que API, privacidad y CRM estén verificados.
- No reutilizar credenciales ni bases de datos de SnowWise.
