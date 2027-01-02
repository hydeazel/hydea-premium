export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const secret = process.env.HYDEA_SECRET;
  if (!secret) {
    return res.status(500).json({ error: 'HYDEA_SECRET not set' });
  }

  // key sederhana: base64url dari secret + timestamp
  // cukup untuk token situs ini, bukan untuk signing berat
  const payload = `${secret}|${Date.now()}`;
  const key = Buffer.from(payload).toString('base64url');

  return res.status(200).json({ key, exp: Date.now() + 1000 * 60 * 60 * 24 });
}