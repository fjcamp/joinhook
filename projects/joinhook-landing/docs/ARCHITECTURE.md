# JoinHook Landing — Arquitectura

Estado: IMPLEMENTED / verificación pendiente.

## Objetivo
Sitio comercial informativo para presentar la evaluación preliminar y orientación sobre el potencial de terrenos rurales para recibir motorhomes y casas rodantes.

## Stack
Next.js 16.3.5, React 19.2.8, TypeScript 6 y exportación estática.

## Límites
- No incorpora base de datos propia.
- No conecta a Supabase ni a SnowWise.
- No incluye autenticación.
- No solicita RUT, escrituras, coordenadas exactas ni datos bancarios.
- No se conecta todavía a la API ni al CRM.
- No altera DNS, hosting ni producción.

## Despliegue objetivo
Compilar con next build desde esta carpeta. La salida estática se genera en out/ y podrá alojarse en el document root de destinos.joinhook.cl, sujeto a auditoría de cPanel, SSL, rutas y recursos disponibles.

## Gates pendientes
1. Incorporar cinco fotografías finales con derechos comerciales.
2. Verificar el correo de contacto.
3. Implementar formulario conectado a la API JoinHook.
4. Ejecutar instalación, typecheck y build.
5. Probar responsive, accesibilidad, navegación y SEO.
6. Auditar hosting y dominio sin modificar producción.
7. Publicar solo después de superar pruebas y controles.