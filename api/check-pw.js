import crypto from 'crypto';

const SECRET = 'HYDEA-RAHASIA-2026';
const ADMIN_PASSWORD = 'bbs';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const val = (body.password || '').trim();

    if (!val) {
      return res.status(400).json({ ok: false, error: 'Masukkan password terlebih dahulu' });
    }

    if (val === ADMIN_PASSWORD) {
      return res.status(200).json({ ok: true });
    }

    const parts = val.split('-');
    if (parts.length !== 3 || parts[0] !== 'HYDEA') {
      return res.status(401).json({ ok: false, error: 'Key salah atau format tidak valid' });
    }

    const expiresAt = Number(parts[1]);
    const sig = parts[2];

    const expectedSig = crypto
      .createHmac('sha256', SECRET)
      .update(String(expiresAt))
      .digest('hex')
      .slice(0, 8)
      .toUpperCase();

    if (sig !== expectedSig) {
      return res.status(401).json({ ok: false, error: 'Key tidak valid' });
    }

    if (Date.now() > expiresAt) {
      return res.status(401).json({ ok: false, error: 'Key sudah kedaluwarsa (lewat 5 menit)' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}
