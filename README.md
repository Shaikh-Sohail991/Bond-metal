# SteelCraft Industries — Premium Corporate Website

A high-end, production-ready Next.js 16 + TypeScript corporate website for a UAE steel fabrication company.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: CSS Modules (zero runtime CSS-in-JS)
- **Images**: Next.js `<Image />` (Unsplash CDN, optimized)
- **Fonts**: Playfair Display · DM Sans · Bebas Neue (Google Fonts)
- **Animations**: CSS keyframes + Intersection Observer (no library deps)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, Stats, About, Services, Projects, Contact |
| `/about` | Full About page with timeline & values |
| `/services` | Alternating image/text service listings |
| `/projects` | Filterable project gallery grid |
| `/contact` | Contact form + map + quick links |

## Key Design Features

### Design System (`styles/globals.css`)
- **Color tokens**: Dark metallic palette (`--black`, `--dark`, `--dark-2/3/4`) + gold accent (`--gold`, `--gold-light`, `--gold-dark`)
- **Typography scale**: Playfair Display (editorial headings) · Bebas Neue (display/condensed) · DM Sans (body)
- **Clip-path buttons**: Angled corner cuts on all CTAs for industrial premium feel
- **CSS custom properties** for easy white-labelling

### Components
- `components/ui/ScrollReveal.tsx` — Reusable Intersection Observer fade-in (up/left/right)
- `components/Navbar/` — Sticky glassmorphism nav, mobile full-screen menu
- `components/Hero/` — Full-viewport hero, animated grid lines, Bebas Neue stacked typography
- `components/Stats/` — Animated gold stat bar
- `components/About/` — Split layout, floating ISO badge + year card
- `components/Services/` — 3-col card grid with animated gold underbar
- `components/Projects/` — Masonry image grid with category/location overlays
- `components/Contact/` — Split form with service dropdown + WhatsApp CTA
- `components/Footer/` — Rich 4-col footer with logo mark, social links, certs
- `components/FloatingCTA/` — Fixed call button + WhatsApp bubble

### Animations
- Hero: staggered `fadeUp` text reveals, `heroZoom` background ken-burns
- Navbar: `menuLinkIn` staggered mobile links
- Cards: `translateY` lift on hover, animated gold `scaleX` bars
- `pulse-gold` on phone live-dot indicators
- `ScrollReveal` for all below-fold sections

## Customisation

**Phone numbers** — search & replace `+971501234567` / `+971042345678`  
**Company name** — search & replace `SteelCraft` across all files  
**Colors** — edit CSS variables in `styles/globals.css`  
**Images** — replace Unsplash URLs with your own (update `next.config.ts` hostname if needed)

## Production Build

```bash
npm run build
npm run start
```
