import crypto from 'node:crypto';

const SECRET = process.env.HYDEA_SECRET;

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ ok: false });
  }

  const expiresAt = Date.now() + 1000 * 60 * 30;
  const payload = `HYDEA-${expiresAt}`;
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');

  return res.status(200).json({ ok: true, key: `${payload}-${sig}` });
}
