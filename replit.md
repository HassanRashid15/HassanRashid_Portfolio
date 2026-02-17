# Aura Portfolio

## Overview
A personal portfolio website built with Next.js 16, React 18, TypeScript, Tailwind CSS, and shadcn/ui components. Features animated backgrounds, project showcases, testimonials, a chatbot widget, and a contact form (via EmailJS).

## Project Architecture
- **Framework**: Next.js 16 (App Router) with Turbopack
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3 + shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion, GSAP
- **State**: React Query (@tanstack/react-query)
- **Forms**: React Hook Form + Zod validation
- **Email**: EmailJS integration

## Project Structure
```
src/
  app/           - Next.js App Router pages (layout, page, not-found)
  components/    - React components (Hero, About, Projects, Contact, etc.)
  components/ui/ - shadcn/ui components
  data/          - Static JSON data (projects, recommendations)
  hooks/         - Custom React hooks
  lib/           - Utility functions
public/          - Static assets (images, favicon)
```

## Development
- **Dev server**: `npx next dev -H 0.0.0.0 -p 5000`
- **Build**: `npm run build`
- **Start**: `npm run start`

## Configuration
- `next.config.ts` - Next.js config with `allowedDevOrigins` for Replit proxy
- `tailwind.config.ts` - Tailwind theme customization
- `tsconfig.json` - TypeScript configuration with path aliases (@/*)
- `postcss.config.js` - PostCSS with Tailwind and autoprefixer
