import http from 'node:http';
import crypto from 'node:crypto';

const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
const redirectUri = process.env.SPOTIFY_REDIRECT_URI?.trim() || 'http://127.0.0.1:8888/callback';

if (!clientId || !clientSecret) {
  console.error('Please set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET environment variables first.');
  console.error('Example (PowerShell):');
  console.error('  $env:SPOTIFY_CLIENT_ID="your_id"; $env:SPOTIFY_CLIENT_SECRET="your_secret"; npm run auth:spotify');
  process.exit(1);
}

const state = crypto.randomBytes(12).toString('hex');
const scope = 'user-top-read playlist-read-private playlist-read-collaborative';
const authUrl = new URL('https://accounts.spotify.com/authorize');
authUrl.searchParams.set('response_type', 'code');
authUrl.searchParams.set('client_id', clientId);
authUrl.searchParams.set('scope', scope);
authUrl.searchParams.set('redirect_uri', redirectUri);
authUrl.searchParams.set('state', state);

const parsedRedirect = new URL(redirectUri);
const port = Number(parsedRedirect.port) || 8888;
const host = parsedRedirect.hostname || '127.0.0.1';

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url ?? '/', `http://${host}:${port}`);
  if (reqUrl.pathname !== parsedRedirect.pathname) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const error = reqUrl.searchParams.get('error');
  const code = reqUrl.searchParams.get('code');
  const returnedState = reqUrl.searchParams.get('state');

  if (error || !code || returnedState !== state) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Authorization failed: ${error || 'invalid state or missing code'}`);
    server.close();
    process.exit(1);
  }

  try {
    const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
    const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri
      }).toString()
    });

    const data = await tokenRes.json();
    if (!tokenRes.ok || !data.refresh_token) {
      throw new Error(JSON.stringify(data));
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<h2>Spotify authorization succeeded!</h2><p>You can close this tab and copy SPOTIFY_REFRESH_TOKEN from your terminal.</p>');

    console.log('\n=== Copy this into GitHub Actions Secrets ===');
    console.log('Secret Name : SPOTIFY_REFRESH_TOKEN');
    console.log(`Secret Value: ${data.refresh_token}`);
    console.log('=============================================\n');
    server.close();
    process.exit(0);
  } catch (err) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Token exchange failed: ${err}`);
    console.error('Token exchange failed:', err);
    server.close();
    process.exit(1);
  }
});

server.listen(port, host, () => {
  console.log('\nOpen the following URL in your browser to authorize Spotify top-tracks access:\n');
  console.log(authUrl.toString());
  console.log(`\nWaiting for callback on ${redirectUri} ...`);
});
