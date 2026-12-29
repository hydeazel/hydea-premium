import crypto from 'crypto';

// Bebas ganti kata rahasia ini (asal sama persis dengan yang di check-pw.js)
const SECRET = 'HYDEA-RAHASIA-2026';
const KEY_TTL_MS = 5 * 60 * 1000; // 5 menit

export async function handler() {
  const expiresAt = Date.now() + KEY_TTL_MS;
  const sig = crypto
    .createHmac('sha256', SECRET)
    .update(String(expiresAt))
    .digest('hex')
    .slice(0, 8)
    .toUpperCase();

  const key = `HYDEA-${expiresAt}-${sig}`;

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
    body: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HYDEA Key</title>
  <style>
    body {
      margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: #020b24; color: #f2f8ff; font-family: monospace; padding: 20px; text-align: center;
    }
    .box {
      border: 2px solid #00e5ff; background: #051845; padding: 28px 22px; max-width: 360px; width: 100%;
    }
    .key {
      font-size: 16px; font-weight: bold; color: #edff45; letter-spacing: 1px;
      margin: 18px 0; padding: 12px; background: #010818; border: 1px dashed #00e5ff;
      user-select: all; word-break: break-all;
    }
    button {
      background: #00e5ff; color: #020b24; border: none; padding: 10px 20px;
      font-weight: bold; cursor: pointer; text-transform: uppercase;
    }
    p { font-size: 12px; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="box">
    <h2>HYDEA KEY</h2>
    <p>Key ini hanya berlaku selama 5 menit.</p>
    <div class="key" id="k">${key}</div>
    <button onclick="navigator.clipboard.writeText('${key}'); this.innerText='COPIED!';">Copy Key</button>
  </div>
</body>
</html>`
  };
}
