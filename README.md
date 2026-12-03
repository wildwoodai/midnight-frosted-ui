# Midnight Navy · Frosted Glassmorphism UI (`v2027.3`)

[![License: MIT](https://img.shields.io/badge/License-MIT-1f5698.svg)](./LICENSE)
[![Live Demos](https://img.shields.io/badge/Live%20Demos-GitHub%20Pages-091d38.svg)](https://wildwoodai.github.io/midnight-frosted-ui/)

A crisp, production-ready **Glassmorphism + Frosted UI** open-source design system for both **public websites** and **productivity web applications** — featuring **low monochrome Convex Squircle refraction** (zero rainbow RGB chromatic aberration), **paper-thin `1px` specular rims**, **strict concentric corner parity**, **bilateral symmetry**, **working zero-build interactive HTML demos**, a **zero-dependency conformance linter**, and a **reusable LLM adherence skill**.

> **Try It Live Right Now (Zero Build Step):**
> - **[Interactive Website Landing Demo](./demos/website-landing.html)** ([Live](https://wildwoodai.github.io/midnight-frosted-ui/demos/website-landing.html)) — How to apply Midnight Frosted UI to any marketing, SaaS, or product website.
> - **[Interactive Web App Workspace Demo](./demos/scheduler-workspace.html)** ([Live](https://wildwoodai.github.io/midnight-frosted-ui/demos/scheduler-workspace.html)) — Full multi-view web application with Frost/Navy rail toggle, solid content pane, and floating capsule dock.
> - **[Interactive Components, Optics & Symmetry Lab](./index.html)** ([Live](https://wildwoodai.github.io/midnight-frosted-ui/)) — Test low refraction vs. pure frost, concentric corners, equal-height grids, forms, accordions, and modals live.

---

## Inspirations, Companies & People Behind This Design System

Midnight Frosted UI did not appear out of thin air — it synthesizes ideas from several companies, designers, and open-source engineers whose work pushed glass and frosted interfaces forward, while intentionally toning down heavy "Liquid Glass" effects so real users can read and work comfortably all day.

| Inspiration / Creator | What Inspired Us | How Midnight Frosted UI Adapts It |
|---|---|---|
| **Apple** *(iOS, macOS & visionOS Human Interface Guidelines)* | The foundational principle that **translucency is for wayfinding chrome** (sidebars, headers, floating docks) while **reading and work surfaces stay crisp and solid**, along with concentric nested corner geometry ($R_{\text{outer}} = R_{\text{inner}} + P$) and first-class `prefers-reduced-transparency` / `prefers-reduced-motion` accessibility. | Enforces a strict **three-layer stack**: Deep Midnight Navy outer stage → Frosted Alabaster chrome (or optional Smoked Navy rail) → **100% solid `#ffffff` content plane**. |
| **[kube.io](https://kube.io/blog/liquid-glass-css-svg/)** *("Liquid Glass in the Browser: Refraction with CSS and SVG")* | Mathematical surface-height modeling using the **Convex Squircle** function $y = (1 - (1 - x)^4)^{1/4}$ and signed-distance-field (SDF) normal maps to generate real SVG `<feDisplacementMap>` optical refraction in the browser with a smooth flat center and zero inner crease lines. | Implements `src/convex-squircle-refract.js` directly from the Convex Squircle height profile so pill tracks and floating docks bend light gently along their outer rim without distorting text inside. |
| **[Nikita Delvin (`nikdelvin/liquid-glass`)](https://github.com/nikdelvin/liquid-glass)** | The chained CSS + SVG optical filter technique (`blur(2px) → feDisplacementMap → blur(18–24px)`) that eliminates harsh pixel stair-stepping and gives web glass an organic, frosted optical feel. | Keeps the chained blur pipeline, but deliberately strips out color-shifting RGB channel splitting (`<feColorMatrix>`) and caps displacement at **6–8px monochrome** (`Low Refraction`), paired with an instant **Pure Frost** mode. |
| **[Master.dev](https://blog.master.dev/liquid-glass-on-the-web/)** *("Liquid Glass on the Web")* | Practical engineering analysis of how SVG `backdrop-filter` behaves across Chromium, Safari, and Firefox, plus compositing performance limits and safe cross-browser fallbacks. | Ships automatic graceful degradation: Chromium gets subtle monochrome Convex Squircle refraction; Safari & Firefox receive crisp `-webkit-backdrop-filter: blur(...) saturate(140%)`; reduced-transparency users receive opaque high-contrast surfaces. |
| **Glassmorphism & Frosted UI Pioneers** *(including Michal Malewicz / Hype4 and modern spatial UI designers)* | Atmospheric depth over dark backdrops, subtle translucent borders, and visual calm across multi-panel layouts. | Replaces washed-out pastel backgrounds, noisy film grain, and thick bulbous bevels with a rich **Midnight Navy stage (`#051122 → #091d38`)**, **paper-thin `1px` diagonal specular rims** (`mask-composite: exclude`), **WCAG AAA ink (`#08182e`, 16.8:1)**, and machine-checked **bilateral symmetry**. |

---

## Why We Built This (The Impetus)

Many viral "Liquid Glass" experiments look eye-catching in isolation, yet quickly break down on real websites and SaaS products:
- **Heavy stepped bevels & double picture-frame borders** clutter toolbars and distract from content.
- **High-scale RGB chromatic aberration** creates rainbow edge fringing that causes eye fatigue.
- **Glass-on-glass layering** drops text and photography directly over blurry gradients, ruining legibility and color accuracy.
- **Mismatched corner geometry & uneven grids** (putting `9999px` pill switches inside `12px` rectangular bars, leaving uneven card heights, or using `overflow: hidden` that breaks sticky sidebars and creates pointed corners on smaller screens) immediately undermine perceived craft.
- **AI coding assistants drift easily** when given only static mockups — because static design files cannot express `mask-composite: exclude` rims, SVG `<feDisplacementMap>` math, `overflow: clip` corner preservation, or `prefers-reduced-transparency` fallbacks.

**Midnight Frosted UI** packages the complete visual grammar, optical code, interactive website + app examples, and automated static linter into one drop-in MIT repository.

---

## Screenshots (`2×` Retina)

All screenshots below are captured directly from the brand-neutral interactive HTML demos in this repo (zero proprietary logos).

### 1. Website Landing Page Demo — Frosted Frames + Solid White Content Sheets (`1440×900`)
![Website Landing Page Desktop Hero](./assets/screenshots/website-landing-desktop.png)

### 2. Website Landing Page — Smoked Midnight Navy Anchor Band & Comparison Table (`1440×900`)
![Website Landing Page Smoked Midnight Navy Section](./assets/screenshots/website-landing-dark-band.png)

### 3. Website Landing Page — Responsive Mobile Collapse (`390×844`, `0px` Overflow)
![Website Landing Page Mobile](./assets/screenshots/website-landing-mobile.png)

### 4. Web App Workspace — Default Frosted Alabaster Chrome + Floating Capsule Dock (`1440×900`)
![Desktop Frosted Alabaster Chrome Workspace](./assets/screenshots/desktop-frosted-chrome.png)

### 5. Web App Workspace — Optional Midnight Navy Smoked Rail (`1440×900`)
![Midnight Navy Smoked Rail Workspace](./assets/screenshots/desktop-navy-rail.png)

### 6. Responsive Narrow Viewport (`900×800`) — Zero Pointed Upper-Left Corners (`overflow: clip`)
![Responsive Narrow Sidepane View](./assets/screenshots/narrow-responsive.png)

### 7. Interactive Component, Optics & Symmetry Lab (`index.html`)
![Interactive Components and Symmetry Lab](./assets/screenshots/components-lab.png)

---

## Interactive HTML Demos (Zero Build Step)

Clone the repo and open any file directly in Chrome, Safari, or Edge — or serve locally with `npx serve .` — or explore them live on GitHub Pages:

| Demo | Live Link | What You Can Try |
|---|---|---|
| [`demos/website-landing.html`](./demos/website-landing.html) | [Open Live Website Demo](https://wildwoodai.github.io/midnight-frosted-ui/demos/website-landing.html) | Complete product website template: sticky Frosted Alabaster header with concentric `9999px` nav pill track, `14px` frosted frames around `10px` solid white sheets, interactive hero preview region toggle, Smoked Midnight Navy comparison band, live **Monthly / Annual** pricing toggle, `4px` open-rail FAQ accordions, and a live **Low Refraction / Pure Frost / Solid Fallback** bottom dock. |
| [`demos/scheduler-workspace.html`](./demos/scheduler-workspace.html) | [Open Live Web App Demo](https://wildwoodai.github.io/midnight-frosted-ui/demos/scheduler-workspace.html) | Multi-page productivity app (*Lumen Workspace*): toggle **Frosted Alabaster vs. Midnight Navy Rail**, switch **Low Refraction vs. Pure Frost**, filter queues & visual calendar, and open centered `14px` modals. |
| [`index.html`](./index.html) | [Open Live Component Lab](https://wildwoodai.github.io/midnight-frosted-ui/) | Hands-on showcase of the palette, **Family A (Architectural) vs. Family B (Capsule `9999px`) Concentric Corner Parity**, equal-height symmetrical grids, uniform `40px` forms, accordions, and modals. |

---

## How to Use Midnight Frosted UI on Your Website

### Pattern A · Public Websites & Landing Pages

Drop `src/midnight-frosted.css` and `src/convex-squircle-refract.js` into any HTML, Next.js, Astro, React, or Vue site:

```html
<link rel="stylesheet" href="./src/midnight-frosted.css" />

<!-- 1. Sticky Frosted Alabaster Header with Concentric 9999px Nav Track -->
<header class="site-header">
  <a href="/" class="site-brand">Your Brand</a>
  <nav class="mf-pill-track" data-soft-refract="true" data-radius="9999" data-disp="6" data-blur="18">
    <a href="#features" class="mf-pill-item" data-active="true">Features</a>
    <a href="#pricing" class="mf-pill-item">Pricing</a>
    <a href="#faq" class="mf-pill-item">FAQ</a>
  </nav>
  <a href="#start" class="mf-btn mf-btn-primary">Get Started</a>
</header>

<!-- 2. Frosted Alabaster 14px Frame -> 100% Solid #ffffff 10px Content Sheet -->
<section class="site-band">
  <div class="site-frosted-frame">
    <div class="site-sheet">
      <h1>Atmospheric glass chrome. Razor-sharp readability.</h1>
      <div class="mf-card-grid-3">
        <article class="mf-card">...</article>
        <article class="mf-card">...</article>
        <article class="mf-card">...</article>
      </div>
    </div>
  </div>
</section>

<!-- 3. Optional Low Monochrome Convex Squircle Refraction -->
<script type="module">
  import { initFrostedRefraction } from './src/convex-squircle-refract.js';
  initFrostedRefraction({ mode: 'low' }); // 'low' | 'off'
</script>
```

See [`demos/website-landing.html`](./demos/website-landing.html) for the full, copy-ready website template including Smoked Midnight Navy anchor sections, interactive pricing toggles, and `prefers-reduced-transparency` fallbacks.

### Pattern B · Web Applications & Dashboards

```html
<div class="mf-stage" data-chrome="light">
  <div class="mf-shell">
    <aside class="mf-sidebar">...</aside>
    <div class="mf-workspace-col">
      <header class="mf-topbar">
        <h1>Workspace</h1>
        <div class="mf-toolbar-group">
          <button class="mf-btn mf-btn-primary">Publish Now</button>
          <button class="mf-btn mf-btn-frosted">Schedule</button>
        </div>
      </header>
      <div class="mf-content-moat">
        <main class="mf-content-pane">
          <div class="mf-card-grid-3">...</div>
        </main>
      </div>
    </div>
  </div>

  <!-- Concentric 9999px Floating Capsule Dock -->
  <div class="mf-floating-dock-wrap">
    <div class="mf-floating-dock" data-soft-refract="true" data-radius="9999" data-disp="7" data-blur="20">
      <div class="mf-pill-track">
        <button class="mf-pill-item" data-active="true">Low Refraction</button>
        <button class="mf-pill-item" data-active="false">Pure Frost</button>
      </div>
      <div class="mf-dock-divider"></div>
      <button class="mf-btn mf-btn-primary">+ New Item</button>
    </div>
  </div>
</div>
```

---

## Automated Design-System Conformance Linter

Zero external dependencies (`Node >= 20`):

```bash
# Run built-in 14-assertion self-test + strict audit of this repo
npm test

# Audit any project's CSS, HTML, or TSX files in strict v2027.3 mode
node ./bin/audit-design-system.mjs --strict /path/to/your-site/src
```

Automatically checks 12 rule families:
1. `LEGACY_HEX_ZERO` — blocks off-palette legacy hexes
2. `NO_PASTEL_OR_NEON_ON_FROSTED` — bans pastel baby-blue outer backdrops & neon cyan CTAs
3. `NO_RGB_CHROMATIC_ABERRATION` — rejects `<feColorMatrix>` rainbow RGB channel splitting
4. `LOW_REFRACTION_SCALE_CAP` — caps monochrome `<feDisplacementMap>` at `<= 10px`
5. `NO_THICK_GLASS_BEVEL` — forbids `> 2px` glass bevel borders
6. `NO_OVERFLOW_HIDDEN_ON_SHELL` — enforces `overflow: clip` on frosted app shells
7. `CONCENTRIC_DOCK_PARITY` — enforces `9999px` capsule parity on floating docks
8. `CANONICAL_RADIUS_SCALE` — enforces `{0, 5, 7, 8, 10, 13, 14, 999, 9999}` in `--strict` mode
9. `SYMMETRIC_HORIZONTAL_PADDING` — enforces `padding-left === padding-right` on cards, modals, docks & buttons
10. `NO_UNEQUAL_CARD_GRID_TRACKS` — enforces equal fractional tracks in multi-column card grids
11. `NO_HARDCODED_DOCK_LEFT_OFFSET` — forbids eyeballed pixel `left:` on floating docks
12. `REDUCED_TRANSPARENCY_REQUIRED` / `REDUCED_MOTION_REQUIRED` / `NO_INLINE_MIN_HEIGHT_OVERRIDE`

---

## Using With AI Coding Agents (`frosted-ui-adherence` Skill)

Install the bundled skill once:

```bash
mkdir -p ~/.gemini/config/skills
cp -R ./skill/frosted-ui-adherence ~/.gemini/config/skills/frosted-ui-adherence
```

Then ask your agent in any project:
> *"Use `frosted-ui-adherence` with `https://github.com/wildwoodai/midnight-frosted-ui` to implement this website or app screen."*

---

## Deep Documentation
- [Advanced CSS, Transparency & Optical Architecture](./docs/OPTICS_AND_CSS_ARCHITECTURE.md)
- [Uniformity, Bilateral Symmetry & Concentric Corner Parity](./docs/UNIFORMITY_AND_SYMMETRY.md)
- [LLM Adherence Guide](./docs/LLM_ADHERENCE_GUIDE.md)
- [Machine-Readable Design Tokens JSON](./tokens/tokens.json)

## License
[MIT](./LICENSE) — free to use, modify, and ship in personal, commercial, and open-source projects.
