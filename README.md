# Common Room

> **Preview: the full template is being built by the Pinies.** This repository is a small working Astro site: its home page and a member's page are the accepted design, and the rest is a small honest site in the same look. The Pinies' real build lands here later.

A template for a members' club or a small community: a noticeboard where members pin what's on, member profiles, and a sign-in. It renders on the server so a visitor can sign in as a sample member and pin a post that only they can see. Its club, members and posts are made up: Common Room in Northport, Mina, Theo, Ilse and Sam are sample content, and each content file says so.

![Common Room's home page](.piny/preview.webp)

## Demo

Coming: the demo is not live yet. The steps below run the site on your machine.

## Start it

- **In Piny:** pick it in the Templates tab.
- **Outside Piny:** `npm create astro -- --template github:pinylabs/common-room`, then `pnpm install` and `pnpm dev`.

It needs Node 22 or later and pnpm. `pnpm dev` runs the site in Cloudflare's local runtime, with its session kept in Wrangler's local state under `.wrangler/`.

## Build and deploy it

It renders on the server on Cloudflare Workers. To put it on your own Cloudflare account, sign in with `pnpm exec wrangler login`, then build and deploy:

```sh
pnpm build
pnpm exec wrangler deploy
```

The session store that `wrangler.jsonc` names, a KV namespace bound as `SESSION`, is made by Wrangler on the first deploy. Cloudflare's [Astro guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/) says more.

## Its words

The words are Astro content collections in `src/content`, so they change without touching code:

- `club.json`: the club's name, the hero, the membership band and the member count.
- `members/*.md`: one file per member, with their card, profile, the line under their posts, and the draft and suggestion the write box starts with.
- `posts/*.md`: one file per post on the board; `pinned` puts a post on the home page's board, in that order.
- `photos.json`: each photo's photographer and page, for the footer's credits. The files are in `src/assets/photos`; a member, a post or the hero names its photo's file and its words for screen readers.

## Its look

The pages are styled with Tailwind CSS 4. Every colour, face, size, radius, shadow and measure is a token in `src/styles/theme.css`, so the look changes there: `primary` is the brass, `secondary` the oxblood, `tertiary` the parchment and cork, and `neutral` the room by day and at night. `src/styles/global.css` holds what utilities cannot say cleanly: the pinned notes and how they settle and straighten, the shared buttons, and the page transitions and scroll reveals. Light and dark follow the visitor's system, dark is the club at night, and all motion stops under `prefers-reduced-motion`.

## What it needs on Cloudflare

Astro renders it on the server with the Cloudflare adapter (`output: "server"`). It needs one binding, the session store: a KV namespace bound as `SESSION`, declared in `wrangler.jsonc` as Astro's Cloudflare adapter expects. Wrangler creates it on the first deploy; Piny's hosting attaches it. It uses no database, no storage bucket, no schedule and no secret.

What the demo keeps in a visitor's session, and nowhere else:

- **The sample sign-in.** "Sign in as a sample member" posts the chosen member to `/sign-in`, which keeps that member's id in the session, with no password. The site says so in the bar at the top of every page while you are signed in. "Sign out" clears the session.
- **Drafts.** On your own member page, "Pin it" posts to the Astro action `pin` (`src/actions/index.ts`), which checks the title and the post on the server and keeps the post in your session as a draft. It shows only to you, on your page, marked as your draft. Signing in as a sample member also puts the draft that member left into your session. Nothing is published; up to five drafts are kept for a day.

A real club adds two things this template leaves out: a sign-in provider, so members prove who they are, and a database, so posts reach the board and everyone sees them. Both need hosting beyond what Piny's hosting offers today (it offers the session store and plain variables), so a real club either hosts elsewhere or waits for a later database binding.

## Photos

The site's own copies are in `src/assets/photos`, each at the width its largest place needs, and the pages draw them through Astro's `<Image>` with the widths and sizes of each place. Astro's Cloudflare adapter is set to `imageService: "compile"`: it makes WebP at build time for a prerendered page and needs no image binding on Cloudflare. Every page here renders on the server, so on Cloudflare it serves each copy as it is, from the site's own assets. On your own Cloudflare account, `imageService: "cloudflare-binding"` resizes them for each place with a Cloudflare Images binding; Piny's hosting does not offer that binding today.

- Home: the hero, the reading room: [Zoshua Colah](https://unsplash.com/@zoshuacolah) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/students-study-in-a-beautiful-old-library-JcPr4irSk34), kept as `src/assets/photos/library.jpg`.
- The board: the drawing class: [Centre for Ageing Better](https://unsplash.com/@ageing_better) on Unsplash, Public Domain and [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/women-talking-at-art-class-table-8NDGA3RepNg), kept as `src/assets/photos/art-table.jpg`.
- Members: Theo: [Christoph Aigner](https://unsplash.com/@christophaigner) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/man-in-a-dark-suit-jacket-and-shirt-i8tPCHU4hNY), kept as `src/assets/photos/member-theo.jpg`.
- Members: Sam: [Adewale Shobaloju](https://unsplash.com/@ogidan) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/person-in-two-tone-raglan-shirt-XeiMwlsXaUM), kept as `src/assets/photos/member-sam.jpg`.
- Members: Ilse: [Ionela Mat](https://unsplash.com/@ionelaaaaa) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/a-black-and-white-photo-of-a-woman-with-her-arms-crossed-vDQ5OBMOAc4), kept as `src/assets/photos/member-ilse.jpg`.
- Members: Mina: [Marina Nazina](https://unsplash.com/@nazinamari) on Unsplash, [Unsplash License](https://unsplash.com/license), from [its page](https://unsplash.com/photos/young-woman-in-white-shirt-near-purple-flowers-PPpelk38RD0), kept as `src/assets/photos/member-mina.jpg`.

## The footer's Pinies

The footer shows the five Pinies who made the site, left to right: Sara, the Designer, with the pencil; Kai, the Developer, with the laptop; Your Innie, with the key, a little larger in the middle; Lee, QA, with the magnifying glass; and Mia, the Reviewer, with the lightbulb. `src/components/PiniesFaces.astro` draws them inline, and `src/components/SiteFooter.astro` sets them beside the line "Made by the Pinies in Piny Studio, on Astro."

The Astro mark in that line, `src/components/AstroMark.astro`, is `simple-icons:astro` from [Simple Icons](https://github.com/simple-icons/simple-icons), under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Piny Studio mark is Piny's, as the licence below says.

## Licence

MIT, Copyright (c) 2026 pinylabs; see [LICENSE](LICENSE). Made by the Pinies in [Piny Studio](https://piny.studio/), on [Astro](https://astro.build/). The Piny Studio mark in `public/brand` is Piny's and is not covered by this template's MIT licence.

The fonts, Young Serif and Work Sans, come from their Fontsource packages, installed from the lockfile, and Astro serves them from the site itself: no font service is asked. Each is under the SIL Open Font License 1.1, which its package holds.
