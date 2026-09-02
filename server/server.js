import path from 'node:path';
import fs from 'node:fs';
import http from 'node:http';
import { Resend } from 'resend';
import { createContactHandler } from './contact.js';

function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    return;
  }

  for (const line of fs.readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const separator = trimmed.indexOf('=');
    if (separator === -1) {
      continue;
    }

    const name = trimmed.slice(0, separator).trim();
    const value = trimmed.slice(separator + 1).trim();
    if (!(name in process.env)) {
      process.env[name] = value;
    }
  }
}

loadEnvFile();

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

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host ?? 'localhost'}`);

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Bad request.');
    return;
  }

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
  if (target !== DIST_DIR && !target.startsWith(DIST_DIR + path.sep)) {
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

function serveFile(filePath, response) {
  const extension = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[extension] ?? 'application/octet-stream';
  response.writeHead(200, {
    'Content-Type': contentType,
    'Cache-Control': extension === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
  });
  const stream = fs.createReadStream(filePath);
  stream.on('error', () => {
    if (!response.headersSent) {
      response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    response.end('Server error.');
  });
  stream.pipe(response);
}

server.listen(PORT, () => {
  console.log(`Portfolio server listening on port ${PORT}`);
});

function shutdown() {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);