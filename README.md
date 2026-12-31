# GlyphQR

**Create. Customize. Connect.**

GlyphQR is a free, open-source, privacy-first QR Code Generator and Customization Studio built to run **100% locally in your browser**—with zero accounts, zero tracking, zero watermarks, and no backend or paid APIs.

- **Repository:** [github.com/thebiodundev/glyphqr](https://github.com/thebiodundev/glyphqr)
- **License:** [MIT](./LICENSE)
- **Live Production URL:** Pending Vercel GitHub deployment (will be added once live and verified)

---

## Feature Overview

### 1. Seven Functional QR Code Types
- **Website / URL** — Domain validation with automatic `https://` prepending.
- **Plain Text** — Multiline UTF-8 text with ECC-H capacity validation.
- **Wi-Fi** — SSID, WPA/WPA2, WEP, or Open (`nopass`), hidden network toggle, and spec-compliant escaping (`\ ; , : "`).
- **Email** — Validated `mailto:` links with URL-encoded subject and body.
- **Phone Number** — Sanitized `tel:` direct-dial QR payloads.
- **SMS** — Cross-platform `SMSTO:` payloads with optional pre-filled message.
- **Location** — Validated decimal latitude (`-90` to `90`) and longitude (`-180` to `180`) `geo:` coordinates.

### 2. GlyphQR Customization Studio
- **Colors & Contrast Guardrails:** 8 curated high-contrast presets (*Classic Black*, *Midnight*, *Royal Purple*, *Ocean Blue*, *Emerald*, *Sunset*, *Rose*, *Minimal Light*), independent pickers & validated hex inputs for foreground, background, corner squares, and corner dots, plus real-time WCAG contrast warnings.
- **Dot Patterns:** All 6 `qr-code-styling` patterns (*Square*, *Dots*, *Rounded*, *Extra-rounded*, *Classy*, *Classy-rounded*).
- **Corners & Eyes:** Customizable corner square and corner dot geometry and colors.
- **Local Logo Integration:** Browser-only PNG, JPG, JPEG, and WebP upload (up to 2 MB) with safe size slider (`18%–36%`), optional local white backing plate, automatic object URL cleanup, and High error correction (`Level H`).
- **QR Frames:** 5 presets (*No Frame*, *Scan Me*, *Scan to Connect*, *Open Link*, *Custom Label*) with editable labels rendered cleanly outside the QR quiet zone.

### 3. Download & Export Studio
All exports execute locally in your browser with full fidelity to colors, patterns, corners, embedded logos, quiet zone, and active frames:

| Format | Type | Best For |
| --- | --- | --- |
| **PNG** (`.png`) | Lossless Raster | Web embeds, decks, apps, and crisp digital sharing |
| **SVG** (`.svg`) | Scalable Vector | Figma, Adobe Illustrator, and large-format print |
| **JPEG** (`.jpg`) | Compact Raster | Lightweight sharing on a guaranteed solid background (95% quality) |

- **Raster Resolution Presets (PNG & JPEG):** Standard (`1000 px`), High Resolution (`2000 px`), and Print Quality (`3200 px`).
- **Honest Format Notes:** Uploaded raster logos are embedded as self-contained base64 data URIs inside `.svg` exports so files open cleanly offline; JPEG exports composite onto a solid background since JPEG has no alpha channel; framed SVG labels use `Inter` with system sans-serif fallbacks.

### 4. Persistent Saved QR Code Library (`/library`)
- **IndexedDB Storage:** Saves complete QR configurations—inputs, payload, styling, frames, compressed `256×256` thumbnails, and serialized logo data—locally in your browser (`glyphqr-library-db`).
- **Library Management:** Search by name or content, filter across all 7 QR types, sort by newest, oldest, recently updated, or alphabetical name, reopen & edit without creating duplicates, save alternate designs (`Save as New`), duplicate, rename inline, quick-export (PNG/SVG/JPEG), and delete with confirmation.
- **Storage Limitations:** Saved QR codes are scoped to the current browser profile and device; clearing site data or closing private/incognito sessions removes local records.

### 5. Accessibility & Performance
- Route-level code splitting via `React.lazy` + `<Suspense>`
- WCAG AA contrast neutral typography, skip-to-main-content link, full keyboard navigation, `prefers-reduced-motion` support, and route-scoped `ErrorBoundary`

---

## Tech Stack

- **Framework:** React 19 + TypeScript (strict mode)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router
- **Icons:** Lucide React
- **QR Engines:** `qr-code-styling` & `qrcode`
- **Local Persistence:** Browser IndexedDB

---

## Project Structure

```text
glyphqr/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── brand/          # GlyphQR logo & GitHub mark
│   │   ├── generator/      # Two-panel workspace, 7 forms, studio controls, save, preview & export
│   │   ├── landing/        # Landing page sections & interactive hero QR preview
│   │   ├── layout/         # Navbar, Footer, AppLayout (skip link, SEO titles, ErrorBoundary)
│   │   ├── library/        # Saved QR cards & search/filter/sort toolbar
│   │   └── ui/             # Button, Input, Textarea, Card, Badge, Container, ErrorBoundary
│   ├── design-system/      # Typed color, typography, spacing, radius & shadow tokens
│   ├── features/
│   │   └── qr/             # QR types, payloads, validation, customization, export & IndexedDB storage
│   ├── lib/                # Shared utilities
│   ├── pages/              # HomePage, GeneratePage, LibraryPage, NotFoundPage
│   ├── router/             # Lazy-loaded React Router configuration
│   ├── styles/             # Tailwind CSS v4 theme, tokens & reduced-motion base styles
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Getting Started

### Prerequisites
- Node.js 20+ and npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/thebiodundev/glyphqr.git
cd glyphqr

# Install dependencies from lockfile
npm ci

# Start the development server
npm run dev
```

### Build & Verification Commands

```bash
# Run strict TypeScript type checking
npm run typecheck

# Create an optimized production build in dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment on Vercel

GlyphQR is pre-configured for zero-config static SPA deployment on Vercel via [vercel.json](./vercel.json):

- **Framework Preset:** Vite
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Production Branch:** `main`
- **SPA Routing:** Rewrites all non-asset routes (`/`, `/generate`, `/library`, and unknown paths) to `/index.html` so direct navigation, browser refreshes, and the in-app 404 page all work reliably.

### Continuous Deployment Setup
1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the GitHub repository **`thebiodundev/glyphqr`**.
3. Confirm the detected settings (`Vite`, `npm ci`, `npm run build`, `dist`) and set the production branch to **`main`**.
4. Click **Deploy**. Every subsequent push to `main` automatically deploys to production, and pull requests generate preview deployments.

---

## Contributing & License

Contributions, bug reports, and feature ideas are welcome—feel free to open an issue or pull request at [github.com/thebiodundev/glyphqr](https://github.com/thebiodundev/glyphqr).

GlyphQR is open-source software licensed under the [MIT License](./LICENSE).
