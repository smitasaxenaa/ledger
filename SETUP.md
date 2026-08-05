# Setup — start to finish

Written for someone who has never used GitHub. Nothing here needs code. Roughly
20 minutes for the first four parts; the last part is optional and can wait.

You'll need: `index.html`, `README.md` and `worker.js` (the three files you were
given) saved somewhere you can find them, like your Downloads folder.

---

## Part 1 · Get the page online (10 minutes)

### 1. Make a GitHub account

Go to **github.com** and click **Sign up**. Any email works. Pick a username you're
happy with — it becomes part of your web address, so `rahultrades` gives you
`rahultrades.github.io`. Verify your email when GitHub asks.

### 2. Create a place to put the file

Once you're signed in, click the **`+`** in the top-right corner → **New repository**.

Fill in:

- **Repository name**: `ledger`
- **Public** — leave this selected
- Leave every checkbox below unticked

Click the green **Create repository** button.

> "Public" sounds alarming. It only means the *page* is public — a stranger who
> finds the link sees an empty ledger app. Your predictions never go into this
> repository. They're handled separately in Part 2.

### 3. Upload the files

You'll land on a page headed "Quick setup". In the grey box near the top, find the
line that says *"…or upload an existing file"* and click the **uploading an
existing file** link.

Drag all three files (`index.html`, `README.md`, `worker.js`) into the dashed box.
Wait for them to finish uploading, then scroll down and click the green
**Commit changes** button.

### 4. Switch the website on

Click **Settings** in the row of tabs across the top of the repository (it's on the
right, with a gear icon). In the left sidebar, scroll down and click **Pages**.

Under **Build and deployment**:

- **Source**: leave it on `Deploy from a branch`
- **Branch**: change the dropdown from `None` to **`main`**
- The folder dropdown next to it should say **`/ (root)`**
- Click **Save**

### 5. Open your ledger

Wait about two minutes, then reload the Pages settings screen. A box appears at the
top with your address:

```
https://YOUR-USERNAME.github.io/ledger/
```

Click **Visit site**. That's your ledger, live on the internet.

> **Seeing a 404?** The very first deploy sometimes takes five minutes. Wait, then
> hard-refresh with `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac).
> Also check the address ends with `/ledger/` — the trailing slash matters.

**Bookmark that address.** You'll need it again on your phone.

---

## Part 2 · Make your predictions follow you between devices (5 minutes)

Right now the ledger works, but anything you type is stored inside that one browser.
Clear your history and it's gone. This part fixes both problems at once.

Your predictions will be kept in a **secret gist** — a private scratch file on your
GitHub account, separate from the repository you just made. To let the page write
to it, you give it a key called a **token**.

### 1. Create the token

Go to **github.com/settings/personal-access-tokens/new** (paste that into your
address bar while signed in).

Fill in:

- **Token name**: `ledger`
- **Expiration**: pick the longest offered, usually `1 year`
- **Repository access**: choose **Public repositories** — this part isn't used, it
  just has to be answered

Now scroll down to the section headed **Account permissions** (not *Repository
permissions* — keep going past that one). Find **Gists** in the alphabetical list,
click the **Access** dropdown beside it, and choose **Read and write**.

Leave everything else exactly as it is. Scroll to the bottom, click
**Generate token**.

### 2. Copy it immediately

The next screen shows a long string starting with `github_pat_`. **This is the only
time GitHub will ever show it.** Click the copy icon next to it, and paste it
somewhere safe as well — your password manager, or a note you'll still have next
month.

If you lose it, nothing breaks; you just make a new one and repeat this part.

### 3. Connect the ledger

Open your ledger address. Click the **Sync** button in the toolbar.

- Turn on **Keep this device in sync**
- Leave **Storage** on `A secret GitHub gist — nothing to deploy`
- Paste the token into **GitHub token**
- Leave **Gist ID** empty — it fills itself in
- Click **Save and sync**

The Sync button turns **green**. Hover over it and it tells you the time of the last
sync. Done — your predictions now live on your GitHub account, and wiping this
browser no longer loses them.

---

## Part 3 · Add your phone (2 minutes)

On your **laptop**, click **Sync**, then the **Copy** button under *Setup code*.
That copies a long code containing your token. Send it to yourself however you
normally would — WhatsApp to yourself, email, a note that syncs.

> This code is as powerful as the token. Don't post it anywhere public.

On your **phone**:

1. Open `https://YOUR-USERNAME.github.io/ledger/`
2. Tap **Sync**
3. Paste the code into the top box, **Paste the setup code from it**
4. The fields below fill in automatically
5. Tap **Save and sync**

