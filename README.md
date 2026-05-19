# The Sweatered Hen — Next.js Website

A production-ready Next.js 14 codebase for **thesweateredhen.com**, deployable on Vercel.

This is the same design system + UI kit shown in the design review (`/preview/` and `/ui_kits/website/` in the parent project), now structured as a real deployable site.

---

## What this is

- **Framework:** Next.js 14 (App Router)
- **Language:** JavaScript + JSX (no TypeScript build step to fight)
- **Styling:** CSS variables in `app/globals.css` + inline styles in components
- **Fonts:** Self-hosted DM Serif Display, DM Sans, Caveat (in `public/fonts/`)
- **Data:** Plain JS files in `data/` (menus, etc.) — easy to edit, no CMS needed yet
- **Hosting target:** Vercel (free tier handles restaurant traffic forever)
- **Reservations/Ordering:** still on Toast Tab — the site links out

## File layout

```
website-nextjs/
├── app/
│   ├── layout.jsx         ← site shell (<html>, <body>, metadata)
│   ├── page.jsx           ← the homepage (composes all sections)
│   └── globals.css        ← design tokens + base styles
├── components/            ← one file per section / primitive
│   ├── Button.jsx, Eyebrow.jsx, Tag.jsx, Script.jsx, Icons.jsx
│   ├── Header.jsx, Hero.jsx, AddressMarquee.jsx
│   ├── Intro.jsx, Specialties.jsx, DinnerBlock.jsx
│   ├── MenuTabs.jsx, StoryBlock.jsx, Visit.jsx
│   ├── Footer.jsx, Reservations.jsx
├── data/
│   └── menus.js           ← Brunch / High Tea / Bar menu items
├── public/
│   ├── logo.png, logo-cream.png, logo-navy.png
│   ├── fonts/             ← woff2 fonts
│   └── photos/            ← all photography
├── package.json
├── next.config.mjs
├── jsconfig.json
└── README.md              ← this file
```

---

## Running locally

You need **Node.js 18.18+** installed. From this directory:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

That's it. Hot reload is on — save any file and the page updates.

---

## Deploying to Vercel — step by step

You only do this once. After that, every change is automatic.

### 1. Push the code to GitHub

If you don't have a GitHub account yet, make one at <https://github.com>. Then in a terminal, from this folder:

```bash
git init
git add .
git commit -m "Initial commit"
```

Create a new repo on GitHub (e.g. `sweatered-hen-website`), then follow GitHub's instructions to push:

```bash
git remote add origin https://github.com/YOUR_USERNAME/sweatered-hen-website.git
git branch -M main
git push -u origin main
```

### 2. Connect Vercel

1. Sign in at <https://vercel.com> with your GitHub account.
2. Click **Add New → Project**.
3. Pick the `sweatered-hen-website` repository.
4. Leave all settings at their defaults (Vercel auto-detects Next.js).
5. Click **Deploy**.

About 60 seconds later, Vercel gives you a URL like `sweatered-hen-website.vercel.app` — that's your live site.

### 3. Point your domain at it

In Vercel: **Project → Settings → Domains** → add `thesweateredhen.com`.

Vercel will give you a DNS record to add at your domain registrar (where you bought thesweateredhen.com). Add it. Wait 5 minutes. Done — your domain now points at Vercel and HTTPS is automatically set up.

**Important:** before flipping DNS, you'll need to disconnect the domain from Wix on the Wix side, otherwise both will fight for it.

---

## Making changes after deploy

Every git push to the `main` branch automatically redeploys. The flow is:

```bash
# edit a file (e.g. update an opening hour, swap a menu item, change a photo)
git add .
git commit -m "Update brunch hours"
git push
```

About 60 seconds later your change is live.

If you're using Claude Code, you can also just say *"update Sunday brunch hours to 10am–3pm"* — it edits the file, commits, and pushes. Same result.

---

## Common tasks

### Add or edit a menu item
Open `data/menus.js`. Each menu (Brunch, High Tea, From the Bar) is structured as sections with items. Add an object to the right array:

```js
{ name: "New Dish Name", desc: "Short description.", price: 18, tags: ["V", "GF"] }
```

Available tag tones: `"Signature"` (coral), `"Per Guest"` (navy), anything else renders as sage.

### Change opening hours, address, or contact info
Search for the value in `components/Visit.jsx` and `components/Footer.jsx`. (Eventually move these to a shared `data/site.js` if you want a single source of truth.)

### Replace a photo
Drop the new image in `public/photos/`, then update the reference in whichever component used it (e.g. `<img src="/photos/new-hero.jpeg" />`). Recommended widths: 1200–1600px for hero, 800–1200px for cards.

### Update copy
Each section's copy is in its component file (e.g. the "Comfort, warmth and deliciousness" headline is in `components/Intro.jsx`). Edit the JSX text directly.

### Change a color or font
All design tokens are in `app/globals.css` under `:root`. Edit there once; it propagates everywhere.

---

## What's NOT in this scaffold yet

All homepage, story, menu, catering, high-tea, and visit pages are built. Mobile responsive overrides are in place via `app/responsive.css`. Future:

- [ ] **Real Toast Tab URL** — the reservation modal collects date / time / party size and redirects to Toast Tab when the user clicks **Confirm on Toast**. Replace the placeholder URL constant in `components/Reservations.jsx` (look for `TOAST_BASE`) with your real Toast Tables URL from the Toast dashboard.
- [ ] **Email capture** (newsletter signup) — currently the form is decorative.
- [ ] **CMS layer** if non-technical staff need to update content without git.
- [ ] **Real Google Maps embed** on the Visit page — currently a styled placeholder.

---

## Tech notes for whoever maintains this

- **Client components** are marked `"use client"` at top of file: `Button`, `Header`, `MenuTabs`, `Reservations`. Everything else is a server component and prerenders to static HTML — fast.
- **No CSS framework** (no Tailwind, no styled-components). All tokens are CSS custom properties; component styles are inline. Trade-off: simpler stack, slightly more verbose JSX. Worth it for a small site.
- **No `next/image`** — we use plain `<img>` for simplicity. If/when image weight becomes a concern, swap to `next/image` and add `width`/`height` props.
- **No telemetry, no analytics yet.** Add via Vercel Analytics (one-click) when ready.

---

## Brand system source of truth

This repo holds the implementation. The brand guidelines live in the parent project — see `/README.md` and `/SKILL.md` in the design-system project for voice, content fundamentals, visual foundations, and iconography rules. Keep them in sync when this site evolves.
