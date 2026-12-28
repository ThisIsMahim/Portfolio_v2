# Portfolio v2 — HEMO // ATELIER

Personal portfolio of **C M Mahim Masrafi** — Full Stack Engineer, Founder & CEO of Skybridge Digital, and Visualist — rebuilt from the ground up in **pure [Blood](https://github.com/anomalyco/blood) (`v0.0.25`)** and **[`anomalyco/blood-web`](https://github.com/anomalyco/blood-web)**.

**Zero React. Zero Vite. Zero user-written JavaScript.** Every page is statically pre-rendered by a native Blood SSG binary, hydrated by a shared zero-import `wasm32` multi-island module, and backed by a real-time **WebGL2 viscous fluid blood simulation**.

---

## Highlights

- **Real-Time WebGL2 Fluid Blood Engine (`app/fluid_shaders.blood`, `app/fluid_island.blood`)**
  - 2-pass `BWGL` v1 pipeline driven directly from Blood WASM (`web.GpuBuf` + `blood-gpu.min.js`).
  - Pass 1: `256×256` ping-pong FBO wake advection, curl drift, cursor velocity splats, scroll shear, and click shockwaves.
  - Pass 2: Full-viewport glossy liquid blood shading with 3D surface normals, champagne-gold & arterial-ruby specular highlights, Fresnel rim glow, persona-reactive color grading, and automatic `prefers-reduced-motion` / hidden-tab pausing.
- **Depth-Sandwich Dual-Persona Hero (`app/hero_island.blood`)**
  - Monumental diagonal editorial display typography (`MAHIM` / `MASRAFI`) layered behind transparent cutout portraits with live mouse parallax and persona morphing (`01 // ENGINEER` ↔ `02 // VISUALIST`), plus a mobile segmented switcher.
- **6 Statically Generated Routes (`builder/main.blood`)**
  - `/` — Dual-Persona Blood Fluid Hero, kinetic marquee, Featured Works preview, Darkroom Gallery peek, Dossier manifesto, and closing CTA.
  - `/projects/` — All 8 production projects with live WASM domain filtering (`ALL`, `E-COMMERCE`, `COMMERCIAL`, `SAAS & AI`, `SOCIAL`, `3D & WEBGL`).
  - `/gallery/` — Curated 8-frame museum masonry archive with viewfinder brackets and keyboard-driven Darkroom Lightbox (`←`, `→`, `Esc`).
  - `/about/` — Experience, ventures (`Skybridge Digital`, `Wrist Orbit`, `Flan BD`), education, and capability matrix.
  - `/contact/` — Floating-label concierge form submitting directly to EmailJS via pure Blood `web.Cmds.fetch`, plus one-click email copy and social links.
  - `/404.html` — Tier 0 static page (`0 B` JS).
- **Performance & Deployment**
  - BLAKE3 content-hashed assets, native CSS View Transitions (`@view-transition`), optimized WebP media, and preconfigured `vercel.json` (`application/wasm` MIME headers + immutable `/assets/*` caching).

---

## Architecture & Directory Structure

```text
Portfolio_v2/
├── workspace.blood              # Blood workspace linking blood-web, shared, app, builder
├── vercel.json                  # Static Vercel deployment config + WASM/asset headers
├── .blood-web/                  # Pinned checkout of anomalyco/blood-web
├── scripts/
│   ├── build.ps1                # Full Windows build: check, lint, test, wasm32, SSG -> dist/
│   └── serve.mjs                # Zero-dependency Node static preview server
├── shared/                      # Pure caps: [] data and SSR/hydrated view helpers
│   ├── data.blood               # Projects, gallery frames, experience, ventures, skills, socials
│   ├── chrome.blood             # Floating glass navbar, mobile drawer, monogram, footer
│   └── sections.blood           # Marquee, project cards, home previews, about dossier
├── app/                         # Shared multi-island wasm32 cdylib (target/portfolio.wasm)
│   ├── root.blood               # Multi-island registry (bw_open_entry) + unit tests
│   ├── fluid_shaders.blood      # GLSL ES 3.00 ping-pong simulation & glossy blood shaders
│   ├── fluid_island.blood       # WebGL2 FBO controller & broadcast receiver
│   ├── hero_island.blood        # Dual-persona hero stage & parallax controller
│   ├── projects_island.blood    # Filterable case-study archive
│   ├── gallery_island.blood     # Masonry gallery & keyboard lightbox
│   └── contact_island.blood     # Contact form + EmailJS REST API fetch
├── builder/
│   └── main.blood               # Native SSG binary emitting dist/
├── styles/
│   ├── tokens.css               # Obsidian, Arterial Crimson & Burnished Gold design tokens
│   ├── layout.css               # Grid, floating header, depth-sandwich hero, responsive rules
│   └── motion.css               # Keyframes, View Transitions, reduced-motion overrides
└── public/                      # Optimized WebP portraits, projects, gallery thumbs/full, CV PDF
```

---

## Prerequisites

- **[Blood](https://github.com/anomalyco/blood) `v0.0.25`** on `PATH`
- **LLVM 16+** (`clang`, `lld-link`, `wasm-ld`) — on Windows, set `BLOOD_CC=C:\Program Files\LLVM\bin\clang.exe` if MinGW Clang is also installed
- **Windows Build Tools + Windows SDK** (for building the native `pf_builder.exe` SSG on Windows)
- **Node.js 18+** (only for the local static preview server `scripts/serve.mjs`)

---

## Quick Start

### 1. Build the Entire Site (`dist/`)

```powershell
pwsh -File scripts/build.ps1
```

This runs:
1. `blood check --all-errors`
2. `blood lint`
3. `blood test`
4. `blood build pf_app.root -o target/portfolio.wasm --emit cdylib --target wasm32-unknown-unknown --opt z`
5. `blood build pf_builder.main -o target/pf_builder.exe`
6. `.\target\pf_builder.exe dist`

Optional flags: `-SkipLint`, `-SkipTests`.

### 2. Preview Locally

```powershell
node scripts/serve.mjs dist 4179
```

Then open **http://127.0.0.1:4179/** in your browser.

### 3. Deploy to Vercel

`vercel.json` is already configured with `outputDirectory: "dist"`, `cleanUrls: true`, and proper `application/wasm` headers. Build `dist/` first, then deploy:

```powershell
pwsh -File scripts/build.ps1
npx vercel --prod
```

---

## Customization

- **Projects, Photos, Bio, Experience, Ventures, Skills & EmailJS IDs:** edit `shared/data.blood`
- **Color Palette & Typography:** edit `styles/tokens.css`
- **WebGL2 Fluid Blood Viscosity, Colors & Specular Lighting:** edit `app/fluid_shaders.blood`
- **Routes & SEO Metadata:** edit `builder/main.blood`

After any edit, re-run `pwsh -File scripts/build.ps1` to regenerate `dist/`.

---

## License

© 2026 C M Mahim Masrafi. All rights reserved.
