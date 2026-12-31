# GlyphQR

**Create. Customize. Connect.**

GlyphQR is a premium, free, and open-source QR Code Generator web application built entirely on the client side with zero tracking, no paid APIs, and a refined SaaS interface inspired by Linear, Stripe, and Raycast.

## Current Status — Stage 3: Interactive QR Generator Workspace

- **Stage 1 (Complete):** React + Vite + TypeScript foundation, Tailwind CSS v4 theme & typed design tokens, reusable UI components (`Button`, `Input`, `Textarea`, `Card`, `Badge`, `Container`), responsive layout, Lucide icons, and React Router setup.
- **Stage 2 (Complete):** Production landing page featuring sticky navigation, hero with live scannable vector QR preview, trust strip, 6-card features showcase, 3-step workflow, open-source inspection section, final CTA, and footer.
- **Stage 3 (Complete):** Two-panel interactive QR Code Generator workspace supporting 7 QR types (Website/URL, Plain Text, Wi-Fi, Email, Phone Number, SMS, Location) with real-time client-side ECC-H generation, input validation, payload copy, and regenerate controls.
- **Stage 4 (Upcoming):** Visual customization, logo integration, and PNG/SVG export.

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
