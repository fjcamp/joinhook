import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const sourceArgument = process.argv[2] ?? 'dist/web/browser';
const outputArgument = process.argv[3] ?? 'dist/cpanel-staging';
const sourceDirectory = path.resolve(process.cwd(), sourceArgument);
const outputDirectory = path.resolve(process.cwd(), outputArgument);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const absolutePath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await walk(absolutePath)));
    } else if (entry.isFile()) {
      results.push(absolutePath);
    }
  }

  return results;
}

const sourceStats = await stat(sourceDirectory).catch(() => null);
if (!sourceStats?.isDirectory()) {
  throw new Error(`Angular browser output does not exist: ${sourceDirectory}`);
}

const relativeOutputFromSource = path.relative(sourceDirectory, outputDirectory);
if (
  relativeOutputFromSource === '' ||
  (!relativeOutputFromSource.startsWith('..') && !path.isAbsolute(relativeOutputFromSource))
) {
  throw new Error('The package directory must be outside the Angular browser output directory.');
}

const indexHtml = await readFile(path.join(sourceDirectory, 'index.html'), 'utf8');
if (!/<jh-root\b/i.test(indexHtml)) {
  throw new Error('Angular root element was not found in the built index.html.');
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(sourceDirectory, outputDirectory, { recursive: true, errorOnExist: true });

const htaccess = String.raw`# JoinHook — Angular static SPA / STAGING ONLY
# Extract this archive only into a dedicated, empty staging document root.
# Do not overwrite WordPress, Passenger, or the production .htaccess file.

DirectoryIndex index.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # Missing static assets must return 404, never the Angular HTML shell.
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_URI} \.(?:avif|css|gif|ico|jpe?g|js|json|map|mjs|otf|png|svg|ttf|txt|webmanifest|webp|woff2?)$ [NC]
  RewriteRule ^ - [R=404,L]

  # Serve existing files directly.
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # Resolve Angular client-side routes.
  RewriteRule ^ index.html [L]
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  Header always set X-Robots-Tag "noindex, nofollow, noarchive"

  <FilesMatch "^index\\.html$">
    Header set Cache-Control "no-cache, no-store, must-revalidate"
  </FilesMatch>

  # Angular production bundles use outputHashing=all.
  <FilesMatch "\\.(?:css|js|mjs)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>

  <FilesMatch "\\.(?:avif|gif|ico|jpe?g|otf|png|svg|webp|woff2?)$">
    Header set Cache-Control "public, max-age=604800"
  </FilesMatch>
</IfModule>
`;

const instructions = `JOINHOOK — PAQUETE DE STAGING PARA CPANEL

Este ZIP contiene exclusivamente el frontend público Angular compilado.
No contiene el código fuente, node_modules, API NestJS, credenciales ni base de datos.

DESTINO
1. Crear o identificar un subdominio de staging con document root propio.
2. Confirmar SSL/AutoSSL y que el document root no sea el de joinhook.cl.
3. Respaldar el contenido anterior de ese document root.
4. Subir este ZIP y extraer su CONTENIDO directamente en el document root vacío.
5. Mostrar archivos ocultos en File Manager para comprobar que .htaccess quedó instalado.
6. Verificar primero la página inicial y después una ruta profunda, por ejemplo /servicios.
7. Probar una ruta JS inexistente: debe devolver HTTP 404 y no HTML.
8. Confirmar el header X-Robots-Tag: noindex, nofollow, noarchive.

ADVERTENCIA
Este es un paquete STAGING NO INDEXABLE. No lo utilices como artefacto de producción.
No lo extraigas sobre public_html, sobre WordPress/Divi ni sobre una aplicación Passenger.
No reemplaces un .htaccess existente sin revisarlo.
El backend y los formularios siguen desconectados.

ROLLBACK
Retira únicamente los archivos de la carpeta de staging y restaura la copia previa.
No elimines ni modifiques archivos del dominio principal.
`;

const manifest = [
  'JoinHook Web — cPanel staging package',
  'Target: STAGING ONLY (X-Robots-Tag noindex)',
  `Commit: ${process.env.GITHUB_SHA ?? 'LOCAL-UNVERIFIED'}`,
  `Workflow run: ${process.env.GITHUB_RUN_ID ?? 'LOCAL'}`,
  `Run attempt: ${process.env.GITHUB_RUN_ATTEMPT ?? 'LOCAL'}`,
  `Created UTC: ${new Date().toISOString()}`,
  `Node: ${process.version}`,
  `npm: ${process.env.npm_config_user_agent ?? 'not-recorded'}`,
  'Backend: NOT INCLUDED',
  'Database: NOT INCLUDED',
  'Forms: DISABLED',
  '',
].join('\n');

await writeFile(path.join(outputDirectory, '.htaccess'), htaccess, 'utf8');
await writeFile(path.join(outputDirectory, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8');
await writeFile(path.join(outputDirectory, 'DEPLOYMENT-INSTRUCTIONS.txt'), instructions, 'utf8');
await writeFile(path.join(outputDirectory, 'BUILD-MANIFEST.txt'), manifest, 'utf8');

const outputFiles = await walk(outputDirectory);
const forbidden = outputFiles.filter((file) => {
  const relativePath = path.relative(outputDirectory, file).replaceAll('\\', '/').toLowerCase();
  return (
    relativePath.endsWith('.map') ||
    /(^|\/)\.env(?:\.|$)/.test(relativePath) ||
    /(^|\/)(?:node_modules|\.git)(?:\/|$)/.test(relativePath) ||
    /\.(?:pem|key|p12|pfx)$/.test(relativePath)
  );
});

if (forbidden.length > 0) {
  throw new Error(`The staging package contains forbidden files: ${forbidden.join(', ')}`);
}

console.log('CPANEL STAGING PACKAGE PREPARED');
console.log(`Directory: ${outputDirectory}`);
console.log(`Files: ${outputFiles.length}`);
console.log('Robots: noindex / disallow all');
