# Optics, Transparency & Uniformity Technical Reference

Load this reference during Phase 0–4 of `frosted-ui-adherence` to implement every advanced CSS/SVG optical mechanism accurately and verify visual symmetry.

---

## 1. Exact CSS Recipes (What Figma Cannot Represent)

### A. Paper-Thin `1px` Diagonal Specular Rim (`mask-composite: exclude`)
Never use `border: 3px+` or thick double-bevel box shadows. Always apply a `1px` masked rim that inherits the parent's concentric radius:

```css
.frosted-surface {
  position: relative;
  isolation: isolate;
  border: 1px solid rgba(255, 255, 255, 0.52);
}
.frosted-surface::after {
  content: "";
  position: absolute;
  inset: -1px;
  padding: 1px;
  border-radius: inherit;
  pointer-events: none;
  z-index: 6;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.76) 0%,
    rgba(255, 255, 255, 0.14) 42%,
    rgba(255, 255, 255, 0.42) 100%
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
}
```

### B. Low Monochrome Convex Squircle Refraction (ZERO RGB Chromatic Aberration)
- **Height Profile (`kube.io`):** $y(u) = (1 - (1 - u)^4)^{1/4}$ — derivative hits `0` smoothly at the interior boundary (eliminating inner bevel crease lines).
- **Chained Backdrop Pipeline (`nikdelvin/liquid-glass`):**
  ```css
  -webkit-backdrop-filter: blur(20px) saturate(140%) brightness(1.02);
  backdrop-filter: blur(2px) url(#mf-soft-ref-1) blur(20px) saturate(140%) brightness(1.02);
  ```
- **Displacement Map Invariant:** Single monochrome `<feDisplacementMap>` capped at **`6px–8px`** (`scale <= 0.14` in `objectBoundingBox` units). **NEVER** split Red/Green/Blue channels via `<feColorMatrix>`.

### C. Milky Frosted Legibility Cushion (Over Arbitrary Scrolled Media)
- Segmented Pill Track: `linear-gradient(180deg, rgba(255, 255, 255, 0.74), rgba(242, 247, 253, 0.64))`
- Active Pill Thumb: `linear-gradient(180deg, rgba(255, 255, 255, 0.97), rgba(247, 250, 254, 0.92))`
- Floating Capsule Dock: `linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(242, 247, 253, 0.74))`

### D. Zero Pointed Corners + Working Sticky Sidebars
```css
.mf-shell {
  border-radius: 14px;
  overflow: clip; /* NEVER overflow: hidden! */
}
@media (max-width: 1024px) {
  .mf-sidebar { display: none; }
  .mf-topbar { border-radius: 13px 13px 0 0; } /* 14px - 1px border */
}
```

### E. Mandatory Reduced Transparency & Reduced Motion Media Queries
Every CSS file using `backdrop-filter` MUST include BOTH `@media (prefers-reduced-transparency: reduce)` (swapping frosted fills to solid `#f7fafe` / `#ffffff` / `#091d38` with `backdrop-filter: none`) and `@media (prefers-reduced-motion: reduce)` (`transition: none; transform: none;`).

---

## 2. Exact Token & Geometry Lookup Table

| Element | Radius | Height | Padding | Surface / Color |
|---|---|---|---|---|
| **Outer Navy Stage** | `0` | `min-height: 100vh` | `20px` desktop / `12px` mobile (`bottom: 92px` w/ dock) | `#051122 → #091d38 → #040d1b` |
| **Frosted App Shell** | `14px` | `min-height: calc(100vh - 88px)` | `0` (sidebar `236px` + workspace) | `rgba(247,250,254,0.80→0.68)` + `blur(28px)` |
| **Solid Content Pane** | `10px` | Auto | `24px` desktop / `16px` mobile (`16px` moat) | `#ffffff` solid, `1px solid #e2eaf3` |
| **Workspace Card** | `10px` | Stretched equal row height | `16px` symmetrical (`left === right`) | `#ffffff` solid, `1px solid #e2eaf3` |
| **Centered Modal** | `14px` | Auto (max-width `520px`) | `24px` symmetrical | `#ffffff` solid over `rgba(5,17,34,0.48)` |
| **Primary CTA (Toolbar)** | `8px` | `36px` toolbar / `40px` form / `44px` mobile | `0 14px` symmetrical | `#1f5698 → #153d72` (`#ffffff` text) |
| **Secondary Button / Input** | `8px` | Identical to sibling Primary CTA | `0 14px` btn / `0 12px` input | `#ffffff` / frosted white, `1px solid #cbd5e1` |
| **Floating Capsule Dock** | `9999px` | Auto | `6px` symmetrical · `8px` gap | `rgba(255,255,255,0.84→0.74)` + `blur(20px)` |
| **Segmented Pill Track** | `9999px` | Auto | `3px` symmetrical · `2px` gap | `rgba(255,255,255,0.74→0.64)` + `blur(16px)` |
| **Dock CTA (`+ New Post`)** | `9999px` | `36px` (matches sibling track height) | `0 14px` symmetrical | `#1f5698 → #153d72` (`#ffffff` text) |
| **Status Pill / Badge** | `9999px` | `24px` | `0 10px` symmetrical | `#ffffff` + semantic ink (`#047857`, `#153d72`, `#b91c1c`) |

---

## 3. Mandatory 12-Point Dual-Viewport Visual & Symmetry Sign-Off

Inspect `2×` Retina screenshots at **`1440×900`** AND **`<= 900px` / `390×844`** and confirm ALL 12 items pass:

1. [ ] **Zero pointed outer corners** — all 4 outer shell corners are smoothly rounded `14px` on both desktop AND narrow viewports.
2. [ ] **Concentric corner parity** — Family A (`14 → 10 → 8 → 7 → 5px`) and Family B (`9999px` floating dock wrapping `9999px` pill tracks + `9999px` dock button) are never mixed.
3. [ ] **Equal card row heights & tracks** — every multi-column grid aligns cleanly along top edge, media bottom edge, and card bottom edge (`repeat(N, minmax(0, 1fr))` + `align-items: stretch`).
4. [ ] **Bilateral padding symmetry** — left and right margins/paddings are visibly equal on every card, modal, header, pill track, button, and floating dock.
5. [ ] **Uniform sibling toolbar alignment** — all buttons, inputs, selects, and toggles in the same row sit on one exact horizontal center axis with identical height.
6. [ ] **Mathematical axis centering** — floating bottom dock, modals, and `/login` cards are dead-center on screen.
7. [ ] **Uniform card anatomy & badge anchor** — sibling cards show identical slot sequence, line count, and badge corner anchor (`bottom: 8px; right: 8px`).
8. [ ] **Paper-thin `1px` specular rims** — zero thick double picture-frame glass bevels (`> 2px`).
9. [ ] **Crisp pill legibility over scrolled media** — scrolled dark photos underneath the floating dock or sticky topbar never wash out dark `#08182e` labels.
10. [ ] **Zero RGB chromatic aberration** — monochrome low refraction (`6–8px`) shows zero rainbow color fringing.
11. [ ] **Deep Midnight Navy stage & Royal Navy CTAs** — zero pastel baby-blue outer backdrop, zero neon cyan primary buttons, zero legacy hexes.
12. [ ] **Zero horizontal overflow & clean accessibility** — `scrollWidth <= innerWidth` on both viewports, `>= 44px` mobile touch controls, and `audit-design-system.mjs --strict` exits `0`.
