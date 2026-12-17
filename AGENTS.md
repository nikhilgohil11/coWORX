# coWORX Website — Agent Rules

## Project Overview

Marketing website for **coWORX** coworking spaces (live at https://coworx.app). Built with Next.js but shipped as a **static export** (`output: "export"` → `out/`). Tour/lead CTAs link out to the external member app (`members.coworx.app`) or WhatsApp.

**No API routes, enquiry storage, admin dashboard, or database in this repo.**

---

## Tech Stack

| Layer      | Technology                                         |
|------------|----------------------------------------------------|
| Framework  | **Next.js 16** (App Router, static export)         |
| Language   | **TypeScript 5**                                   |
| Styling    | **Tailwind CSS v4** + `tw-animate-css`             |
| UI Library | **shadcn/ui** (Radix primitives)                   |
| Animations | **Framer Motion**                                  |
| Theme      | **next-themes** (dark/light)                       |
| Seat data  | Static read-only `public/seats.json` (edit by hand)|
| Deploy     | Cloudflare Workers static assets (`wrangler`, `./out`) |

---

## Project Structure

```
coWORX/
├── src/
│   ├── app/                 # layout, page, globals.css
│   ├── components/          # landing-page, navbar, seat-map, ... + ui/ (shadcn)
│   ├── hooks/
│   └── lib/                 # utils, locations, urls
├── public/
│   ├── images/
│   ├── seats.json           # Static seat availability (fetched client-side)
│   ├── logo.svg, robots.txt
├── next.config.ts           # output: "export"
├── wrangler.jsonc           # Cloudflare assets → ./out
└── package.json
```

---

## Coding Standards

- Keep the site **static**: no `src/app/api`, no server-side storage, no `fs` data files, no admin UI.
- Lead/tour CTAs may only link or redirect out (WhatsApp, `members.coworx.app`). Never persist submitted data in this repo.
- `public/seats.json` is the only data file; it is read-only at runtime. Update it by editing the file.
- Strict TypeScript; use `@/` alias for `src/`; avoid `any`.
- Client components (`"use client"`) only when hooks/events/browser APIs are needed.
- Do not edit `src/components/ui/` by hand; use the shadcn CLI.
- Tailwind v4 utilities; theme variables live in `globals.css`.
- Keep motion subtle (Framer Motion).

---

## Development Commands

```bash
npm install
npm run dev       # next dev on port 3000
npm run build     # static export to ./out
npm run preview   # build + wrangler dev
npm run deploy    # build + wrangler deploy
```

---

## Important Notes

- Enquiries are handled on **members.coworx.app**, not this repo.
- Do not reintroduce JSON inquiry storage (`data/inquiries.json`), API routes, or an `/admin` dashboard unless the user explicitly asks for a new architecture.
- Membership plans and pricing are marketing copy; update them in `src/components/landing-page.tsx`.
- Image sources: local `public/images/` plus Unsplash/Pexels (configured in `next.config.ts`).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
