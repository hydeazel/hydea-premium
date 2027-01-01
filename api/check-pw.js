import crypto from 'node:crypto';

const SECRET = process.env.HYDEA_SECRET;
const ADMIN_PASSWORD = process.env.HYDEA_PASSWORD;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false });
  }

  const { pw } = req.body || {};
  if (typeof pw !== 'string' || !pw) {
    return res.status(400).json({ ok: false });
  }

  // Bandingkan password
  if (pw !== ADMIN_PASSWORD) {
    return res.status(401).json({ ok: false });
  }

  // Generate key sementara (30 menit)
  const expiresAt = Date.now() + 1000 * 60 * 30;
  const payload = `HYDEA-${expiresAt}`;
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');

  return res.status(200).json({ ok: true, key: `${payload}-${sig}` });
}
