import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PLAYLIST_ID = process.env.SPOTIFY_PLAYLIST_ID || '34u7oFUYhJQX4kX4YziEz6';
const ALLOW_FALLBACK = process.argv.includes('--allow-fallback');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = path.resolve(__dirname, '../src/data/spotifyTracks.ts');

function formatDuration(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) {
    return '00:00';
  }
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function escapeSingleQuotes(value) {
  return String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, ' ')
    .trim();
}

function normalizeKey(title, artist) {
  return `${String(title ?? '').toLowerCase().trim()}::${String(artist ?? '').toLowerCase().trim()}`;
}

async function getAccessToken({ clientId, clientSecret, refreshToken }) {
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const body = refreshToken
    ? new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken }).toString()
    : 'grant_type=client_credentials';

  const tokenRes = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body
  });

  if (!tokenRes.ok) {
    const errText = await tokenRes.text().catch(() => '');
    throw new Error(`Spotify token request failed (${tokenRes.status}): ${errText.slice(0, 160)}`);
  }

  const data = await tokenRes.json();
  return data.access_token;
}

async function fetchTopTrackScores(token) {
  const ranges = [
    { name: 'long_term', base: 300, step: 4 },
    { name: 'medium_term', base: 150, step: 2 },
    { name: 'short_term', base: 60, step: 1 }
  ];

  const byId = new Map();
  const byKey = new Map();

  for (const range of ranges) {
    const res = await fetch(
      `https://api.spotify.com/v1/me/top/tracks?time_range=${range.name}&limit=50`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (!res.ok) {
      console.warn(`[sync:spotify] Warning: failed to fetch top tracks (${range.name}, HTTP ${res.status})`);
      continue;
    }
    const data = await res.json();
    (data.items ?? []).forEach((track, index) => {
      if (!track?.name) return;
      const score = Math.max(1, range.base - index * range.step);
      if (track.id) {
        byId.set(track.id, (byId.get(track.id) ?? 0) + score);
      }
      const artist = (track.artists ?? []).map((a) => a.name).filter(Boolean).join(', ');
      const key = normalizeKey(track.name, artist);
      byKey.set(key, (byKey.get(key) ?? 0) + score);
    });
  }

  return { byId, byKey };
}

async function fetchViaWebApi({ clientId, clientSecret, refreshToken }) {
  const token = await getAccessToken({ clientId, clientSecret, refreshToken });
  const tracks = [];
  let nextUrl = `https://api.spotify.com/v1/playlists/${PLAYLIST_ID}/tracks?limit=100&fields=items(track(id,name,duration_ms,artists(name))),next`;

  while (nextUrl) {
    const pageRes = await fetch(nextUrl, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!pageRes.ok) {
      throw new Error(`Spotify Web API request failed (${pageRes.status})`);
    }
    const pageData = await pageRes.json();
    for (const item of pageData.items ?? []) {
      const track = item?.track;
      if (!track?.name) continue;
      const artist = (track.artists ?? []).map((a) => a.name).filter(Boolean).join(', ');
      tracks.push({
        id: track.id ?? '',
        title: track.name,
        artist,
        duration: formatDuration(track.duration_ms),
        originalIndex: tracks.length
      });
    }
    nextUrl = pageData.next ?? null;
  }

  let sortedByTop = false;
  let matchedTopCount = 0;

  if (refreshToken) {
    const { byId, byKey } = await fetchTopTrackScores(token);
    if (byId.size > 0 || byKey.size > 0) {
      tracks.forEach((track) => {
        const idScore = track.id ? byId.get(track.id) ?? 0 : 0;
        const keyScore = byKey.get(normalizeKey(track.title, track.artist)) ?? 0;
        track.affinityScore = Math.max(idScore, keyScore);
        if (track.affinityScore > 0) matchedTopCount += 1;
      });
      tracks.sort((a, b) => {
        if (b.affinityScore !== a.affinityScore) return b.affinityScore - a.affinityScore;
        return a.originalIndex - b.originalIndex;
      });
      sortedByTop = true;
    }
  }

  return {
    source: sortedByTop
      ? `Spotify Web API (sorted by top-listened, ${matchedTopCount} matched)`
      : 'Spotify Web API',
    tracks
  };
}

async function fetchViaEmbedPage() {
  const embedUrl = `https://open.spotify.com/embed/playlist/${PLAYLIST_ID}`;
  const res = await fetch(embedUrl, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
      'Accept-Language': 'en-US,en;q=0.9,zh-CN;q=0.8'
    }
  });

  if (!res.ok) {
    throw new Error(`Spotify embed fetch failed (${res.status})`);
  }

  const html = await res.text();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) {
    throw new Error('Could not locate __NEXT_DATA__ payload in Spotify embed page');
  }

  const payload = JSON.parse(match[1]);
  const entity = payload?.props?.pageProps?.state?.data?.entity;
  const trackList = entity?.trackList;

  if (!Array.isArray(trackList) || trackList.length === 0) {
    throw new Error('No tracks found in Spotify embed payload');
  }

  const tracks = trackList.map((item) => ({
    title: item.title ?? '',
    artist: item.subtitle ?? '',
    duration: formatDuration(item.duration)
  }));

  return { source: 'Spotify Embed', tracks };
}

function renderTsModule(tracks) {
  const lines = tracks.map(
    (track) =>
      `  { title: '${escapeSingleQuotes(track.title)}', artist: '${escapeSingleQuotes(track.artist)}', duration: '${escapeSingleQuotes(track.duration)}' },`
  );
  return `export const spotifyPlaylistTracks = [\n${lines.join('\n')}\n] as const;\n`;
}

async function main() {
  const clientId = process.env.SPOTIFY_CLIENT_ID?.trim();
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET?.trim();
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN?.trim();

  try {
    const result =
      clientId && clientSecret
        ? await fetchViaWebApi({ clientId, clientSecret, refreshToken })
        : await fetchViaEmbedPage();

    if (!result.tracks.length) {
      throw new Error('Fetched track list is empty');
    }

    await writeFile(OUTPUT_PATH, renderTsModule(result.tracks), 'utf8');
    console.log(`[sync:spotify] Synced ${result.tracks.length} tracks via ${result.source} -> src/data/spotifyTracks.ts`);

    if (result.source === 'Spotify Embed' && result.tracks.length >= 100) {
      console.warn(
        '[sync:spotify] Note: Spotify embed returns at most 100 tracks. Set SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET to sync >100 tracks.'
      );
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (ALLOW_FALLBACK) {
      console.warn(`[sync:spotify] Warning: ${message}. Keeping existing src/data/spotifyTracks.ts.`);
      process.exit(0);
    }
    console.error(`[sync:spotify] Error: ${message}`);
    process.exit(1);
  }
}

main();
