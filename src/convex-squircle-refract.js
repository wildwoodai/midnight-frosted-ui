/**
 * Midnight Navy · Frosted Glassmorphism — Low Monochrome Convex Squircle Refraction Engine
 *
 * Physics & Credits:
 * - Surface Height Profile: kube.io Convex Squircle y = (1 - (1 - x)^4)^(1/4)
 *   Smoothly tapers edge curvature into a completely flat, distortion-free interior (zero bevel crease).
 * - Chained Filter Pipeline: nikdelvin/liquid-glass blur(2px) -> url(#filter) -> blur(18px) saturate(140%)
 * - Optical Invariant: Single monochrome <feDisplacementMap> pass (scale 6-8px max).
 *   ZERO RGB chromatic aberration / rainbow color fringing.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function sdfRoundedBox(px, py, hw, hh, r) {
  const qx = Math.abs(px) - (hw - r);
  const qy = Math.abs(py) - (hh - r);
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

/** kube.io Convex Squircle height function: seamless edge-to-flat transition */
function convexSquircleHeight(u) {
  const clamped = Math.max(0, Math.min(1, u));
  return Math.pow(1 - Math.pow(1 - clamped, 4), 0.25);
}

/**
 * Generates an offscreen Canvas R/G displacement map encoded as a PNG data URI.
 * R channel = horizontal displacement vector, G channel = vertical vector, B = neutral 128.
 */
