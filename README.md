# Prediction Ledger

A single-page journal for price-action calls: top-down analysis, an entry plan with
computed risk-to-reward, a candle chart with your levels drawn on it, and an honest
review once price has spoken.

One HTML file. No build step, no server, no account required — but it will sync
across your devices if you want it to.

---

## 1. Put it online

1. Sign in to GitHub and create a **public** repository — call it `ledger`.
2. **Add file → Upload files**, drop in `index.html`. It must be named exactly
   `index.html` and sit at the top level.
3. **Settings → Pages**. Source: `Deploy from a branch`, branch `main`, folder
   `/ (root)`. Save.
4. A minute later, open `https://<your-username>.github.io/ledger/`.

Bookmark it, add it to your phone's home screen, open it anywhere. To update,
upload a new `index.html` over the old one and hard-refresh (`Ctrl/Cmd + Shift + R`).

A public repo makes the *page* public, not your predictions — those never touch
the repo. Anyone with the link just gets a blank copy of the app.

---

## 2. Turn on sync

Without sync, everything lives in one browser on one device and clearing site data
erases it. With sync on, the browser copy is only a cache: predictions are stored
outside it and merged across every device you set up. Wipe a phone, reconnect, and
your ledger is back.

Pick one of two places to keep it.

### Option A — a secret GitHub gist (nothing to deploy)

1. Open **[Settings → Developer settings → Fine-grained tokens](https://github.com/settings/personal-access-tokens/new)**.
2. Name it, choose an expiry. Under **Account permissions**, set **Gists** to
   **Read and write**. Leave everything else untouched.
3. Generate and copy the token.
4. In the ledger: **Sync** → turn it on → storage `secret GitHub gist` → paste the
   token → **Save and sync**. A secret gist is created for you and the ID fills
   itself in.

Every save becomes a gist revision, so you get version history for free.

A secret gist is *unlisted*, not private — anyone holding the link can read it, and
it isn't encrypted. Fine for chart notes. Don't write anything you'd mind being
seen into a prediction.

Fine-grained tokens expire. When yours does, the Sync button turns red and says so;
mint a new one and paste it in. Classic tokens with the `gist` scope also work and
can be set never to expire.

### Option B — your own endpoint (private, needs a five-minute deploy)

`worker.js` in this repo is a Cloudflare Worker that stores the ledger in KV *and*
relays Yahoo prices, so one deploy covers sync and live data. Setup steps are in the
comments at the top of the file. Then in the ledger: **Sync** → storage
`My own endpoint` → paste the URL and the secret you chose.

Free tier: 100,000 requests and 1,000 KV writes a day. Nowhere near a limit for one
person's journal.

### Adding your second device

Don't retype a token on a phone keyboard. On the device that already works:
**Sync → Copy** the setup code. On the new one: **Sync → paste it into the top box
→ Save and sync**. Everything fills in and pulls down.

The setup code contains your token. Treat it like a password.

### How conflicts are handled

Every prediction carries a last-edited timestamp and deletions leave a tombstone.
Merging takes the newer side per prediction, so editing on your phone while the
laptop is asleep loses neither change — and a deleted call stays deleted instead of
reappearing on the next sync.

Sync runs on open, a couple of seconds after any change, when you switch back to the
tab, and every two minutes while it's in front. The **Sync** button is green when
current, red when something's wrong; hover it for the reason.

**Keep using Export anyway.** A JSON file you hold yourself is the one backup that
doesn't depend on anyone's service, token, or free tier.

---

## 3. Symbol search

Type in the *Symbol* field and a dropdown filters as you go — by ticker
(`MPHA` → MPHASIS) or company name (`oracle` → OFSS). Arrows move, Enter picks,
Escape closes; the empty field shows what you've used recently.

Roughly 1,350 NSE-listed companies ship inside the page, so search is instant and
works offline. Anything not on the list still saves — type it and carry on.

---

## 4. Live prices and charts

Under **Live**, price tracking fetches the last price for every Waiting and Open
prediction and flags the moment price touches your entry, target or stop.

### What's actually free for NSE

| Source | NSE? | Cost | Catch |
|---|---|---|---|
| **Yahoo Finance** (default here) | Yes, `.NS` and `.BO` | Free, no key | ~15 min delayed; needs a relay |
| TradingView embedded widget | **No** | Free | NSE isn't in their widget markets list; BSE is end-of-day only |
| Twelve Data | Rarely on free tier | Free tier | NSE is generally a paid add-on |
| NSE's own API | Yes, real-time | Free | Blocks browsers and cloud IPs outright |
| Broker APIs (Upstox, Angel One, Dhan) | Yes, **truly real-time** | Free with an account | OAuth, and a token refreshed daily |

Genuinely real-time and free means a broker API, which is a bigger build. For
judging whether a call worked, 15-minute-delayed data is plenty.

### The relay

Yahoo's endpoint is open, but browsers won't read a response from a server that
hasn't opted in, and Yahoo hasn't. Requests therefore route through a relay. Two
public ones are built in as a fallback — shared, sometimes slow, occasionally down.
Deploy `worker.js` and point **Live → Relay URL** at
`https://your-worker.workers.dev/?url={url}` for one that's yours.

### Charts

Expanding a prediction draws candles with entry, stop and targets marked;
`D / 1H / 15m` switches timeframe. If the feed can't serve a symbol, the card offers
a jump to TradingView's full chart, which covers NSE for free.

Each price refresh costs one request per tracked symbol. At 60 seconds with eight
open predictions that's about 480 an hour — trivial for your own worker, enough to
get throttled on a shared relay.

---

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app. The only file that has to be online. |
| `worker.js` | Optional Cloudflare Worker: private price relay and sync storage. |
| `README.md` | This. |

## What lives where

| | Synced across devices | Kept on the device only |
|---|---|---|
| Predictions, reviews, deletions | yes | — |
| Tokens, API keys, relay URL, chart settings | — | yes |

Credentials never leave the browser you typed them into, and never go into the repo.

---

## Credits

Charts by [Lightweight Charts](https://www.tradingview.com/lightweight-charts/)
(TradingView). Prices from Yahoo Finance — delayed and unofficial, good enough to
review a call, not to trade off.
