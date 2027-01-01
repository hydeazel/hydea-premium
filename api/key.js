import crypto from 'node:crypto';

const SECRET = (process.env.HYDEA_SECRET || '').trim();
const KEY_TTL_MS = 5 * 60 * 1000;

export default function handler(req, res) {
  const expiresAt = Date.now() + KEY_TTL_MS;
  const sig = crypto
    .createHmac('sha256', SECRET)
    .update(String(expiresAt))
    .digest('hex')
    .slice(0, 8)
    .toUpperCase();

  const key = `HYDEA-${expiresAt}-${sig}`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`
<!DOCTYPE html>
<html><head><title>DARK HOUR // HYDEA KEY</title></head>
<body>
<h1>HYDEA KEY</h1>
<p>${key}</p>
<p>Berlaku 5 menit.</p>
</body></html>
  `);
}