Your predictions appear. From now on, log a call on either device and it shows up on
the other within a couple of minutes — or immediately when you switch to the tab.

**Add it to your home screen** so it opens like an app:

- **iPhone (Safari)**: share icon → *Add to Home Screen*
- **Android (Chrome)**: three-dot menu → *Add to Home screen*

---

## Part 4 · Switch on live prices (1 minute)

Click **Live** in the toolbar.

- Turn on **Track price and flag my levels**
- Leave **Data source** on `Yahoo Finance`
- Leave **Relay URL** empty for now
- Set **Refresh every** to `60 sec`
- Leave **Draw a candle chart in each card** on
- Click **Save**

Open any prediction with a ticker and you should see a price and a chart. Prices run
about 15 minutes behind — fine for reviewing a call, not for trading off.

If prices are slow or show "could not reach the data source", that's the free shared
relay having a bad day. Part 5 fixes it permanently.

---

## Part 5 · Optional: your own relay (later, when something annoys you)

Only worth doing if the free relay keeps failing, or if you'd rather your
predictions weren't sitting in a gist. It's free and takes about ten minutes, and
one setup covers both problems.

1. Go to **dash.cloudflare.com** and sign up. No card needed.
2. In the left sidebar: **Compute (Workers)** → **Create** → **Start from Hello
   World** → **Deploy**.
3. Click **Edit code**. Delete everything in the editor, then open `worker.js` from
   your files in a text editor, copy all of it, and paste it in. Click **Deploy**.
4. Copy your worker's address — something like
   `https://my-worker.yourname.workers.dev`.

**For faster prices**, that's enough. In the ledger: **Live → Relay URL**, paste:

```
https://my-worker.yourname.workers.dev/?url={url}
```

Type `{url}` exactly like that, curly brackets included. Save.

**To also store your predictions privately** instead of in a gist, follow the
instructions in the comments at the top of `worker.js` — they walk through adding
the storage box and the secret. Then in the ledger: **Sync → Storage → My own
endpoint**, and enter the address with `/data` on the end plus your secret.

---

## When something goes wrong

**The page shows 404.** Give it five minutes after switching Pages on. Check the
address ends in `/ledger/`. Check the file is named `index.html` exactly — not
`Index.html`, not `index.html.txt`.

**The Sync button is red.** Hover over it, or open Sync and read the line at the
bottom — it says what failed.
- *"GitHub rejected the token"* → the token expired or was pasted with a character
  missing. Make a new one (Part 2) and paste it in.
- *"Token lacks Gists write permission"* → the Gists permission didn't get set to
  *Read and write*. Make a new token and look carefully for **Account permissions**.

**A prediction I deleted came back.** It shouldn't — deletions are tracked
deliberately. If it happens, tell me.

**Prices say "could not reach the data source".** The shared relay is down. Try
again later or do Part 5.

**I want my data out.** Click **Export** any time for a file on your own disk. Do
this occasionally regardless — it's the one backup that doesn't depend on GitHub,
Cloudflare, or anything staying free.

---

## Sharing the link on a resume

The address is public and safe to put on a CV. Someone opening it sees the app
with an empty ledger — **your predictions are not visible to them.** Yours live in
the gist, reachable only with the token stored in your own browser, which is never
in the page or the repository.

So visitors don't land on a blank screen, the empty ledger offers a
**Show me sample data** button: twelve invented calls with reviews, mistakes and a
win rate, enough to see what the tool does. It's session-only — nothing gets saved,
and reloading clears it. Once you've connected sync the button stops appearing on
your own devices, and even if it did, sample data can't reach your stored copy.

Two small things before you share it:

- **Rename the repo first if you want a better address.** `ledger` gives you
  `/ledger/`; `prediction-ledger` reads better. Repository **Settings → General →
  Repository name → Rename**. Do it before the link goes anywhere, because renaming
  changes the address.
- **Never share the setup code or the gist link.** Those are the two things that do
  expose your data.

---

## Updating the ledger later

If you get a new version of `index.html`:

1. Open your repository on GitHub
2. **Add file → Upload files**, drag the new `index.html` in, **Commit changes**
3. Reload your page with `Ctrl/Cmd + Shift + R`

Your predictions are untouched — they live in the gist, not the file.
