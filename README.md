# wxves9 — Music Portfolio

A monochrome multi-page portfolio for the wxves9 music project. Built with React, Vite,
Tailwind CSS, and React Router.

## Pages

| Route      | Description                                            |
| ---------- | ------------------------------------------------------ |
| `/`        | Hero, manifesto, and featured tracks                   |
| `/music`   | Full discography with an inline player                 |
| `/visuals` | Gallery with a keyboard-accessible lightbox            |
| `/contact` | Mailto-powered contact form and social links           |
| `*`        | 404 page                                               |

A persistent mini-player (seek, volume, next/prev, mute) stays mounted across page
changes, so music keeps playing while you navigate.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run lint     # eslint
npm run build    # production build to dist/
```

## Adding a release

Drop the mp3 and cover art into `public/`, then add an entry to `src/data/tracks.js`:

```js
{ title: "Bloom", date: "01 / 01 / 26", type: "Single", cover: "/bloom.webp", audioSrc: "/bloom.mp3" }
```

## Deploying

The site uses `BrowserRouter`, so your host needs SPA fallback (rewrite all routes to
`index.html`). Netlify and Vercel do this automatically.
# wxves9
