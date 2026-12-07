# Boden Harris — Portfolio

Personal portfolio of Boden Harris, a Computer Science student at UMass Amherst, with pixel-art panels on a clean, minimal background and a section for hiking photography. Live at [bodenharris.vercel.app](https://bodenharris.vercel.app/).

## Tech Stack

- **[Svelte](https://svelte.dev)** (Svelte 5) - frontend framework
- **[SvelteKit](https://svelte.dev/docs/kit)** (SvelteKit 3) - full-stack framework, deployed with the Vercel adapter
- **[Tailwind CSS](https://tailwindcss.com)** (Tailwind 4) - styling
- **[shadcn-svelte](https://shadcn-svelte.com)** - UI components (built on **[bits-ui](https://bits-ui.com)**)

## Getting Started

```sh
npm i
npm run dev
```

## Where things live

- `src/lib/content.ts` - all the text: projects, experience, skills, links, photo captions
- `src/routes/layout.css` - theme colours (day and night) and the pixel utilities
- `src/lib/pixel/` - the canvas art: planets, sprites, the cow abduction
- `src/lib/assets/hiking/` - hiking photos; list them under `photography` in `content.ts`; they also take turns as the page background
- `src/lib/contact.remote.ts` - the contact form, forwarded to Formspree
