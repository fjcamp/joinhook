# Desarrollo local de JoinHook Web en Windows

**Proyecto:** rebuild/  
**Objetivo:** abrir la web en un navegador local sin modificar joinhook.cl ni el hosting.

## 1. Instalar herramientas

- Visual Studio Code: https://code.visualstudio.com/Download
  - Windows 10/11, User Installer, x64 para equipos Intel/AMD.
- Node.js 26 LTS: https://nodejs.org/en/download
  - Instalar Windows Installer (.msi) x64.
- Git for Windows: https://git-scm.com/download/win

Después de instalar, cerrar y volver a abrir PowerShell y VS Code. Verificar:

~~~powershell
node --version
npm --version
git --version
~~~

Node debe ser 26.x.

## 2. Descargar la rama de trabajo

Abrir PowerShell en una carpeta de proyectos, por ejemplo C:\Proyectos:

~~~powershell
New-Item -ItemType Directory -Force C:\Proyectos | Out-Null
Set-Location C:\Proyectos

git clone --branch feature/web-ux-cpanel-hardening-2026-12-22-2 --single-branch https://github.com/fjcamp/joinhook.git
Set-Location .\joinhook\rebuild
~~~

La carpeta rebuild contiene la nueva web. No trabajar en el Next.js histórico de la raíz.

## 3. Generar el lockfile e instalar dependencias

La rama no contiene todavía package-lock.json.

En la primera instalación, ejecutar una sola vez:

~~~powershell
npm install
~~~

Esto debe crear package-lock.json. Es el archivo que fija la resolución exacta de dependencias para GitHub Actions y otros computadores.

Revisar y publicar el archivo:

~~~powershell
git status
git add package-lock.json
git commit -m "build: add reproducible npm lockfile"
git push origin feature/web-ux-cpanel-hardening-2026-12-22-2
~~~

Después de que el lockfile exista en Git, utilizar npm ci para instalaciones limpias:

~~~powershell
npm ci
npx playwright install chromium
~~~

Si npm install falla, no borrar el lockfile ni cambiar versiones a ciegas. Guardar el mensaje completo.

## 4. Ejecutar pruebas y abrir la web

~~~powershell
npm run test:unit
npm test
npm run build:web
npm run dev:web
~~~

Abrir http://localhost:4200. El servidor de desarrollo recarga la interfaz al guardar archivos.

Para detenerlo, presionar Ctrl+C en la terminal.

## 5. Comprobaciones adicionales

~~~powershell
npm run check:api
npm run build:api
npm run verify:static
npm audit --audit-level=high
~~~

La base de datos todavía no está conectada y los formularios continúan deshabilitados.

## 6. Abrir carpeta en VS Code

Desde la carpeta rebuild:

~~~powershell
code .
~~~

La primera ejecución de Playwright necesita descargar Chromium. En Windows 11 o posterior se puede instalar con el comando anterior. En equipos Windows 10, usar la web local con npm run dev:web y dejar las pruebas E2E en GitHub Actions Linux si el navegador ya no está soportado oficialmente por la versión instalada.

Extensiones recomendadas:
- Angular Language Service.
- ESLint.
- EditorConfig for VS Code.

## 7. Precauciones

- No introducir archivos .env, contraseñas, tokens ni credenciales en Git.
- No usar datos personales reales en pruebas.
- No cambiar DNS, cPanel ni WordPress desde el entorno local.
- No presentar la vista local como web publicada.
- No habilitar el formulario antes de tener API receptora y política de privacidad validada.

## Estado

La configuración y las pruebas están versionadas, pero la instalación, el lockfile, la ejecución local y la compilación deben confirmarse en un PC con Node 26 y acceso a npm.