function buildMonochromeDisplacementMap(width, height, radius, bezelWidth, ior = 1.5) {
  const cw = Math.max(32, Math.round(width));
  const ch = Math.max(32, Math.round(height));
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(cw, ch);

  const rad = Math.min(radius, Math.floor(Math.min(cw, ch) * 0.49));
  const bw = Math.min(bezelWidth, Math.floor(Math.min(cw, ch) * 0.28));
  const minDim = Math.min(cw, ch);
  const normX = minDim / cw;
  const normY = minDim / ch;

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const px = x - cw / 2 + 0.5;
      const py = y - ch / 2 + 0.5;
      const d = -sdfRoundedBox(px, py, cw / 2, ch / 2, rad);
      let dx = 0;
      let dy = 0;

      if (d >= 0 && d < bw) {
        const eps = 0.5;
        const gx = sdfRoundedBox(px + eps, py, cw / 2, ch / 2, rad) - sdfRoundedBox(px - eps, py, cw / 2, ch / 2, rad);
        const gy = sdfRoundedBox(px, py + eps, cw / 2, ch / 2, rad) - sdfRoundedBox(px, py - eps, cw / 2, ch / 2, rad);
        const len = Math.hypot(gx, gy) || 1;
        const nx = gx / len;
        const ny = gy / len;

        const u = d / bw;
        const du = 0.004;
        const h1 = convexSquircleHeight(Math.max(0.001, u - du));
        const h2 = convexSquircleHeight(Math.min(0.999, u + du));
        const slope = Math.min(2.2, Math.max(0, (h2 - h1) / (2 * du)));

        // Snell's Law bending with whisper-low falloff into flat interior
        const incAngle = Math.atan(slope);
        const refrAngle = Math.asin(Math.min(0.95, Math.sin(incAngle) / ior));
        const outerSoft = Math.min(1, d / 1.5);
        const mag = Math.tan(incAngle - refrAngle) * Math.pow(1 - u, 1.35) * outerSoft;

        dx = -nx * mag * normX;
        dy = -ny * mag * normY;
      }

      const idx = (y * cw + x) * 4;
      img.data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      img.data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      img.data[idx + 2] = 128;
      img.data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Initializes low monochrome Convex Squircle refraction on all elements matching `[data-soft-refract="true"]`.
 * Respects `prefers-reduced-transparency: reduce` automatically.
 *
 * @param {object} [options]
 * @param {'low'|'off'} [options.mode='low'] - 'low' enables monochrome Convex Squircle refraction; 'off' uses Pure Frost.
 * @param {string} [options.selector='[data-soft-refract="true"]']
 * @returns {{ setMode: (mode: 'low'|'off') => void, refresh: () => void, destroy: () => void }}
 */
export function initFrostedRefraction(options = {}) {
  let currentMode = options.mode || 'low';
  const selector = options.selector || '[data-soft-refract="true"]';
  const reducedTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)');
  const cache = new WeakMap();
  let nextId = 1;

  let svgDefs = document.getElementById('mf-refract-svg-defs');
  if (!svgDefs) {
    svgDefs = document.createElementNS(SVG_NS, 'svg');
    svgDefs.setAttribute('id', 'mf-refract-svg-defs');
    svgDefs.setAttribute('width', '0');
    svgDefs.setAttribute('height', '0');
    svgDefs.style.cssText = 'position:fixed;pointer-events:none;';
    document.body.prepend(svgDefs);
  }

  function applyToElement(el) {
    if (reducedTransparency.matches) {
      el.style.webkitBackdropFilter = 'none';
      el.style.backdropFilter = 'none';
      return;
    }

    const blurPx = parseFloat(el.dataset.blur || '18');
    if (currentMode === 'off') {
      const pureFrost = `blur(${blurPx}px) saturate(140%) brightness(1.02)`;
      el.style.webkitBackdropFilter = pureFrost;
      el.style.backdropFilter = pureFrost;
      return;
    }

    const rect = el.getBoundingClientRect();
    const W = Math.round(rect.width);
    const H = Math.round(rect.height);
    if (W < 24 || H < 20) return;

    const R = parseFloat(el.dataset.radius || '9999');
    // Strictly cap displacement scale at <= 8px monochrome (zero RGB color aberration)
    const dispPx = Math.min(8, Math.max(4, parseFloat(el.dataset.disp || '7')));
    const bevelW = parseFloat(el.dataset.bevel || '9');
    const key = `${W}x${H}:${R}:${dispPx}:${bevelW}`;
    const prev = cache.get(el);
    const filterId = prev ? prev.id : `mf-soft-ref-${nextId++}`;

    if (!prev || prev.key !== key) {
      const existing = document.getElementById(filterId);
      if (existing) existing.remove();

      const dispUrl = buildMonochromeDisplacementMap(W, H, R, bevelW);
      const minDim = Math.min(W, H);
      const scale = Math.min(0.14, dispPx / minDim).toFixed(5);

      const filter = document.createElementNS(SVG_NS, 'filter');
      filter.setAttribute('id', filterId);
      filter.setAttribute('x', '0%');
      filter.setAttribute('y', '0%');
      filter.setAttribute('width', '100%');
      filter.setAttribute('height', '100%');
      filter.setAttribute('filterUnits', 'objectBoundingBox');
      filter.setAttribute('primitiveUnits', 'objectBoundingBox');
      filter.setAttribute('color-interpolation-filters', 'sRGB');

      // Single monochrome displacement pass -> ZERO color-changing RGB chromatic aberration
      filter.innerHTML = `
        <feImage href="${dispUrl}" x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="dmap"/>
        <feDisplacementMap in="SourceGraphic" in2="dmap" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>
      `;
      svgDefs.appendChild(filter);
      cache.set(el, { id: filterId, key });
    }

    // Chained nikdelvin/liquid-glass pipeline: subtle pre-blur -> monochrome displace -> silky frost
    const chained = `blur(2px) url(#${filterId}) blur(${blurPx}px) saturate(140%) brightness(1.02)`;
    el.style.webkitBackdropFilter = `blur(${blurPx}px) saturate(140%) brightness(1.02)`;
    el.style.backdropFilter = chained;
  }

  function refresh() {
    document.querySelectorAll(selector).forEach(applyToElement);
  }

  const ro = new ResizeObserver(() => refresh());
  document.querySelectorAll(selector).forEach((el) => ro.observe(el));
  reducedTransparency.addEventListener('change', refresh);
  refresh();

  return {
    setMode(mode) {
      currentMode = mode === 'off' ? 'off' : 'low';
      refresh();
    },
    refresh,
    destroy() {
      ro.disconnect();
      reducedTransparency.removeEventListener('change', refresh);
    },
  };
}
