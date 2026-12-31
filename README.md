# GlyphQR

**Create. Customize. Connect.**

GlyphQR is a premium, free, and open-source QR Code Generator web application built entirely on the client side with zero tracking, no paid APIs, and a refined SaaS interface inspired by Linear, Stripe, and Raycast.

## Current Status — Stage 1: Project Foundation & Design System

This repository currently contains **Stage 1** of GlyphQR:

- React + Vite + TypeScript application foundation
- Tailwind CSS v4 theme and typed GlyphQR design system tokens
- Reusable UI primitive library (`Button`, `Input`, `Card`, `Badge`, `Container`)
- Responsive layout shell with sticky translucent `Navbar` and `Footer`
- Client-side routing via React Router
- Lucide React icons and the `qrcode` engine installed and ready for upcoming stages
- Verification homepage showcasing GlyphQR branding, tokens, and components

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router
- **Icons:** Lucide React
- **QR Generation:** `qrcode`

## Project Structure

```text
glyphqr/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/          # GlyphQR logo & brand marks
│   │   ├── layout/         # Navbar, Footer, AppLayout
│   │   └── ui/             # Button, Input, Card, Badge, Container
│   ├── design-system/      # Typed color, typography, spacing, radius & shadow tokens
│   ├── lib/                # Shared utilities
│   ├── pages/              # Route pages
│   ├── router/             # React Router configuration
│   ├── styles/             # Tailwind CSS v4 theme & base styles
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run TypeScript type checks
npm run typecheck

# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

## License

GlyphQR is open-source software licensed under the [MIT License](./LICENSE).
