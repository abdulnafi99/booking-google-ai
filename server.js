import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');

app.get('/sw.js', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  res.sendFile(path.join(__dirname, 'sw.js'));
});

app.get('/manifest.webmanifest', (_req, res) => {
  res.setHeader('Content-Type', 'application/manifest+json');
  res.sendFile(path.join(__dirname, 'manifest.webmanifest'));
});

app.get('/services.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'services.js'));
});

app.get('/vendor/qrcode.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'qrcode-generator', 'dist', 'qrcode.js'));
});

app.get('/vendor/jsqr.js', (_req, res) => {
  res.sendFile(path.join(__dirname, 'node_modules', 'jsqr', 'dist', 'jsQR.js'));
});

app.use('/icons', express.static(path.join(__dirname, 'icons'), { dotfiles: 'ignore' }));

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use((req, res, next) => {
  if (req.path === '/admin/') {
    return res.redirect(301, '/admin');
  }
  next();
});

app.get(['/admin', '/admin.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

app.use((_req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Studio Demo running at http://${HOST}:${PORT}`);
});
