// Piezas de marca a partir del logotipo oficial de Morano Oleo
// (_material/logo-morano-oleo.png, fondo transparente y sin negro: se ve igual
// sobre claro y sobre oscuro). No se redibuja nada: solo se recorta.
//
//   public/brand/oleo.png        logotipo completo (cabecera, pie, JSON-LD)
//   public/brand/oleo-mark.png   los cuatro marcos (pantalla de carga)
//   public/brand/oleo-word.png   «Planta de beneficio · Morano Oleo» (pantalla de carga)
//   public/brand/oleo-gota.png   la gota con el engranaje (iconos)
//   public/favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
//
// Uso: npm run brand
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SRC = join(root, '_material', 'logo-morano-oleo.png');
const OUT = join(root, 'public', 'brand');
mkdirSync(OUT, { recursive: true });

const { data, info } = await sharp(SRC).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;
const H = info.height;
const on = (x, y) => data[(y * W + x) * 4 + 3] > 60;

// Tramos verticales con contenido: [marcos] [M] [o] [r] [a] [n] [gota] [O] [l] [e] [o]
const runs = [];
for (let x = 0, start = -1; x <= W; x++) {
  let col = false;
  if (x < W) for (let y = 0; y < H && !col; y++) col = on(x, y);
  if (col && start < 0) start = x;
  if (!col && start >= 0) {
    runs.push([start, x - 1]);
    start = -1;
  }
}
// Caja ajustada al contenido dentro de un rango de columnas.
function bbox(x0, x1, pad = 4) {
  let top = H, bottom = -1, left = W, right = -1;
  for (let y = 0; y < H; y++)
    for (let x = x0; x <= x1; x++)
      if (on(x, y)) {
        if (y < top) top = y;
        if (y > bottom) bottom = y;
        if (x < left) left = x;
        if (x > right) right = x;
      }
  const l = Math.max(0, left - pad);
  const t = Math.max(0, top - pad);
  return { left: l, top: t, width: Math.min(W, right + pad + 1) - l, height: Math.min(H, bottom + pad + 1) - t };
}
const widest = runs.reduce((a, r) => (r[1] - r[0] > a[1] - a[0] ? r : a), runs[0]);
if (widest !== runs[0]) throw new Error('Los marcos no son el primer bloque del logotipo');
const markBox = bbox(runs[0][0], runs[0][1]);
const wordBox = bbox(runs[1][0], runs.at(-1)[1]);
const fullBox = bbox(runs[0][0], runs.at(-1)[1]);
// La gota: el bloque de «Moran…» que sube más (la punta de la llama).
const gotaRun = runs
  .slice(1)
  .map((r) => ({ r, b: bbox(r[0], r[1], 0) }))
  .sort((a, b) => a.b.top - b.b.top)[0];
const gotaBox = bbox(gotaRun.r[0], gotaRun.r[1], 2);

const png = (img) => img.png({ compressionLevel: 9, adaptiveFiltering: true });
const src = () => sharp(SRC);
// Cabecera a ~40 px de alto y pie a ~56 px: se guarda a 3x.
await png(src().extract(fullBox).resize({ height: 168 })).toFile(join(OUT, 'oleo.png'));
await png(src().extract(markBox).resize({ height: 240 })).toFile(join(OUT, 'oleo-mark.png'));
await png(src().extract(wordBox).resize({ height: 150 })).toFile(join(OUT, 'oleo-word.png'));
await png(src().extract(gotaBox).resize({ height: 240 })).toFile(join(OUT, 'oleo-gota.png'));
await png(src().extract(fullBox)).toFile(join(OUT, 'oleo-original.png'));

// Iconos: la gota con el engranaje sobre negro cálido (se distingue en la pestaña).
const gota = await src().extract(gotaBox).png().toBuffer();
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  const inner = Math.round(size * (size <= 32 ? 0.9 : 0.66));
  const m = await sharp(gota).resize({ width: inner, height: inner, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#151411' } })
    .composite([{ input: m, gravity: 'centre' }])
    .png()
    .toFile(join(root, 'public', name));
}

// Proporciones para el HTML (width/height de las <img>).
const dims = {};
for (const f of ['oleo', 'oleo-mark', 'oleo-word', 'oleo-gota']) {
  const m = await sharp(join(OUT, `${f}.png`)).metadata();
  dims[f] = { width: m.width, height: m.height };
}
writeFileSync(join(root, 'src', 'data', 'brand.json'), JSON.stringify(dims, null, 2) + '\n');
console.log('marca:', JSON.stringify(dims), 'gota:', JSON.stringify(gotaBox));
