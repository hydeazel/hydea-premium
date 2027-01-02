export const config = { api: { bodyParser: true } };

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const expected = process.env.HYDEA_PASSWORD;
  const secret = process.env.HYDEA_SECRET;

  if (!expected || !secret) {
    return res.status(500).json({ ok: false, error: 'Env vars not set' });
  }

  const pw = (req.body && req.body.pw) || '';
  if (pw !== expected) {
    return res.status(200).json({ ok: false });
  }

  const payload = `${secret}|${Date.now()}`;
  const key = Buffer.from(payload).toString('base64url');

  return res.status(200).json({ ok: true, key });
}