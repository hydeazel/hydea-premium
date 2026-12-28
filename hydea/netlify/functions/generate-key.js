export async function handler() {
  const res = await fetch('https://heartfelt-canyon-22b9.codehooks.io/generate-key', {
    method: 'GET',
    headers: {
      'x-apikey': process.env.CODEHOOKS_API_KEY
    }
  });

  const html = await res.text();
  return {
    statusCode: res.status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
    body: html
  };
}
