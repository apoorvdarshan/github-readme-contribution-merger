<div align="center">

# GitHub Readme Contribution Merger

Combine up to 10 GitHub contribution calendars in one SVG for your profile, team README, or website.

**[Build your graph](https://github-contribution-merger.apoorvdarshan.com)** · [API reference](#api-reference) · [Self-hosting](#self-hosting)

[![GitHub Stars](https://img.shields.io/github/stars/apoorvdarshan/github-readme-contribution-merger?style=for-the-badge&logo=github&color=39d353)](https://github.com/apoorvdarshan/github-readme-contribution-merger/stargazers)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br>

![Merged Contribution Graph](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=39d353,58a6ff&mode=overlay)

*Green: gvanrossum · Blue: apoorvdarshan. Each active day takes the color of the person who contributed most.*

</div>

## Quick start

Paste this into your README to reproduce the graph above. Replace the two usernames with your own choices, keeping the colors in the same order.

```markdown
![GitHub contributions by gvanrossum and apoorvdarshan](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=39d353,58a6ff&mode=overlay)
```

Prefer a visual preview? The free [interactive builder](https://github-contribution-merger.apoorvdarshan.com) generates Markdown and HTML embeds without a signup or API key.

## How to read a square

Suppose the first account made six contributions on Tuesday and the second made four.

| Mode | Tuesday’s square | What determines the shade? |
| --- | --- | --- |
| [Sum](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan) (default) | Shows a combined count of 10. | The daily total compared with the busiest combined day. |
| [Overlay](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&mode=overlay) | Uses the first account’s color. | That account’s six contributions compared with its own busiest day. |

In overlay mode, ties go to the first tied account in the URL. [Open the SVG directly](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=39d353,58a6ff&mode=overlay) and hover over a square to see the date, total, and individual counts.

For a combined total on a website, use the default mode:

```html
<img src="https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan" alt="Combined GitHub contributions by gvanrossum and apoorvdarshan" />
```

## Examples

<details>
<summary>Compare eight live graphs with different modes, themes, and colors</summary>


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

![Sum mode using the first custom color](https://github-contribution-merger.apoorvdarshan.com/api/merge?users=gvanrossum,apoorvdarshan&colors=ff6b6b,4ecdc4)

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

</details>

---

## API Reference

### `GET /api/merge`

Returns an SVG image (`image/svg+xml`). Supply **1–10 usernames** using `users` or numbered parameters such as `user1` and `user2`. Exact duplicates are removed in order.

### Parameters

| Parameter | Required | Default | Description |
|-----------|----------|---------|-------------|
| `users` | Either format | — | Comma-separated usernames, e.g. `users=gvanrossum,apoorvdarshan` |
| `user1` … `user10` | Either format | — | One username per parameter |
| `mode` | No | `sum` | `sum` — combined total; `overlay` — color by dominant contributor |
| `theme` | No | `github` | Preset color theme (see below) |
| `colors` | No | — | Comma-separated 6-char hex colors (no `#`), one per user. Overrides `theme`. |
| `bg` | No | `dark` | Background mode when using `colors`: `light` or `dark` |

If some accounts fail to load, the SVG still renders with a warning. The response includes the missing usernames in `X-Failed-Users` (HTTP 200). If all lookups fail, the API returns an error SVG (HTTP 502). Check for HTTP 400 if a username or hex color is invalid.

### Custom Colors

Use the `colors` param to specify your own hex colors instead of a preset theme. Colors follow the order of the accounts that loaded successfully.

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

### Prerequisites

- Node.js 22+ (required by Wrangler, the Cloudflare Workers CLI)
- A GitHub personal access token ([create one here](https://github.com/settings/tokens)) — no special scopes needed
- A Cloudflare account (only needed to deploy)

### Setup

```bash
git clone https://github.com/apoorvdarshan/github-readme-contribution-merger.git
cd github-readme-contribution-merger
npm ci
cp .env.example .env
```

Set `GITHUB_TOKEN` in the ignored `.env` file. Keep it on the server and out of embed URLs. Then start Wrangler:

```bash
npm run dev
```

Open the [local builder](http://localhost:8787) or [preview a local SVG](http://localhost:8787/api/merge?users=gvanrossum,apoorvdarshan). Run `npm run build` to type-check the project.

### Deploy to Cloudflare Workers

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

- **Runtime**: Cloudflare Workers (with `nodejs_compat`)
- **Language**: TypeScript
- **Dependencies**: Zero runtime dependencies (dev tooling only: TypeScript, Wrangler and type definitions)
- **Frontend**: Single HTML file, zero frameworks, pure CSS/JS

---

## Contributing

See the [contribution guide](CONTRIBUTING.md) for the project layout and pull request checklist. [Report a bug](https://github.com/apoorvdarshan/github-readme-contribution-merger/issues) or follow the [security policy](SECURITY.md) to report a vulnerability privately.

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
