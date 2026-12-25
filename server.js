import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

/* ---------- 10-minute temporary slot lock store ---------- */
const LOCK_TTL_MS = 10 * 60 * 1000;
const slotLocks = new Map();
const hhmmToMin = s => {
  const m = /^(\d{2}):(\d{2})$/.exec(String(s || ''));
  return m ? Number(m[1]) * 60 + Number(m[2]) : NaN;
};
const pruneLocks = (now = Date.now()) => {
  for (const [id, l] of slotLocks) {
    if (!l || l.expiresAt <= now) slotLocks.delete(id);
  }
};
const lockOverlaps = (a, b) => {
  if (a.date !== b.date || a.staffId !== b.staffId) return false;
  const buf = Math.max(Number(a.buffer) || 0, Number(b.buffer) || 0);
  const as = hhmmToMin(a.start), ae = hhmmToMin(a.end);
  const bs = hhmmToMin(b.start), be = hhmmToMin(b.end);
  return as < be + buf && bs - buf < ae;
};
const listLocks = (now = Date.now()) => {
  pruneLocks(now);
  return [...slotLocks.values()];
};

app.get('/api/locks', (_req, res) => {
  const now = Date.now();
  res.setHeader('Cache-Control', 'no-store');
  res.json({ ok: true, now, ttlMs: LOCK_TTL_MS, locks: listLocks(now) });
});

app.post('/api/locks', (req, res) => {
  const now = Date.now();
  const { holderId, date, staffId, start, end, buffer = 15, serviceId = '', serviceName = '', label = '', lockId = '', replacePrev = true } = req.body || {};
  const sMin = hhmmToMin(start), eMin = hhmmToMin(end);
  if (!holderId || !/^\d{4}-\d{2}-\d{2}$/.test(String(date || '')) || !staffId || Number.isNaN(sMin) || Number.isNaN(eMin) || eMin <= sMin) {
    return res.status(400).json({ ok: false, error: 'Data kunci slot tidak sah.' });
  }
  pruneLocks(now);
  const candidate = {
    date: String(date),
    staffId: String(staffId),
    start: String(start),
    end: String(end),
    buffer: Math.max(0, Math.min(120, Number(buffer) || 0)),
  };
  for (const existing of slotLocks.values()) {
    if (existing.holderId === holderId || (lockId && existing.id === lockId)) continue;
    if (lockOverlaps(candidate, existing)) {
      return res.status(409).json({
        ok: false,
        error: 'Slot ini sedang dikunci sementara oleh pelanggan lain.',
        conflict: existing,
        now,
        locks: listLocks(now),
      });
    }
  }
  if (replacePrev) {
    for (const [id, l] of slotLocks) {
      if (l.holderId === holderId && id !== lockId) slotLocks.delete(id);
    }
  }
  const id = (lockId && slotLocks.has(lockId) && slotLocks.get(lockId).holderId === holderId)
    ? lockId
    : `LK${now.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const lock = {
    id,
    holderId: String(holderId),
    ...candidate,
    serviceId: String(serviceId || ''),
    serviceName: String(serviceName || ''),
    label: String(label || ''),
    createdAt: now,
    expiresAt: now + LOCK_TTL_MS,
  };
  slotLocks.set(id, lock);
  res.setHeader('Cache-Control', 'no-store');
  res.json({ ok: true, now, ttlMs: LOCK_TTL_MS, lock, locks: listLocks(now) });
});

app.post('/api/locks/release', (req, res) => {
  const now = Date.now();
  const { id, holderId } = req.body || {};
  if (id && slotLocks.has(id)) {
    const existing = slotLocks.get(id);
    if (!holderId || existing.holderId === holderId) slotLocks.delete(id);
  } else if (holderId) {
    for (const [k, l] of slotLocks) {
      if (l.holderId === holderId) slotLocks.delete(k);
    }
  }
  res.setHeader('Cache-Control', 'no-store');
  res.json({ ok: true, now, locks: listLocks(now) });
});

app.delete('/api/locks/:id', (req, res) => {
  const now = Date.now();
  const { id } = req.params;
  const holderId = req.query.holderId ? String(req.query.holderId) : '';
  if (slotLocks.has(id)) {
    const existing = slotLocks.get(id);
    if (!holderId || existing.holderId === holderId) slotLocks.delete(id);
  }
  res.setHeader('Cache-Control', 'no-store');
  res.json({ ok: true, now, locks: listLocks(now) });
});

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
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets'), { dotfiles: 'ignore' }));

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
