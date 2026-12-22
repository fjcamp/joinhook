import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const outputArgument = process.argv[2] ?? 'dist/web/browser';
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

function fail(message) {
  console.error(`STATIC OUTPUT CHECK FAILED: ${message}`);
  process.exitCode = 1;
}

try {
  const outputStats = await stat(outputDirectory);
  if (!outputStats.isDirectory()) {
    throw new Error(`Output path is not a directory: ${outputDirectory}`);
  }

  const indexPath = path.join(outputDirectory, 'index.html');
  const html = await readFile(indexPath, 'utf8');
  const files = await walk(outputDirectory);
  const relativeFiles = files.map((file) => path.relative(outputDirectory, file));

  if (!/<jh-root\b/i.test(html)) {
    fail('index.html does not contain the Angular root element <jh-root>.');
  }

  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)]
    .map((match) => match[1]);
  const stylesheets = [...html.matchAll(/<link\b[^>]*\brel=["']stylesheet["'][^>]*\bhref=["']([^"']+)["']/gi)]
    .map((match) => match[1]);

  if (scripts.length === 0) {
    fail('No JavaScript entry point was found in index.html.');
  }

  if (stylesheets.length === 0) {
    fail('No stylesheet entry point was found in index.html.');
  }

  for (const assetReference of [...scripts, ...stylesheets]) {
    if (/^(?:https?:)?\/\//i.test(assetReference) || assetReference.startsWith('data:')) {
      continue;
    }

    const parsed = new URL(assetReference, 'https://joinhook.invalid/');
    const decodedPath = decodeURIComponent(parsed.pathname).replace(/^\/+/, '');
    const assetPath = path.resolve(outputDirectory, decodedPath);

    if (!assetPath.startsWith(outputDirectory + path.sep) && assetPath !== indexPath) {
      fail(`Asset reference escapes the output directory: ${assetReference}`);
      continue;
    }

    try {
      await stat(assetPath);
    } catch {
      fail(`Referenced asset is missing: ${assetReference}`);
    }
  }

  const secretPatterns = [
    ['private key', /-----BEGIN (?:RSA |EC |OPENSSH |)PRIVATE KEY-----/],
    ['GitHub token', /\\bgh[pousr]_[A-Za-z0-9_]{30,}\\b/],
    ['GitHub fine-grained token', /\\bgithub_pat_[A-Za-z0-9_]{30,}\\b/],
    ['AWS access key ID', /\\bAKIA[0-9A-Z]{16}\\b/],
    ['PGP private key', /-----BEGIN PGP PRIVATE KEY BLOCK-----/],
  ];
  const textExtensions = new Set(['.html', '.js', '.css', '.json', '.txt', '.xml', '.svg', '.webmanifest']);
  for (const file of files) {
    if (!textExtensions.has(path.extname(file).toLowerCase())) continue;
    const content = await readFile(file, 'utf8');
    for (const [label, pattern] of secretPatterns) {
      if (pattern.test(content)) {
        fail(`Possible ${label} found in public output file: ${path.relative(outputDirectory, file)}`);
      }
    }
  }

  const forbidden = relativeFiles.filter((relativePath) => {
    const normalized = relativePath.replaceAll('\\', '/');
    const lower = normalized.toLowerCase();
    return (
      lower.endsWith('.map') ||
      /(^|\/)\.env(?:\.|$)/.test(lower) ||
      /(^|\/)(?:node_modules|\.git)(?:\/|$)/.test(lower) ||
      /\.(?:pem|key|p12|pfx)$/.test(lower)
    );
  });

  if (forbidden.length > 0) {
    fail(`Forbidden files found in the public build: ${forbidden.join(', ')}`);
  }

  if (process.exitCode) {
    process.exit(process.exitCode);
  }

  console.log('STATIC OUTPUT CHECK PASSED');
  console.log(`Output: ${outputDirectory}`);
  console.log(`Files: ${files.length}`);
  console.log(`JavaScript entry points: ${scripts.length}`);
  console.log(`Stylesheets: ${stylesheets.length}`);
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
}
