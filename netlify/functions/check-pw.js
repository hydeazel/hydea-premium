import crypto from 'crypto';

// HARUS SAMA dengan SECRET di generate-key.js
const SECRET = 'HYDEA-RAHASIA-2026';
const ADMIN_PASSWORD = 'bbs';

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { password } = JSON.parse(event.body || '{}');
    const val = (password || '').trim();

    if (!val) {
      return {
        statusCode: 400,
        body: JSON.stringify({ ok: false, error: 'Masukkan password terlebih dahulu' })
      };
    }

    // 1. Cek password admin permanen
    if (val === ADMIN_PASSWORD) {
      return {
        statusCode: 200,
        body: JSON.stringify({ ok: true })
      };
    }

    // 2. Cek format key 5 menit: HYDEA-<timestamp>-<sig>
    const parts = val.split('-');
    if (parts.length !== 3 || parts[0] !== 'HYDEA') {
      return {
        statusCode: 401,
        body: JSON.stringify({ ok: false, error: 'Key salah atau format tidak valid' })
      };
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
      return {
        statusCode: 401,
        body: JSON.stringify({ ok: false, error: 'Key tidak valid' })
      };
    }

    if (Date.now() > expiresAt) {
      return {
        statusCode: 401,
        body: JSON.stringify({ ok: false, error: 'Key sudah kedaluwarsa (lewat 5 menit)' })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ ok: true })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false, error: 'Server error' })
    };
  }
}
