# Midnight Navy · Frosted Glassmorphism UI (`v2027.3`)

A crisp, production-ready **Glassmorphism + Frosted UI** design system built for real productivity web apps — featuring **low monochrome Convex Squircle refraction** (zero rainbow chromatic aberration), **paper-thin `1px` specular rims**, **strict concentric corner parity**, **bilateral symmetry**, **working zero-build HTML demos**, an **automated static conformance linter**, and a **reusable Antigravity LLM adherence skill**.

---

## Why We Built This (The Impetus)

Modern "Liquid Glass" demos look dramatic in isolated marketing videos, yet repeatedly break down in real day-to-day SaaS workspaces:
- **Heavy stepped bevels & double picture-frame borders** add visual noise around every toolbar.
- **High-scale RGB chromatic aberration** creates color fringing that degrades reading comfort and makes UI chrome look artificial.
- **Glass-on-glass layering** blurs photography, calendars, and financial numbers underneath translucent cards, hurting color accuracy and eye comfort.
- **Mismatched geometry** (such as placing `9999px` pill switches inside rectangular `14px` docks, mixing uneven card heights, or leaving `overflow: hidden` breaking sticky sidebars and creating pointed corners at narrow widths) immediately ruins perceived polish.
- **AI coding assistants drift easily** when handed only static Figma screenshots — because Figma cannot represent CSS `mask-composite: exclude` specular rims, SVG `<feDisplacementMap>` refraction math, chained `backdrop-filter` pipelines, or `prefers-reduced-transparency` fallbacks.

