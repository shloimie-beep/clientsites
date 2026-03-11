# WebCraft Micro Audit System

Generate consistent, branded Hebrew RTL micro-audit pages from one JSON input, then deploy each client folder to Railway.

## What this gives you
- One reusable template (`templates/micro-audit.template.html`)
- One generator script (`scripts/generate-audit.js`)
- One command to create a new client page
- A clean folder per client under `clients/<slug>/index.html`

## Quick start
```bash
npm install
npm run generate -- --input examples/dr-abaev.json
```

This creates:
- `clients/dr-abaev/index.html`

## Input format
Use JSON like `examples/dr-abaev.json`.

Required top-level fields:
- `business`
- `offer`
- `links`

The script automatically:
- forces RTL
- applies WebCraft dark premium palette
- uses consistent section order
- renders exactly 3 CTA buttons:
  1. Website
  2. WhatsApp
  3. Calendar

## Deploy model (Railway)
### Option A (easiest): one Railway project per repo branch/folder
1. Push generated files to GitHub.
2. In Railway: **New Project → Deploy from GitHub Repo**.
3. Set Root Directory to target client folder (example: `clients/dr-abaev`).
4. Railway deploys static site and gives a domain.

### Option B (fully automated later)
Use Railway API to create projects/services per client. For this you need:
- `RAILWAY_TOKEN` (required)
- optional `GITHUB_TOKEN` (if scripting repo/branch operations)

## Tokens you actually need
- **No token needed** for local HTML generation.
- **Railway token needed** only for API-based automatic project creation/deploy.
- **GitHub token needed** only if automation script must push commits/branches by itself.

## Recommended workflow
1. Paste research into your GPT.
2. GPT outputs JSON in this schema.
3. Run `npm run generate -- --input <file>.json`.
4. Commit + push.
5. Railway auto-deploys / or create project from GitHub.
