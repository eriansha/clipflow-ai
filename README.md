# ClipFlow AI

An interactive video commerce platform landing page that showcases tools for creating, hosting, and monetizing high-performance product videos and live shopping streams.

## Overview

ClipFlow AI enables e-commerce businesses to turn videos into instant shopping experiences. Viewers can tap directly from videos to shop, driving higher engagement and conversions. This repository contains the marketing landing page for the platform.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom theme (CSS variables, dark mode support)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com) (New York style) built on Radix UI
- **Icons:** [Lucide React](https://lucide.dev)
- **Font:** Geist Sans (local woff files)

## Project Structure

```
src/
├── app/
│   ├── fonts/          # Geist font files
│   ├── globals.css     # Global styles and CSS variables
│   ├── layout.tsx      # Root layout with metadata
│   └── page.tsx        # Landing page (composes all sections)
├── components/
│   ├── landing/
│   │   ├── navbar.tsx        # Sticky nav with mobile menu
│   │   ├── hero-section.tsx  # Hero headline and CTAs
│   │   ├── phone-mockup.tsx  # Interactive phone demo with stat cards
│   │   └── social-proof.tsx  # Trusted brand logos
│   └── ui/
│       ├── badge.tsx         # Badge component (shadcn/ui)
│       ├── button.tsx        # Button component (shadcn/ui)
│       └── card.tsx          # Card component (shadcn/ui)
└── lib/
    └── utils.ts        # cn() utility for class merging
```

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm start`     | Start production server  |
| `npm run lint`  | Run ESLint               |

## Key Sections

- **Navbar** -- Responsive sticky header with navigation links, mobile hamburger menu, and CTA buttons (Request Demo, Start Free Trial).
- **Hero** -- Main headline with gradient background accents and dual call-to-action buttons.
- **Phone Mockup** -- Realistic device frame displaying a simulated video shopping experience with floating stat cards (3.1B+ views, 42.7 min avg session) and interactive elements (Tap to Shop, Add to Cart).
- **Social Proof** -- Grid of trusted brand partner logos.

## Deployment

The project is configured for deployment on [Vercel](https://vercel.com). Push to your connected repository or run:

```bash
npx vercel
```