**Midnight Frosted UI** solves all five problems with a single code-first system:
1. **Three-Layer Material Separation (`translucency = wayfinding`):** Deep **Midnight Navy** outer stage (`#051122 → #091d38`) + **Frosted Alabaster Chrome** for navigation/docks + **100% Solid `#ffffff` Content Plane** (`SOLID CONTENT`) so photography and text stay razor-sharp.
2. **Low Monochrome Convex Squircle Refraction:** Uses [`kube.io`'s Convex Squircle height profile](https://kube.io/blog/liquid-glass-css-svg/) ($y = (1 - (1 - x)^4)^{1/4}$) and [`nikdelvin/liquid-glass`'s chained blur pipeline](https://github.com/nikdelvin/liquid-glass) (`blur(2px) → displace(6–8px) → blur(18–24px)`) with **zero color-changing RGB aberration**.
3. **Law of Concentric Corner Parity:** Nested elements ALWAYS match their parent's corner family — **Family A Architectural** (`14px → 10px → 8px → 7px → 5px`) OR **Family B Capsule-in-Capsule** (`9999px` floating dock → `9999px` pill tracks → `9999px` active thumbs & dock CTAs).
4. **Strict Bilateral Symmetry & Uniformity:** Equal-track card grids (`repeat(N, minmax(0, 1fr))`), equal row heights (`align-items: stretch`), `padding-left === padding-right`, uniform sibling toolbar control heights, and mathematically centered docks/modals.
5. **Executable Conformance Linter + Reusable LLM Skill:** Ships a zero-dependency 12-rule CLI linter (`bin/audit-design-system.mjs`) and an Antigravity adherence skill (`skill/frosted-ui-adherence/`) that checks compliance continuously after every file edit.

---

## Screenshots (`2×` Retina)

### 1. Frosted Alabaster Chrome + Solid Content Workspace (Desktop `1440×900`)
![Desktop Frosted Alabaster Chrome Workspace](./assets/screenshots/desktop-frosted-chrome.png)

### 2. Optional Midnight Navy Smoked Rail + High-Legibility Capsule Dock Over Scrolled Photos
![Midnight Navy Smoked Rail and Floating Capsule Dock](./assets/screenshots/desktop-navy-rail.png)

### 3. Responsive Narrow Viewport (`900×800`) — Zero Pointed Corners (`overflow: clip`)
![Responsive Narrow Sidepane View](./assets/screenshots/narrow-responsive.png)

### 4. Interactive Components, Optics & Bilateral Symmetry Lab (`index.html`)
![Interactive Components and Symmetry Lab](./assets/screenshots/components-lab.png)

---

## Working Interactive HTML Demos (Zero Build Step)

Clone this repo and open either HTML file directly in Chrome/Safari/Edge (or serve with `npx serve .`):

| File | What You Can Try Live |
|---|---|
| [`index.html`](./index.html) | **Interactive Components, Optics & Symmetry Lab** — toggle **Low Monochrome Refraction vs Pure Frost**, switch **Frost vs Midnight Navy Rail**, inspect **Family A vs Family B Concentric Parity**, test **equal-height symmetrical grids**, **uniform 40px forms**, **4px open-rail accordions**, and **centered 14px modals**. |
| [`demos/scheduler-workspace.html`](./demos/scheduler-workspace.html) | **Full Working Social Media Scheduler App** — multi-page workspace (`Scheduler`, `Pinterest Studio`, `Analytics`, `Inbox`), live channel filters, photo queue & 3-week visual calendar, concentric `9999px` floating capsule dock, and frosted royal-navy CTAs. |

---

## Quick Start (CSS + Optional JS Refraction Engine)

```html
<link rel="stylesheet" href="./src/midnight-frosted.css" />

<div class="mf-stage" data-chrome="light">
  <div class="mf-shell">
    <aside class="mf-sidebar">...</aside>
    <div class="mf-workspace-col">
      <header class="mf-topbar">
        <h1>Workspace</h1>
        <div class="mf-toolbar-group">
          <button class="mf-btn mf-btn-primary">Publish Now</button>
          <button class="mf-btn mf-btn-frosted">Schedule Post</button>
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
      <button class="mf-btn mf-btn-primary">+ New Post</button>
    </div>
  </div>
</div>

<script type="module">
  import { initFrostedRefraction } from './src/convex-squircle-refract.js';
  initFrostedRefraction({ mode: 'low' });
</script>
```

---

## Automated Design-System Conformance Linter

Zero external dependencies (`Node >= 20`):

```bash
# Run built-in 14-assertion self-test + strict audit of this repo
npm test

# Audit any external app's changed files in strict v2027.3 mode
node ./bin/audit-design-system.mjs --strict /path/to/your-app/src
```

Catches 12 violation classes automatically:
1. `LEGACY_HEX_ZERO` (banned legacy indigo/coral/terracotta/cream hexes)
2. `NO_PASTEL_OR_NEON_ON_FROSTED` (bans pastel sky outer canvases & neon cyan CTAs)
3. `NO_RGB_CHROMATIC_ABERRATION` (rejects `<feColorMatrix>` rainbow RGB splitting)
4. `LOW_REFRACTION_SCALE_CAP` (caps monochrome `<feDisplacementMap>` at `<= 10px`)
5. `NO_THICK_GLASS_BEVEL` (forbids `> 2px` glass borders)
6. `NO_OVERFLOW_HIDDEN_ON_SHELL` (enforces `overflow: clip` on frosted app shells)
7. `CONCENTRIC_DOCK_PARITY` (enforces `9999px` capsule parity on floating docks)
8. `CANONICAL_RADIUS_SCALE` (enforces `{0, 5, 7, 8, 10, 13, 14, 999, 9999}` in `--strict` mode)
9. `SYMMETRIC_HORIZONTAL_PADDING` (enforces `padding-left === padding-right` on cards/modals/docks/buttons)
10. `NO_UNEQUAL_CARD_GRID_TRACKS` (enforces equal fractional tracks in card grids)
11. `NO_HARDCODED_DOCK_LEFT_OFFSET` (forbids eyeballed pixel `left:` on floating docks)
12. `REDUCED_TRANSPARENCY_REQUIRED` / `REDUCED_MOTION_REQUIRED` / `NO_INLINE_MIN_HEIGHT_OVERRIDE`

---

## Using With Antigravity (`frosted-ui-adherence` Skill)

Install the bundled Antigravity skill globally once:

```bash
mkdir -p ~/.gemini/config/skills
cp -R ./skill/frosted-ui-adherence ~/.gemini/config/skills/frosted-ui-adherence
```

Then in **any** project, ask Antigravity:
> *"Use `frosted-ui-adherence` with `https://github.com/wildwoodai/midnight-frosted-ui` to implement this page."*

*(Figma is completely optional — if you also supply a Figma link, the skill extracts screen layout hierarchy while strictly enforcing this repo's CSS/SVG optics, bilateral symmetry, and continuous linting.)*

---

## Deep Documentation
- [Advanced CSS, Transparency & Optical Architecture](./docs/OPTICS_AND_CSS_ARCHITECTURE.md)
- [Uniformity, Bilateral Symmetry & Concentric Corner Parity](./docs/UNIFORMITY_AND_SYMMETRY.md)
- [LLM & Antigravity Adherence Guide](./docs/LLM_ADHERENCE_GUIDE.md)
- [Machine-Readable Tokens JSON](./tokens/tokens.json)

## License
[MIT](./LICENSE) — free to use, modify, and ship commercially or open source.
