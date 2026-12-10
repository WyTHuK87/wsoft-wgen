export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization,CF-Client-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(200).json({ status: 'ok', endpoint: 'POST /reg' });
  }

  try {
    const response = await fetch('https://api.cloudflareclient.com/v0a2223/reg', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=UTF-8',
        'CF-Client-Version': 'a-6.11-2223',
        'User-Agent': 'okhttp/3.12.1'
      },
      body: typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
    });

    const data = await response.text();
    res.status(response.status).setHeader('Content-Type', 'application/json').send(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
