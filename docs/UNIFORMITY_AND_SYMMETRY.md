# Uniformity, Bilateral Symmetry & Concentric Corner Parity

> **Why LLMs break visual polish:** Even when an AI gets colors right, it frequently breaks **uniformity and symmetry** — mixing a `34px` button next to a `40px` select, leaving uneven card heights in a 4-column grid, placing a `9999px` pill switch inside a `14px` rectangular bar, or using lopsided left/right padding. Every rule below is strictly numeric and verified by `bin/audit-design-system.mjs`.

---

## Part 1 · Law of Concentric Corner Parity

**THE GOLDEN RULE:** Whenever an element is nested inside a container, **the outer container MUST belong to the exact same corner shape family as its inner children.**

| Family | Rule | Exact Radii | Use Strictly For |
|---|---|---|---|
| **Family A · Architectural Rounded** | $R_{\text{outer}} = R_{\text{inner}} + P$ | `14px` (Shell/Modal) → `10px` (Solid Pane/Cards) → `8px` (Toolbar Buttons, Inputs, Nav Rows) → `7px` (Calendar Chips) → `5px` (Thumbnails) | All structural shells, sidebars, top bars, solid panes, modals, form inputs, rectangular cards, workspace toolbar buttons |
| **Family B · Capsule-in-Capsule** | $R_{\text{outer}} = R_{\text{inner}} = 9999\text{px}$ | **`9999px`** on every nested layer | Floating bottom/overlay docks, segmented pill tracks, active thumbs, buttons nested INSIDE floating capsule docks (`+ New Post`), and status badges |

### Forbidden Corner Mixing
- **NEVER** put `9999px` segmented pill toggles inside a `14px` rectangular dock.
- **NEVER** put an `8px` rectangular button inside a `9999px` floating capsule dock.
- **NEVER** use off-scale radii (`6px`, `11px`, `15px`, `18px`, `20px`, `22px`, `24px`).

---

## Part 2 · The 10 Mandatory Uniformity & Symmetry Laws

1. **Sibling Control Parity:** Every button, input, select, date picker, and segmented control in the same horizontal bar MUST have identical height (`36px` compact toolbars, `40px` forms, `44px` mobile), identical vertical alignment (`align-items: center`), identical border weight (`1px`), identical corner family, and identical font size (`13px–14px` desktop, `16px` mobile inputs).
2. **Bilateral Horizontal Padding Symmetry:** `padding-left` MUST equal `padding-right` on EVERY card, modal, panel, header, dock, pill track, button, and container.
3. **Vertical Padding Symmetry:** `padding-top` MUST equal `padding-bottom` on cards (`16px`), modals (`24px`), pill tracks (`3px`), floating docks (`6px`), and buttons. *(Sole exception: `padding-bottom: 88px–92px` scroll clearance on dock-bearing pages.)*
4. **Equal-Track Symmetric Grids:** Multi-column card grids, KPI rows, and split forms MUST use `grid-template-columns: repeat(N, minmax(0, 1fr))` — NEVER ragged arbitrary fractions like `1.4fr 0.8fr 1fr`.
5. **Equal Card Row Heights & Baseline Alignment:** Every card grid uses `align-items: stretch`, every card uses `display: flex; flex-direction: column;`, sibling media frames share one identical `aspect-ratio` (`16 / 10` or `4 / 3`), and footers pin to the bottom with `margin-top: auto`. Every top edge, image seam, and card bottom forms a razor-straight horizontal line.
6. **Paired Split Symmetry:** Side-by-side panels (2-column comparisons, specs, split forms) MUST stretch to identical heights (`align-items: stretch`), share identical padding and radii, and align top titles horizontally.
7. **Mathematical Axis Centering:** Modals, `/login` cards, floating bottom capsule docks, and empty states MUST be mathematically centered (`justify-content: center` / `margin-inline: auto` / `left: 50%; transform: translateX(-50%)`) — NEVER eyeballed pixel `left: 360px` offsets.
8. **Uniform Slot Anatomy & Badge Anchoring:** Sibling cards MUST share the exact same element order (Media → Title → Subtitle → Footer), identical truncation, and identical badge anchor corner (e.g., `bottom: 8px; right: 8px` on EVERY card).
9. **Icon & Stroke Uniformity:** Sibling icons share one exact bounding box (`16×16px` inline, `18×18px` sidebar nav, `20×20px` header actions), identical stroke width (`1.75px`), and identical icon-to-label gap (`8px`).
10. **Zero Visual Orphans & Uniform Form Rhythm:** Never leave a lone orphan button wrapped onto a second line in a toolbar, and never mix inline labels with stacked labels in the same form (`margin-bottom: 6px` stacked labels, `16px` vertical field gap, right-aligned Secondary + Primary footer row).
