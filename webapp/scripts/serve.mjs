#!/usr/bin/env node
// serve.mjs — static file server for testing the web app locally.
//
//   node webapp/scripts/serve.mjs [port]      (default 8080)
//
// Run `node webapp/scripts/build-index.mjs` first: the app needs data/ and
// content/, which are generated and gitignored.
//
// A real server is needed rather than opening index.html from disk, because the
// service worker (and so offline support) only registers over http/https.

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.argv[2] ?? 8080);

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json',
};

createServer(async (req, res) => {
  try {
    let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';

    const file = join(ROOT, normalize(pathname));
    if (!file.startsWith(ROOT)) {           // refuse ../ escapes
      res.writeHead(403).end('forbidden');
      return;
    }

    await stat(file);
    res.writeHead(200, {
      'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
      // The service worker and index are meant to be re-fetched while testing.
      'Cache-Control': 'no-cache',
    });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end('not found');
  }
}).listen(PORT, () => {
  console.log(`webapp -> http://localhost:${PORT}  (serving ${ROOT})`);
});
