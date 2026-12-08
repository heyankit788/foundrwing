<p align="center">
  <img src="./public/assets/foundrwing-logo.svg" alt="FoundrWing" width="320">
</p>

# FoundrWing

**FoundrWing** is an independent startup community built around one parent hub and multiple focused wings.

- **Stack:** Next.js (Static Export) + TypeScript + React 19
- **Live Site (GitHub Pages):** https://heyankit788.github.io/foundrwing/
- **Instagram:** [@foundrwing](https://www.instagram.com/foundrwing/)
- **Theme:** Dark obsidian + Volt accents with FoundrWing black-and-white brand mark
- **Structure:** One parent community, multiple Wings

## Community Purpose

- Startup-related discussions
- Networking and collaborations
- Project showcases
- Sharing experiences and knowledge
- Finding co-founders and teammates
- Uniting startup ecosystem builders in one place

## Multi-Wing & Subdomain Architecture

Every FoundrWing wing and subdomain uses the official FoundrWing logo (`public/assets/foundrwing-logo.svg`), wing emblem (`public/assets/foundrwing-mark.svg`), and icon (`public/assets/favicon.svg`):

| Wing | Subdomain | Route | Focus |
| --- | --- | --- | --- |
| Founders Wing | `founders.foundrwing` | `/wings/founders` | Startup discussions and shared founder lessons |
| Builders Wing | `builders.foundrwing` | `/wings/builders` | Engineering, design, and shipping feedback |
| Showcase Wing | `showcase.foundrwing` | `/wings/showcase` | Project demos and structured peer critique |
| Co-Founder Wing | `cofounders.foundrwing` | `/wings/cofounders` | Co-founder matching and early teammates |
| Growth Wing | `growth.foundrwing` | `/wings/growth` | Distribution experiments and collaborations |
| Chapters Wing | `chapters.foundrwing` | `/wings/chapters` | Future local chapters, events, and initiatives |

When hosted on custom domains or subdomains (such as `showcase.foundrwing.com`), `FoundrWingApp.tsx` reads the subdomain label or `?wing=<slug>` parameter and updates the active wing automatically, while GitHub Pages serves every pre-rendered wing route at `/foundrwing/wings/<slug>/`. All pages and domains share the same FoundrWing SVG logo assets.

## GitHub Pages Deployment

The workflow in [`.github/workflows/pages.yml`](./.github/workflows/pages.yml) builds Next.js static export (`output: "export"`) with `NEXT_PUBLIC_BASE_PATH=/foundrwing` and deploys `./out` automatically to `https://heyankit788.github.io/foundrwing/` whenever **Settings -> Pages -> Source** is set to **GitHub Actions**.

## Development

```bash
npm install
npm run dev
```

Type-check and build static export locally:

```bash
npm run lint
npm run build
```

## Invite & Waitlist Endpoint

Both `#waitlist` and `#join` post JSON payloads when `NEXT_PUBLIC_WEBHOOK_URL` is configured at build time; otherwise they direct visitors to `@foundrwing` on Instagram.
