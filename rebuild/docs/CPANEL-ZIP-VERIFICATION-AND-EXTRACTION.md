# JoinHook Web — verificación y extracción segura del ZIP en cPanel

**Tipo de paquete:** Angular estático / STAGING ONLY  
**No es un paquete de producción.**

## 1. Descargar el ZIP

Después de que GitHub Actions termine correctamente:
1. Abrir el repositorio fjcamp/joinhook.
2. Seleccionar Actions → JoinHook Web — CI and cPanel staging package.
3. Abrir la ejecución correspondiente al SHA que se desea publicar.
4. En Artifacts, descargar joinhook-web-cpanel-staging-<SHA>.
5. Guardar el ZIP y su archivo .sha256 en la misma carpeta.

La descarga requiere permiso de lectura al repositorio. La retención configurada es 14 días. No usar un artefacto de otro SHA ni un ZIP reenviado sin su checksum.

## 2. Verificar integridad en Windows

En PowerShell, ubicarse en la carpeta de descarga:

~~~powershell
Get-FileHash .\joinhook-web-cpanel-staging-<SHA>.zip -Algorithm SHA256
Get-Content .\joinhook-web-cpanel-staging-<SHA>.zip.sha256
~~~

Comparar exactamente el hash de 64 caracteres. Si no coincide, eliminar esa descarga y volver a descargar el artefacto original.

Para verificar procedencia criptográfica con GitHub CLI, si gh está instalado y autenticado:

~~~powershell
gh attestation verify .\joinhook-web-cpanel-staging-<SHA>.zip --repo fjcamp/joinhook
~~~

No extraer un ZIP con checksum distinto o atestación inválida.

## 3. Preparar cPanel

1. Acceder a cPanel desde el proveedor.
2. Abrir Domains y confirmar que el subdominio de staging tiene su propio Document Root.
3. Comprobar que el directorio no es public_html, joinhook.cl, el directorio WordPress ni un Application Root de Passenger.
4. Confirmar AutoSSL/HTTPS para el subdominio.
5. Hacer copia del contenido del directorio de staging y confirmar que se puede restaurar.
6. Abrir File Manager y navegar exactamente al Document Root de staging.
7. Mostrar archivos ocultos en Settings/More → Show Hidden Files para revisar .htaccess.

## 4. Subir y extraer el ZIP

1. En el Document Root aislado, usar Upload y elegir el ZIP.
2. Esperar a que la carga finalice.
3. Volver al File Manager.
4. Seleccionar el ZIP y elegir Extract.
5. Especificar el Document Root de staging como destino.
6. Comprobar que index.html, los bundles, recursos, .htaccess, robots.txt, BUILD-MANIFEST.txt y DEPLOYMENT-INSTRUCTIONS.txt estén directamente en la raíz del Document Root.
7. No dejar el ZIP dentro del Document Root; moverlo fuera o borrarlo después de validar el checksum.
8. Revisar que el archivo oculto .htaccess se haya extraído. Si File Manager no admite ZIP o no extrae archivos ocultos, detenerse y consultar al proveedor; no construir reglas manualmente sobre producción.

El File Manager oficial admite carga de archivos comprimidos y acción Extract para ZIP cuando el soporte ZIP está habilitado en el servidor. Los archivos que empiezan por punto se ocultan normalmente hasta activar Show Hidden Files.

## 5. Validar staging

- Abrir la home usando HTTPS.
- Abrir una ruta directa, por ejemplo /servicios/terrenos-potencial-turistico.
- Recargar la ruta directamente.
- Inspeccionar CSS, JS, fuentes e imágenes en DevTools.
- Probar un archivo inexistente como /main-no-existe.js: debe responder HTTP 404, nunca 200 text/html.
- Confirmar X-Robots-Tag: noindex, nofollow, noarchive y robots.txt con Disallow: /.
- Verificar que el paquete no tiene formularios habilitados, API, datos ni secretos.
- Registrar SHA, artefacto, fecha, navegador, rutas, resultado y evidencia.

## 6. Rollback de staging

Si algo falla:
1. Retirar solamente los archivos del Document Root de staging.
2. Restaurar la copia anterior de staging.
3. No tocar WordPress/Divi, DNS, MX, API ni bases de datos.
4. Guardar logs y el SHA fallido; no repetir el despliegue sin diagnosticar.

## 7. Prohibiciones

- No extraer este paquete sobre public_html ni el dominio principal.
- No ejecutar en producción.
- No reemplazar el .htaccess de WordPress o Passenger.
- No subir .env, credenciales, SQL dumps, certificados o llaves.
- No usar artefactos caducados, sin checksum o de ramas desconocidas.

## Fuentes

- cPanel File Manager: https://docs.cpanel.net/cpanel/files/file-manager/
- cPanel Upload and Extract: https://support.cpanel.net/hc/en-us/articles/360055141854-Using-File-Manager-To-Extract-Files
- GitHub artifact attestations: https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations
- GitHub CLI attestation verify: https://cli.github.com/manual/gh_attestation_verify
