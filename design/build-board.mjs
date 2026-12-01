// Turns portfolio/app/globals.css + mock.html into one self-contained static board per viewport for Figma import.
// node design/build-board.mjs  ->  design/board-1440.html, board-768.html, board-390.html
import { readFileSync, writeFileSync } from 'node:fs';
const dir = new URL('.', import.meta.url);
const css = readFileSync(new URL('../portfolio/app/globals.css', dir), 'utf8');
const mock = readFileSync(new URL('mock.html', dir), 'utf8');

// keep the body of media queries that match width w, drop the rest
function resolveMedia(src, w) {
  let out = '', i = 0;
  for (;;) {
    const at = src.indexOf('@media', i);
    if (at < 0) return out + src.slice(i);
    out += src.slice(i, at);
    const open = src.indexOf('{', at);
    let depth = 1, j = open + 1;
    while (depth) { if (src[j] === '{') depth++; else if (src[j] === '}') depth--; j++; }
    const cond = src.slice(at, open), m = cond.match(/(min|max)-width:\s*(\d+)px/);
    const keep = m ? (m[1] === 'min' ? w >= +m[2] : w <= +m[2]) : /hover: hover/.test(cond);
    if (keep) out += src.slice(open + 1, j - 1);
    i = j;
  }
}

for (const [w, h] of [[1440, 900], [768, 1024], [390, 844]]) {
  const page = resolveMedia(css, w)
    .replace(/(-?[\d.]+)vw/g, (_, n) => `${(n * w) / 100}px`)
    .replace(/(-?[\d.]+)vh/g, (_, n) => `${(n * h) / 100}px`)
    .replace(/position: (fixed|sticky)/g, 'position: absolute');
  const board = `
    body { width: ${w}px; background: #ddd; }
    .fig { position: relative; width: ${w}px; overflow: hidden; margin-bottom: 80px; }
    .fig.hero, .fig.about, .fig.svc, .board-stage { height: ${h}px; }
    .board-stage .stage { transform: none; top: auto; bottom: 0; }
    .board-stage .roles-row { left: 0; right: 0; top: ${(h * 2) / 3}px; }
    .board-menu { height: 340px; background: var(--paper); } .board-menu .menu { bottom: 40px; }
    .fig .rule { z-index: 50; }`;
  writeFileSync(new URL(`board-${w}.html`, dir),
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=${w}">
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;600;700&family=Unbounded:wght@500&display=swap" rel="stylesheet">
<style>${page}${board}</style></head><body>${mock}</body></html>`);
}
console.log('boards written');
