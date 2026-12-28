export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const res = await fetch('https://heartfelt-canyon-22b9.codehooks.io/check-pw', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-apikey': process.env.CODEHOOKS_API_KEY
    },
    body: event.body
  });

  const data = await res.text();
  return {
    statusCode: res.status,
    headers: { 'Content-Type': 'application/json' },
    body: data
  };
}
