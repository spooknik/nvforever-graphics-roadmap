# NVForever Graphics Roadmap (Auto-synced Static View)

A clean, auto-updating overview and interactive dependency map backed directly by [LootJunkieAzza/projects/2](https://github.com/users/LootJunkieAzza/projects/2).

## What it does
- Reads all cards, `Status`, `Area`, `Roadmap`, `Waits on`, linked PRs, and live GitHub open/closed/merged states directly from `LootJunkieAzza/projects/2`.
- Auto-heals closed/merged cards that are still sitting in open columns on the board (and flags them in **Bottlenecks & Review -> Stale on Board**).
- Parses blocker chains from `Waits on` (plus GitHub Sub-issues if added later) into an interactive dependency map with upstream/downstream chain highlighting and bottleneck impact counts.
- Never needs manual ticking; deploys via GitHub Actions without creating noisy auto-update commits.

## Local refresh & preview
```bash
python scripts/fetch_board.py
```
Then either open `site/index.html` directly in your browser (works over `file://` via the generated `site/data/board.js`), or run:
```bash
python -m http.server 8765 --directory site
```
and open `http://localhost:8765/`.

## Publishing to GitHub Pages
1. Create a public repo (e.g. `spooknik/nvforever-graphics-roadmap`) and push this folder's contents to `main`.
2. In GitHub **Settings -> Developer settings -> Personal access tokens (classic)**, create a read-only token with **only `read:project`** checked.
3. In the repo's **Settings -> Secrets and variables -> Actions**, add that token as `PROJECT_READ_TOKEN`.
4. In **Settings -> Pages**, set **Source** to **GitHub Actions**.
5. Run the **Sync & Deploy Graphics Roadmap** workflow once (it will refresh every 30 minutes afterwards).
