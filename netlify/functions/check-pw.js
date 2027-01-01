import crypto from 'node:crypto';

const SECRET = process.env.HYDEA_SECRET;
const ADMIN_PASSWORD = process.env.HYDEA_PASSWORD;

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ ok: false }) };
  }

  let body = {};
  try { body = JSON.parse(event.body || '{}'); } catch {}

  const { pw } = body;
  if (typeof pw !== 'string' || !pw) {
    return { statusCode: 400, body: JSON.stringify({ ok: false }) };
  }

  if (pw !== ADMIN_PASSWORD) {
    return { statusCode: 401, body: JSON.stringify({ ok: false }) };
  }

  const expiresAt = Date.now() + 1000 * 60 * 30;
  const payload = `HYDEA-${expiresAt}`;
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('hex');

  return {
    statusCode: 200,
    body: JSON.stringify({ ok: true, key: `${payload}-${sig}` })
  };
};
