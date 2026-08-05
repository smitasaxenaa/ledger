/**
 * Prediction Ledger — one worker, two jobs.
 *
 *   GET  /?url=<encoded Yahoo URL>   relays a price request and adds the CORS
 *                                    header browsers insist on
 *   GET  /data                       returns your synced ledger
 *   PUT  /data                       replaces it
 *
 * Both /data routes require  Authorization: Bearer <SYNC_SECRET>.
 *
 * You can deploy this for the relay alone and skip the KV binding — the /data
 * routes simply report that sync isn't configured.
 *
 * ── Deploy (free plan, no card) ────────────────────────────────────────────
 *  1. dash.cloudflare.com → Compute (Workers) → Create → Start from Hello World.
 *  2. Replace the sample code with this file. Deploy.
 *  3. For sync, add storage:
 *       Storage & Databases → KV → Create namespace, call it "ledger"
 *       back in the worker: Settings → Bindings → Add → KV namespace
 *         Variable name: LEDGER     Namespace: ledger
 *  4. Settings → Variables and Secrets → Add → type Secret
 *       Name: SYNC_SECRET   Value: a long random string you invent
 *  5. Deploy again.
 *
 * In the ledger app:
 *   Live → Relay URL   https://your-worker.workers.dev/?url={url}
 *   Sync → Endpoint    https://your-worker.workers.dev/data
 *          Secret      the SYNC_SECRET from step 4
 *
 * Free tier: 100,000 requests and 1,000 KV writes a day. A heavy session of
 * price tracking plus a few hundred saves lands nowhere near either.
 */

// Once you know your page's address, narrow this, e.g.
// const ALLOW_ORIGIN = 'https://yourname.github.io';
const ALLOW_ORIGIN = '*';

const KV_KEY = 'ledger';

export default {
  async fetch(request, env) {
    const cors = {
      'Access-Control-Allow-Origin': ALLOW_ORIGIN,
      'Access-Control-Allow-Methods': 'GET,PUT,OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization,Content-Type',
      'Access-Control-Max-Age': '86400',
      'Cache-Control': 'no-store',
    };
    const reply = (body, status = 200, type = 'application/json') =>
      new Response(body, { status, headers: { ...cors, 'Content-Type': type } });

    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const url = new URL(request.url);

    // ── sync ────────────────────────────────────────────────────────────────
    if (url.pathname === '/data') {
      if (!env.SYNC_SECRET) {
        return reply(JSON.stringify({ error: 'SYNC_SECRET is not set on this worker' }), 501);
      }
      if (!env.LEDGER) {
        return reply(JSON.stringify({ error: 'No KV namespace bound as LEDGER' }), 501);
      }
      const auth = request.headers.get('Authorization') || '';
      if (auth !== 'Bearer ' + env.SYNC_SECRET) {
        return reply(JSON.stringify({ error: 'Wrong secret' }), 401);
      }

      if (request.method === 'GET') {
        const saved = await env.LEDGER.get(KV_KEY);
        if (saved === null) return reply(JSON.stringify({ error: 'Nothing stored yet' }), 404);
        return reply(saved);
      }

      if (request.method === 'PUT') {
        const body = await request.text();
        try {
          JSON.parse(body);
        } catch {
          return reply(JSON.stringify({ error: 'Body must be JSON' }), 400);
        }
        if (body.length > 20 * 1024 * 1024) {
          return reply(JSON.stringify({ error: 'Too large' }), 413);
        }
        await env.LEDGER.put(KV_KEY, body);
        return reply(JSON.stringify({ ok: true, bytes: body.length }));
      }

      return reply(JSON.stringify({ error: 'Use GET or PUT' }), 405);
    }

    // ── price relay ─────────────────────────────────────────────────────────
    const target = url.searchParams.get('url');
    if (!target) {
      return reply('Prediction Ledger worker. Use /?url=<Yahoo URL> or /data', 200, 'text/plain');
    }

    let host;
    try {
      host = new URL(target).hostname;
    } catch {
      return reply(JSON.stringify({ error: 'That url parameter is not a valid URL' }), 400);
    }
    // Only Yahoo Finance, so this stays your relay and not an open proxy.
    if (!/(^|\.)finance\.yahoo\.com$/.test(host)) {
      return reply(JSON.stringify({ error: 'Only finance.yahoo.com is relayed' }), 403);
    }

    const upstream = await fetch(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36',
        'Accept': 'application/json,text/plain,*/*',
      },
    });

    return new Response(upstream.body, {
      status: upstream.status,
      headers: { ...cors, 'Content-Type': upstream.headers.get('Content-Type') || 'application/json' },
    });
  },
};
