# LLM & Antigravity Adherence Guide

AI coding assistants routinely drift from design guidance when given only static screenshots or vague prose. This repository solves LLM adherence with a **4-part closed loop**:

1. **Executable Source of Truth (`src/` + `tokens/tokens.json` + working HTML demos):** Instead of guessing how frosted glass, specular rims, or monochrome refraction should be coded from a Figma picture, the agent reads the exact working CSS, JS, and token JSON.
2. **Pre-Flight Geometry & Symmetry Declaration:** Before editing any UI component, the agent declares the exact corner family (`Architectural 14→10→8→7→5` vs `Capsule 9999px`), grid tracks (`repeat(N, minmax(0, 1fr))`), bilateral padding, and sibling control heights.
3. **Incremental Static Conformance Linter (`bin/audit-design-system.mjs --strict`):** Run after *every* component edit (not just at the end!) to catch legacy hexes, pastel/neon regressions, thick glass bevels, RGB chromatic aberration, `overflow: hidden` on shells, boxy docks around capsule pills, off-scale radii, asymmetric horizontal padding, unequal grid tracks, hardcoded dock pixel offsets, inline `minHeight` overrides, and missing reduced-transparency/motion fallbacks.
4. **Dual-Viewport `2×` Retina Visual Inspection:** Verify rendered screenshots at both **`1440×900` desktop** and **`<= 900px` / `390×844` mobile** against the 10-point symmetry & optics sign-off checklist.

## Installing the Antigravity Skill

Copy `skill/frosted-ui-adherence/` into your global Antigravity skills folder (`~/.gemini/config/skills/frosted-ui-adherence/`) or your repository's `.agents/skills/frosted-ui-adherence/`:

```bash
mkdir -p ~/.gemini/config/skills
cp -R ./skill/frosted-ui-adherence ~/.gemini/config/skills/frosted-ui-adherence
```

Then simply prompt Antigravity in **any** project:
> *"Use `frosted-ui-adherence` with `https://github.com/wildwoodai/midnight-frosted-ui` to build our new settings dashboard."*

*(Figma is completely optional — if you also supply a Figma URL, the skill extracts page layout hierarchy from Figma while strictly enforcing this repository's exact CSS/SVG optics, uniformity laws, and automated linter!)*
