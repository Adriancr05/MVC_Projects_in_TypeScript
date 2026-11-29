/**
 * University of La Laguna
 * Higher School of Engineering and Technology
 * Degree in Computer Engineering
 * Interactive Application Programming
 *
 * @author Adrián Castro Rodríguez
 * @since Apr 7 2026
 * @desc Serves ./_site locally under the same base path used on GitHub Pages.
 *
 * Usage: node scripts/serve-site.mjs   → http://localhost:8080/MVC_Projects_in_TypeScript/
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const BASE = '/MVC_Projects_in_TypeScript/';
const PORT = Number(process.env.PORT ?? 8080);
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '_site');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
};

if (!fs.existsSync(site)) {
  console.error('No _site folder found. Run "npm run build" first.');
  process.exit(1);
}

http.createServer((request, response) => {
  const url = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  if (!url.startsWith(BASE)) {
    response.writeHead(302, { Location: BASE }).end();
    return;
  }
  let file = path.join(site, url.slice(BASE.length));
  if (!file.startsWith(site)) {
    response.writeHead(403).end();
    return;
  }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.endsWith('/')) {
      response.writeHead(301, { Location: `${url}/` }).end();
      return;
    }
    file = path.join(file, 'index.html');
  }
  if (!fs.existsSync(file)) {
    response.writeHead(404, { 'Content-Type': 'text/plain' }).end('404 Not Found');
    return;
  }
  response.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
}).listen(PORT, () => console.log(`Serving _site at http://localhost:${PORT}${BASE}`));
