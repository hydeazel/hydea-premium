import crypto from 'node:crypto';

const SECRET = (process.env.HYDEA_SECRET || '').trim();
const ADMIN_PASSWORD = (process.env.HYDEA_PASSWORD || '').trim();

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false });
  }

  // Cek env benar-benar ter-load
  if (!ADMIN_PASSWORD || !SECRET) {
    console.error('[check-pw] ENV MISSING: HYDEA_PASSWORD atau HYDEA_SECRET belum di-set');
    return res.status(500).json({ ok: false, error: 'Server not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});

    // Baca field 'password' (sesuai frontend) — fallback ke 'pw' kalau ada yang lain
    const val = (body.password || body.pw || '').trim();

    if (!val) {
      return res.status(400).json({ ok: false, error: 'Masukkan password terlebih dahulu' });
    }

    // Bandingkan dengan ENV, bukan hardcoded
    if (val !== ADMIN_PASSWORD) {
      return res.status(401).json({ ok: false });
    }

    // Generate key sementara (5 menit, sama seperti sebelumnya)
    const expiresAt = Date.now() + 5 * 60 * 1000;
    const sig = crypto
      .createHmac('sha256', SECRET)
      .update(String(expiresAt))
      .digest('hex')
      .slice(0, 8)
      .toUpperCase();

    const key = `HYDEA-${expiresAt}-${sig}`;
    return res.status(200).json({ ok: true, key });
  } catch (err) {
    console.error('[check-pw] error:', err);
    return res.status(500).json({ ok: false, error: 'Server error' });
  }
}
