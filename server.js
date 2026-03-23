// ============================================
//  CARLOS LAVIGNE — PORTFOLIO
//  server.js  —  Node.js HTTP server
//  Run: node server.js
//  Then open: http://localhost:3000
// ============================================

const http = require('http');
const fs   = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css' : 'text/css; charset=utf-8',
  '.js'  : 'application/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png' : 'image/png',
  '.jpg' : 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg' : 'image/svg+xml',
  '.ico' : 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

const server = http.createServer((req, res) => {
  // Sanitize URL and prevent path traversal
  let urlPath = req.url.split('?')[0];
  if (urlPath === '/') urlPath = '/index.html';

  const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = path.join(__dirname, safePath);

  // Ensure we stay inside the project directory
  if (!filePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        // 404 — serve a minimal fallback
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end(`
          <html><body style="font-family:sans-serif;padding:2rem">
            <h2>404 — Not found</h2>
            <p>The file <code>${safePath}</code> does not exist.</p>
            <a href="/">← Go home</a>
          </body></html>
        `);
      } else {
        res.writeHead(500);
        res.end('Internal Server Error');
      }
      return;
    }

    const ext  = path.extname(filePath).toLowerCase();
    const mime = MIME[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': mime,
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log('');
  console.log('  ╔══════════════════════════════════════╗');
  console.log(`  ║  🚀  Servidor rodando na porta ${PORT}    ║`);
  console.log(`  ║  http://localhost:${PORT}               ║`);
  console.log('  ╚══════════════════════════════════════╝');
  console.log('');
  console.log('  Pressione Ctrl+C para parar.\n');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`\n  ❌  Porta ${PORT} já está em uso. Tente PORT=3001 node server.js\n`);
  } else {
    console.error('\n  ❌  Erro no servidor:', err.message, '\n');
  }
  process.exit(1);
});
