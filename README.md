# AI Code Zero — Pinokio launcher

This folder is the Pinokio launcher for AI Code Zero. It runs the browser
version of the app (`npm start` from the repository root), so Pinokio opens the
app at `http://localhost:3000` in its own tab.

## Install in Pinokio

1. In Pinokio, open **Discover → Download from URL**.
2. Enter the repository URL:

   ```
   https://github.com/TechMitten/aicodezero
   ```

   The root `pinokio.js` forwards to the launcher in this folder, so Pinokio can
   install the repository directly.
3. Click **Install**. This runs `npm install` in the repository root.
4. Click **Start**. This builds the client and starts the local server, then the
   menu changes to **Open AI Code Zero**.

You can also use this `pin/` folder directly as a local Pinokio app, as long as
it stays inside the repository. In that case, choose `pin/install.js` and
`pin/start.js` from the menu.

## Menu

| Item | Script | What it does |
| --- | --- | --- |
| Install / Reinstall | `install.js` | Runs `npm install` in the project root. |
| Start | `start.js` | Builds the client with `npm run build`, then runs `node server.js` on a fixed port. |
| Open AI Code Zero | — | Opens the URL printed by `server.js`. |
| Update | `update.js` | `git pull --ff-only` (when this is a git checkout), then `npm install`. |
| Reset | `reset.js` | Deletes `node_modules` and `dist` so Install can start clean. |

## Port and browser data

The launcher uses port **3000** by default. Keep it fixed: the app stores
projects, the selected AI provider, and API keys in the browser, and browsers
separate that storage by origin (scheme + host + port). A different port is a
different origin and starts with empty storage.

If port 3000 is already in use, set `PORT` in Pinokio's **Configure** tab (or
create an `ENVIRONMENT` file in the app folder) and restart. `HOST` defaults to
`127.0.0.1`, which keeps the app local to this computer.

## Settings and keys

AI Code Zero is bring-your-own-key. Open the app and set the provider, key, and
model under **Settings → AI**. Keys stay in the browser; the server does not
store them.

The optional server-side settings in `.env.example` at the repository root still
work with the Pinokio launcher. Create `.env` in the repository root for things
like `UNSPLASH_ACCESS_KEY` or `OPENAI_MODERATION_API_KEY`; `server.js` loads it
from its working directory.

## Requirements

- Pinokio 8 or newer (it bundles Node.js and npm).
- Node.js **22.12 or newer** for Vite 8. If the build fails with an engine
  error, update Pinokio so its bundled Node is new enough.
- An internet connection for the first `npm install` and build.
- Roughly 1 GB of free disk for `node_modules` and `dist`.

## Troubleshooting

- **"Port 3000 is already in use"** — stop the other process, or set `PORT` in
  Pinokio's Configure tab and start again.
- **Build fails** — run **Update**, or **Reset** followed by **Install**, then
  check the terminal output. Make sure Pinokio's Node is 22.12 or newer.
- **The menu says Starting forever** — click **Terminal** to see the server
  output. `server.js` prints the URL when it is ready.
- **Projects or keys disappeared** — the app was opened on a different origin.
  Use the same URL/port as before; storage is per origin.
