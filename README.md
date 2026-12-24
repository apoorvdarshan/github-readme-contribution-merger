<div align="center">

# GitHub Readme Contribution Merger

### Combine multiple GitHub contribution graphs into one embeddable SVG heatmap

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Site-4ade80?style=for-the-badge&logo=cloudflare&logoColor=white)](https://github-contribution-merger.apoorvdarshan.com)
[![GitHub Stars](https://img.shields.io/github/stars/apoorvdarshan/github-readme-contribution-merger?style=for-the-badge&logo=github&color=39d353)](https://github.com/apoorvdarshan/github-readme-contribution-merger/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br>

![Merged Contribution Graph](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=39d353,58a6ff&mode=overlay)

*Overlay mode with custom colors*

</div>

---

## What is this?

A **free, open-source tool** that fetches GitHub contribution data for multiple users, merges it, and renders a combined **SVG heatmap** you can embed directly in your GitHub README, profile, or any Markdown/HTML page.

**No signup required. No API keys for end users. Just paste a URL.**

### Key Features

- **Merge multiple users** — combine 2-10 GitHub contribution graphs into one
- **Sum & Overlay modes** — total contributions or color-coded per user
- **Custom colors** — pick any hex color, auto-generates 4 intensity levels
- **8 built-in themes** — github, github-dark, blue, purple, orange + dark variants
- **Interactive builder** — visual UI to configure and preview before copying
- **Instant embed** — copy Markdown/HTML snippets, paste into your README
- **Host it anywhere** — Docker, Node.js or Cloudflare Workers, or just use the hosted one
- **Fast** — 3-layer caching (CDN + in-memory SVG + per-user data), 5-min TTL

---

## Quick Start

### 1. Use the Interactive Builder (Recommended)

Visit **[github-contribution-merger.apoorvdarshan.com](https://github-contribution-merger.apoorvdarshan.com)** to build your embed link visually — pick usernames, modes, colors, and preview the result before copying.

### 2. Or paste a URL directly

**Markdown:**
```markdown
![Contributions](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=YOUR_USERNAME,FRIEND_USERNAME)
```

**HTML:**
```html
<img src="https://github-contribution-merger.apoorvdarshan.com/api/merge?users=YOUR_USERNAME,FRIEND_USERNAME" alt="Merged GitHub contributions" />
```

### 3. Or make the file yourself

With [Node.js](https://nodejs.org) 20 or newer and the [GitHub CLI](https://cli.github.com) signed in, or a token without any scopes in `GITHUB_TOKEN`:

```bash
npx github-contribution-merger YOUR_USERNAME FRIEND_USERNAME --mode overlay --out graph.svg
```

---

## Examples

<table>
<tr>
<td align="center"><strong>Sum Mode (default)</strong></td>
<td align="center"><strong>Overlay Mode</strong></td>
</tr>
<tr>
<td align="center">

![Sum Mode](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan)

</td>
<td align="center">

![Overlay Mode](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&mode=overlay)

</td>
</tr>
<tr>
<td align="center"><strong>Custom Colors</strong></td>
<td align="center"><strong>Dark Theme</strong></td>
</tr>
<tr>
<td align="center">

![Custom Colors](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=ff6b6b,4ecdc4)

</td>
<td align="center">

![Dark Theme](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&theme=github-dark)

</td>
</tr>
<tr>
<td align="center"><strong>Purple Theme</strong></td>
<td align="center"><strong>Blue Dark Theme</strong></td>
</tr>
<tr>
<td align="center">

![Purple Theme](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&theme=purple)

</td>
<td align="center">

![Blue Dark Theme](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&theme=blue-dark)

</td>
</tr>
<tr>
<td align="center"><strong>Custom Overlay (Red + Teal)</strong></td>
<td align="center"><strong>Custom Overlay (Orange + Blue)</strong></td>
</tr>
<tr>
<td align="center">

![Custom Overlay Red Teal](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&mode=overlay&colors=ff6b6b,4ecdc4)

</td>
<td align="center">

![Custom Overlay Orange Blue](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&mode=overlay&colors=f0883e,58a6ff)

</td>
</tr>
</table>

---

## API Reference

### `GET /api/merge`

Returns an SVG image of the merged contribution graph.

### Parameters

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `users` | Yes* | — | Comma-separated GitHub usernames (e.g., `users=user1,user2`) |
| `user1`, `user2`, ... | Yes* | — | Alternative: individual username params |
| `mode` | No | `sum` | `sum` — combined total; `overlay` — color by dominant contributor |
| `theme` | No | `github` | Preset color theme (see below) |
| `colors` | No | — | Comma-separated 6-char hex colors (no `#`), one per user. Overrides `theme`. |
| `bg` | No | `dark` | Background mode when using `colors`: `light` or `dark` |

*Provide either `users` or `user1`+`user2`+... At least 2 usernames required (max 10).

### Custom Colors

Use the `colors` param to specify your own hex colors instead of a preset theme. Each color maps to the user at the same position in `users`.

- **Sum mode**: only the first color is used (4 intensity levels are auto-generated)
- **Overlay mode**: each user gets their own 4-level palette generated from their color
- If fewer colors than users are provided, remaining users get auto-assigned from a default palette
- `bg=light` gives a white background; `bg=dark` (default) gives a dark background

### Themes

| Theme | Style | Description |
|-------|-------|-------------|
| `github` | Light | Classic light green (default) |
| `github-dark` | Dark | Dark mode green |
| `blue` / `blue-dark` | Light / Dark | Blue scale |
| `purple` / `purple-dark` | Light / Dark | Purple scale |
| `orange` / `orange-dark` | Light / Dark | Orange scale |

> **Overlay mode** supports only `github` and dark themes. Each user is auto-assigned a distinct color palette so contributors are visually distinguishable.

---

## Self-Hosting

You need a GitHub personal access token ([create one here](https://github.com/settings/tokens)), without any scopes. Both of these serve the builder and `/api/merge` at `http://localhost:8080`:

```bash
# Docker (amd64 and arm64)
docker run -p 8080:8080 -e GITHUB_TOKEN=your_token apoorvdarshan/github-contribution-merger

# Node.js 20+
GITHUB_TOKEN=your_token npx github-contribution-merger serve
```

`PORT` and `HOST` change where it listens. `npx github-contribution-merger --help` lists the rest. The page has no visitor counter or tracking.

### On Cloudflare Workers

You need:

- Node.js 22+ (required by Wrangler, the Cloudflare Workers CLI)
- A GitHub personal access token ([create one here](https://github.com/settings/tokens)) — no special scopes needed
- A Cloudflare account (only needed to deploy)

```bash
git clone https://github.com/apoorvdarshan/github-readme-contribution-merger.git
cd github-readme-contribution-merger
npm install

# Add your GitHub token
cp .env.example .env
# Edit .env → GITHUB_TOKEN=ghp_your_token_here

npm run dev
```

The dev server runs at `http://localhost:8787`.

To deploy:

1. In `wrangler.jsonc`, change `name` and the custom domain in `routes` to your own (or remove `routes` and set `workers_dev` to `true` to use a `workers.dev` URL)
2. Log in: `npx wrangler login`
3. Deploy: `npm run deploy`
4. Add your token as a secret: `npx wrangler secret put GITHUB_TOKEN`

To deploy on every push instead, connect the repository with [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/) (build command `npm run build`, deploy command `npx wrangler deploy`).

---

## How It Works

1. Fetches the last 12 months of contribution data for each user via GitHub's GraphQL API
2. Merges contributions by date (summing counts or tracking per-user breakdowns)
3. Renders a GitHub-style SVG heatmap with month/day labels, tooltips, and a legend
4. Caches responses at multiple levels (Cloudflare edge cache, in-memory SVG, in-memory per-user data) with 5-minute TTL

### Tech Stack

- **Runtime**: Cloudflare Workers (with `nodejs_compat`), Node.js 20+ or Docker
- **Language**: TypeScript
- **Dependencies**: Zero runtime dependencies (dev tooling only: TypeScript, Wrangler and type definitions)
- **Frontend**: Single HTML file, zero frameworks, pure CSS/JS

---

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

If you find this useful, please give it a **star** — it helps others discover the project.

---

## Star History

<a href="https://github.com/apoorvdarshan/github-readme-contribution-merger/stargazers">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://github-contribution-merger.apoorvdarshan.com/api/star-history.svg?theme=dark&amp;v=3" />
    <source media="(prefers-color-scheme: light)" srcset="https://github-contribution-merger.apoorvdarshan.com/api/star-history.svg?theme=light&amp;v=3" />
    <img alt="GitHub Readme Contribution Merger star history" src="https://github-contribution-merger.apoorvdarshan.com/api/star-history.svg?theme=light&amp;v=3" />
  </picture>
</a>

---

## Support

If this tool helped you, consider supporting its development:

[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-FF5E5B?style=for-the-badge&logo=kofi&logoColor=white)](https://ko-fi.com/apoorvdarshan)

---

<div align="center">

Made by [Apoorv Darshan](https://github.com/apoorvdarshan)

[![GitHub](https://img.shields.io/badge/GitHub-apoorvdarshan-181717?style=flat-square&logo=github)](https://github.com/apoorvdarshan)
[![Twitter](https://img.shields.io/badge/Twitter-@apoorvdarshan-1da1f2?style=flat-square&logo=x)](https://x.com/apoorvdarshan)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-apoorvdarshan-0a66c2?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/apoorvdarshan/)

**MIT License**

</div>
