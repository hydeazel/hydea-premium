import crypto from 'crypto';

const SECRET = 'HYDEA-RAHASIA-2026';
const KEY_TTL_MS = 5 * 60 * 1000; // 5 menit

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
  res.status(200).send(`<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>DARK HOUR // HYDEA KEY</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background:
        radial-gradient(circle at 80% 20%, rgba(0, 187, 255, 0.25) 0%, transparent 45%),
        linear-gradient(135deg, #000b29 0%, #011f6b 55%, #000718 100%);
      color: #ffffff;
      font-family: 'Segoe UI', Impact, sans-serif;
      overflow: hidden;
      padding: 20px;
      position: relative;
    }

    /* Garis diagonal khas UI Persona 3 */
    body::before {
      content: '';
      position: fixed;
      inset: -20%;
      background: repeating-linear-gradient(
        -25deg,
        transparent,
        transparent 38px,
        rgba(0, 229, 255, 0.05) 38px,
        rgba(0, 229, 255, 0.05) 40px
      );
      pointer-events: none;
    }

    .p3-wrapper {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 420px;
      transform: skewX(-6deg);
    }

    .badge {
      display: inline-block;
      background: #00e5ff;
      color: #00103a;
      font-weight: 900;
      font-size: 12px;
      letter-spacing: 3px;
      padding: 6px 14px;
      margin-bottom: -10px;
      margin-left: 14px;
      position: relative;
      z-index: 2;
      box-shadow: 4px 4px 0 #003cff;
      text-transform: uppercase;
    }

    .panel {
      background: rgba(1, 18, 66, 0.92);
      border: 3px solid #00e5ff;
      box-shadow: 10px 10px 0 rgba(0, 60, 255, 0.65);
      padding: 34px 26px 26px;
      text-align: center;
      position: relative;
    }

    .panel::after {
      content: '5 MIN';
      position: absolute;
      top: 10px;
      right: 12px;
      font-size: 11px;
      font-weight: 900;
      color: #edff45;
      letter-spacing: 2px;
      opacity: 0.9;
    }

    h1 {
      font-size: 32px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 4px;
      color: #ffffff;
      text-shadow: 3px 3px 0 #003cff;
      margin-bottom: 6px;
    }

    .sub {
      font-size: 12px;
      letter-spacing: 1px;
      color: #8ee8ff;
      margin-bottom: 22px;
      text-transform: uppercase;
    }

    .key-box {
      background: #00091f;
      border-left: 6px solid #edff45;
      border-top: 2px solid #00e5ff;
      border-right: 2px solid #00e5ff;
      border-bottom: 2px solid #00e5ff;
      padding: 16px 12px;
      margin-bottom: 22px;
      font-family: 'Courier New', monospace;
      font-size: 16px;
      font-weight: 900;
      color: #edff45;
      letter-spacing: 1.5px;
      user-select: all;
      word-break: break-all;
    }

    button {
      width: 100%;
      padding: 13px;
      background: #00e5ff;
      color: #000b29;
      border: none;
      font-size: 15px;
      font-weight: 900;
      font-style: italic;
      letter-spacing: 2px;
      text-transform: uppercase;
      cursor: pointer;
      box-shadow: 5px 5px 0 #003cff;
      transition: transform 0.1s, box-shadow 0.1s, background 0.15s;
    }

    button:active {
      transform: translate(3px, 3px);
      box-shadow: 2px 2px 0 #003cff;
    }

    button.copied {
      background: #edff45;
      color: #000b29;
    }

    .hint {
      margin-top: 14px;
      font-size: 11px;
      color: rgba(255, 255, 255, 0.7);
      letter-spacing: 1px;
    }
  </style>
</head>
<body>
  <div class="p3-wrapper">
    <div class="badge">DARK HOUR // ACCESS</div>
    <div class="panel">
      <h1>HYDEA KEY</h1>
      <p class="sub">Gunakan sebelum waktu habis</p>
      <div class="key-box" id="k">${key}</div>
      <button id="copyBtn" onclick="copyKey()">COPY KEY</button>
      <p class="hint">Berlaku selama 5 menit setelah dibuat.</p>
    </div>
  </div>

  <script>
    function copyKey() {
      const btn = document.getElementById('copyBtn');
      navigator.clipboard.writeText('${key}').then(() => {
        btn.textContent = 'KEY COPIED!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = 'COPY KEY';
          btn.classList.remove('copied');
        }, 2000);
      });
    }
  </script>
</body>
</html>`);
}
