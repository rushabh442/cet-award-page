# Cetaphil Landing Page

A cinematic, award-worthy landing page for the Cetaphil Cleanser collection — premium skincare storytelling with Apple-level polish, Linear-quality animations, and immersive scroll experiences.

## Run & Operate

- `pnpm --filter @workspace/cetaphil-landing run dev` — run the landing page (served at `/`)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS
- Animations: Framer Motion (scroll-triggered, parallax, word reveals)
- Typography: Plus Jakarta Sans (Google Fonts)
- API: Express 5 (api-server)

## Where things live

- `artifacts/cetaphil-landing/src/pages/Landing.tsx` — main page assembling all sections
- `artifacts/cetaphil-landing/src/components/` — individual section components
- `artifacts/cetaphil-landing/src/index.css` — Cetaphil color system & theme
- `artifacts/cetaphil-landing/public/images/` — AI-generated product bottle images

## Architecture decisions

- Presentation-only: no e-commerce, no backend calls, no auth
- All product images generated with generate_image and stored in `public/images/`
- Framer Motion used for all entrance animations and parallax effects
- Mouse-tracking parallax on hero bottle via useRef + mousemove
- Animated stat counters using requestAnimationFrame for smooth counting

## Product

A single-page immersive landing experience for Cetaphil's cleanser collection featuring:
- Full-viewport hero with floating product bottle and ambient glow
- Interactive product showcase (3 variants with color-shifting backgrounds)
- Glassmorphism benefit cards with staggered scroll reveals
- Ingredient science storytelling section
- Animated statistics counters
- Minimal dark footer

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
