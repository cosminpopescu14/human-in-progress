# Human in Progress

Cu Node.js 24, rulează `npm ci`, apoi `npm run dev`. Verifică versiunea statică prin `npm run build` și `npm run preview`.

## Articole

Înlocuiește exemplele înainte de publicare și elimină câmpul `example`. Fiecare fișier din `src/posts/*.md` apare pe site. Păstrează ciornele private în afara repo-ului public.

Creează un fișier cu nume scurt, de exemplu `primul-dans.md`. Numele devine adresa paginii.

```md
---
title: "Primul dans"
date: "2026-12-24"
tags: [Dance, Mindset]
status: Seed
---

Scrie aici.
```

Folosește Seed, Growing sau Evergreen. Data actualizării e opțională, de exemplu `updated: "2026-12-25"`. Etichetele apar automat ca filtre.

## GitHub Pages

În Settings → Pages → Build and deployment → Source selectează GitHub Actions. La fiecare push pe main se publică dist/. Pentru primul deploy poți rula manual Publish journal din Actions. Calea este preluată automat de la GitHub Pages.
