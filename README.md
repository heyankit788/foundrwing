<p align="center">
  <img src="./public/assets/foundrwing-logo.svg" alt="FoundrWing" width="320">
</p>

# FoundrWing

**FoundrWing** is an independent startup community built around one parent hub and multiple focused wings.

- **Stack:** Next.js (App Router) + TypeScript + React 19
- **Instagram:** [@foundrwing](https://www.instagram.com/foundrwing/)
- **Theme:** Black and white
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

`src/middleware.ts` inspects the incoming `Host` header and automatically rewrites requests on any wing subdomain (such as `showcase.foundrwing.com`) to `/wings/[wing]`, while `src/data/wings.ts` keeps all wings, subdomains, and metadata strongly typed across the application.

## Development

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npm run lint
npm run build
```

## Invite & Waitlist Endpoint

Both `#waitlist` and `#join` post JSON payloads to `POST /api/join` (`src/app/api/join/route.ts`). Set `FOUNDRWING_WEBHOOK_URL` in your environment to forward validated submissions to your webhook, database, or automation pipeline.
