import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { Resend } from 'resend';
import { createContactHandler } from './contact.js';

const PORT = Number(process.env.PORT ?? 3000);
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const resend = new Resend(process.env.RESEND_API_KEY);

const contactHandler = createContactHandler({
  recipient: process.env.CONTACT_RECIPIENT,
  fromEmail: process.env.CONTACT_FROM_EMAIL,
  sendEmail: (payload) => resend.emails.send(payload),
});

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

function readBody(request) {
  return new Promise((resolve, reject) => {
    let raw = '';
    request.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error('Payload too large.'));
        request.destroy();
        return;
      }
    });
    request.on('end', () => resolve(raw));
    request.on('error', reject);
  });
}

function serveFile(filePath, response) {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] ?? 'application/octet-stream';
  response.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
  });
  fs.createReadStream(filePath).pipe(response);
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host ?? 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname === '/api/contact') {
    if (request.method !== 'POST') {
      response.writeHead(405, { Allow: 'POST', 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ error: 'Método não permitido.' }));
      return;
    }

    try {
      const raw = await readBody(request);
      request.body = raw ? JSON.parse(raw) : {};
    } catch {
      response.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
      response.end(JSON.stringify({ error: 'Envie os dados em formato JSON.' }));
      return;
    }

    await contactHandler(request, {
      setHeader(name, value) {
        response.setHeader(name, value);
      },
      status(code) {
        response.statusCode = code;
        return this;
      },
      json(payload) {
        response.writeHead(response.statusCode, {
          'Content-Type': 'application/json; charset=utf-8',
        });
        response.end(JSON.stringify(payload));
        return this;
      },
    });
    return;
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    response.end();
    return;
  }

  let target = path.normalize(path.join(DIST_DIR, pathname));
  if (!target.startsWith(DIST_DIR)) {
    response.writeHead(403);
    response.end();
    return;
  }

  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    target = path.join(DIST_DIR, 'index.html');
  }

  if (!fs.existsSync(target)) {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found.');
    return;
  }

  serveFile(target, response);
});

server.listen(PORT, () => {
  console.log(`Portfolio server listening on http://0.0.0.0:${PORT}`);
});