# GlyphQR

**Create. Customize. Connect.**

GlyphQR is a premium, free, and open-source QR Code Generator web application built entirely on the client side with zero tracking, no paid APIs, and a refined SaaS interface inspired by Linear, Stripe, and Raycast.

## Current Status — Stage 7: Polish, Accessibility & Performance QA

- **Stage 1 (Complete):** React + Vite + TypeScript foundation, Tailwind CSS v4 theme & typed design tokens, reusable UI components (`Button`, `Input`, `Textarea`, `Card`, `Badge`, `Container`, `ErrorBoundary`), responsive layout, Lucide icons, and React Router setup.
- **Stage 2 (Complete):** Production landing page featuring sticky navigation, hero with live scannable vector QR preview, trust strip, 6-card features showcase, 3-step workflow, open-source inspection section, final CTA, and footer.
- **Stage 3 (Complete):** Two-panel interactive QR Code Generator workspace supporting 7 QR types (Website/URL, Plain Text, Wi-Fi, Email, Phone Number, SMS, Location) with real-time client-side ECC-H generation, input validation, payload copy, and regenerate controls.
- **Stage 4 (Complete):** Full GlyphQR Customization Studio powered by `qr-code-styling` with 8 curated color presets, custom hex color pickers & contrast checker, 6 dot patterns, corner square & dot customization, local-only logo upload (PNG/JPG/WebP, 2 MB cap, resizing, white backing plate), 5 frame presets with editable labels, scannability warnings, and granular reset controls.
- **Stage 5 (Complete):** Local browser-based Download & Export Studio supporting PNG, SVG, and JPEG exports with full fidelity to colors, patterns, corners, embedded logos, and frames, plus resolution presets up to 3200px and editable smart filenames.
- **Stage 6 (Complete):** Persistent local **My QR Library** (`/library`) backed by IndexedDB, preserving full QR inputs, customization, embedded logos, frames, and compressed preview thumbnails—with search, 7-type filtering, sorting, edit/update, duplicate, rename, confirmed delete, and quick exports.
- **Stage 7 (Complete):** Route-level code splitting, memoized logo composition, 256px IndexedDB thumbnail compression, WCAG AA muted ink contrast, skip-to-content navigation, `prefers-reduced-motion` support, route-scoped `ErrorBoundary`, dynamic per-route SEO titles/descriptions, and 5-viewport responsive QA (`1440px` down to `360px`).

## Download & Export Studio

All QR exports run **100% locally in your browser** using `qr-code-styling` and standard browser Canvas/SVG APIs—no payloads, logos, or exported images are ever uploaded to a server.

### Supported Export Formats

| Format | Type | Best For |
| --- | --- | --- |
| **PNG** (`.png`) | Lossless Raster | Web embeds, presentations, mobile sharing, and crisp digital assets |
| **SVG** (`.svg`) | Scalable Vector | Figma, Adobe Illustrator, print workflows, and infinite scaling |
| **JPEG** (`.jpg`) | Compact Raster | Lightweight photo-friendly sharing with a solid background (95% quality) |

### Raster Resolution Presets (PNG & JPEG)

- **Standard (`1000 px`):** Fast sharing, messaging, and standard web usage.
- **High Resolution (`2000 px`):** Retina displays, decks, flyers, and crisp digital prints.
- **Print Quality (`3200 px`):** Posters, packaging, signage, and large-format printing.

### Format Notes & Honest Limitations

- **Full Customization Fidelity:** Every exported PNG, SVG, and JPEG includes your active colors, dot pattern, corner styles, uploaded logo (including size and optional white backing plate), quiet zone, and selected QR frame + custom label.
- **SVG Logo Embedding:** Uploaded raster logos (PNG/JPG/WebP) are automatically converted and embedded as self-contained base64 data URIs inside the downloaded `.svg` so the file opens cleanly offline and in design tools. Because the logo itself originates from a raster image, scaling an SVG with a raster logo infinitely will keep QR modules vector-sharp while the embedded logo retains its source resolution.
- **JPEG Transparency:** JPEG does not support alpha transparency; GlyphQR automatically composites JPEG exports onto a clean solid background (your selected QR background or `#FFFFFF` for framed cards) so transparent edges never render black.
- **SVG Frame Fonts:** Framed SVG exports reference `Inter` with standard system sans-serif fallbacks (`-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif`) for label typography when opened outside the browser.

## Saved QR Code Library (Local Persistence)

GlyphQR includes a client-side **My QR Library** (`/library`) so you can save, organize, reopen, and export your QR designs without creating an account or sending data to a server.

### How Persistence Works

- **IndexedDB Storage:** Saved QR codes are stored locally in your browser's IndexedDB (`glyphqr-library-db`). Unlike `localStorage`'s ~5 MB ceiling, IndexedDB reliably stores complete QR configurations—including original form fields, custom colors, dot patterns, corner styles, frame settings, preview thumbnails, and embedded uploaded logos (serialized as persistent data URIs).
- **Data Integrity:** Every stored record carries a unique ID, schema version, creation timestamp, and last-updated timestamp. On load, GlyphQR validates and sanitizes every record with backward-compatible defaults and safely skips corrupted entries without crashing.

### Managing Saved QR Codes

- **Save & Update:** Save new designs directly from `/generate`, update an existing record in place without creating duplicates, or use **Save as New** to keep alternate visual designs for the same QR content.
- **Search, Filter & Sort:** Filter by any of the 7 QR types, search across saved names and encoded payloads, and sort by newest, oldest, recently updated, or alphabetical name.
- **Card Actions:** Reopen any saved QR in `/generate?edit=<id>` with all original content and styling restored, quick-download in PNG, SVG, or JPEG via the Stage 5 export engine, duplicate into an independent copy, rename inline, or delete with explicit confirmation.

### Browser Storage Limitations

- **Device & Browser Scoped:** Because GlyphQR has no backend or cloud sync, saved QR codes live exclusively in the browser profile on the current device.
- **Clearing Site Data / Private Windows:** Clearing browser site data (or closing an incognito/private session) removes locally stored IndexedDB records.
- **Storage Quota:** Very large libraries with many uploaded logo images may eventually reach your browser's origin quota; GlyphQR catches `QuotaExceededError` gracefully and prompts you to remove older items or use smaller logo files.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router
- **Icons:** Lucide React
- **QR Engines:** `qr-code-styling` & `qrcode`

## Project Structure

```text
glyphqr/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/          # GlyphQR logo & GitHub mark
│   │   ├── generator/      # Two-panel workspace, forms, studio controls, save, preview & export
│   │   ├── landing/        # Landing page sections & hero QR preview
│   │   ├── layout/         # Navbar, Footer, AppLayout
│   │   ├── library/        # Saved QR cards, search/filter/sort toolbar
│   │   └── ui/             # Button, Input, Textarea, Card, Badge, Container
│   ├── design-system/      # Typed color, typography, spacing, radius & shadow tokens
│   ├── features/
│   │   └── qr/             # QR types, payloads, validation, customization, export & IndexedDB storage
│   ├── lib/                # Shared utilities
│   ├── pages/              # HomePage, GeneratePage, LibraryPage, NotFoundPage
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
