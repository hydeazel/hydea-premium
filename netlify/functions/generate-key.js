export async function handler() {
  const apiKey = process.env.CODEHOOKS_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'text/plain' },
      body: 'DEBUG: process.env.CODEHOOKS_API_KEY KOSONG / TIDAK TERBACA'
    };
  }

  const res = await fetch('https://heartfelt-canyon-22b9.codehooks.io/generate-key', {
    method: 'GET',
    headers: {
      'x-apikey': apiKey.trim()
    }
  });

  const text = await res.text();
  return {
    statusCode: res.status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
    body: text
  };
}
