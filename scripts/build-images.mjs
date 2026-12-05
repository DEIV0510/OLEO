// Optimiza las fotografías de Morano Oleo (descargadas de moranooleo.com y de
// moranogruppo.com en Desktop\MATERIAL-CLIENTES\morano-oleo\web-actual). Solo
// cambia formato y tamaño: no recorta ni retoca.
// Salida: public/img/<nombre>-<ancho>.{avif,webp,jpg} + src/data/images.json.
//
// Uso: npm run images  [carpeta de originales]
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { homedir } from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = process.argv[2] || join(homedir(), 'Desktop', 'MATERIAL-CLIENTES', 'morano-oleo', 'web-actual');
const OUT = join(root, 'public', 'img');
mkdirSync(OUT, { recursive: true });

// Versión corta del contenido: va como ?v= en las URL, así un celular que guardó
// una versión anterior con el mismo nombre (caché de 30 días) descarga la nueva.
const hash = (buf) => createHash('md5').update(buf).digest('hex').slice(0, 8);

// nombre → [archivo original, tipo]. Tipos: hero (pantalla completa), foto, tarjeta.
const PHOTOS = {
  // Portada: primer cuadro del video del dron (póster del video)
  'dron-poster': ['_video/poster-dron.jpg', 'hero'],
  // La planta (fotos de marzo de 2024 de la web actual)
  'planta-tanques': ['2024_03_WhatsApp-Image-2024-03-17-at-7.59.26-AM-3-scaled.jpeg', 'foto'],
  'planta-tanques-2': ['2024_03_WhatsApp-Image-2024-03-17-at-7.59.26-AM-1.jpeg', 'foto'],
  'planta-aerea': ['2024_03_WhatsApp-Image-2024-03-17-at-7.59.26-AM.jpeg', 'hero'],
  'planta-aerea-2': ['2024_03_WhatsApp-Image-2024-03-17-at-7.59.26-AM-4-scaled.jpeg', 'foto'],
  'planta-cenital': ['2024_03_WhatsApp-Image-2024-03-17-at-7.59.26-AM-2.jpeg', 'foto'],
  // Fotos de la planta y del cultivo publicadas en moranogruppo.com
  'planta-interior': ['gruppo_2026_08_MORANO-OLEO.jpeg', 'foto'],
  'planta-exterior': ['gruppo_2026_08_WhatsApp-Image-2026-07-17-at-22.31.28.jpeg', 'foto'],
  'planta-cielo': ['gruppo_2026_10_Morano-Gruppo-scaled.jpeg', 'hero'],
  'racimos': ['gruppo_2026_08_WhatsApp-Image-2026-07-17-at-22.26.07.jpeg', 'foto'],
  'racimo': ['gruppo_2025_02_WhatsApp-Image-2025-02-26-at-13.05.59-3-scaled.jpeg', 'foto'],
  'cosecha': ['gruppo_2025_02_WhatsApp-Image-2025-02-26-at-13.06.41-1-scaled.jpeg', 'foto'],
  'cultivo': ['gruppo_2025_03_WhatsApp-Image-2025-03-03-at-15.26.22-scaled-e1741034070721.jpeg', 'foto'],
  'fruto': ['gruppo_2025_12_fruto-palma.avif', 'foto'],
  // Fotos de la web actual de Morano Oleo
  'asistencia': ['2019_06_asistencia-tecnica.jpg', 'foto'],
  'logistica': ['2018_04_imagen-slider.jpg', 'foto'],
  'palmas': ['2015_10_slider-new2.jpg', 'hero'],
  'fruto-planta': ['2019_06_politica-calidad.jpg', 'foto'],
  'flores': ['2019_06_politica-sostenibilidad-1.jpg', 'foto'],
  // Programas sociales
  'p-fomento': ['2019_05_fomento-lector.jpg', 'tarjeta'],
  'p-vocacional': ['2019_05_orientacion-vocacional.jpg', 'tarjeta'],
  'p-taekwondo': ['2019_05_taekwondo.jpg', 'tarjeta'],
  'p-cuento': ['2019_05_cuento-terapia.jpg', 'tarjeta'],
  'p-sembraton': ['2021_11_foto-sembraton.jpg', 'tarjeta'],
  // Noticias de Morano Oleo publicadas en moranogruppo.com
  'n-encuentro-1': ['gruppo_2025_03_WhatsApp-Image-2025-02-28-at-15.33.00.jpeg', 'tarjeta'],
  'n-nitrofert': ['gruppo_2025_03_WhatsApp-Image-2025-02-28-at-15.29.32-scaled-e1740841067967.jpeg', 'tarjeta'],
  'n-educacion': ['gruppo_2025_03_WhatsApp-Image-2025-02-28-at-15.34.54-scaled.jpeg', 'tarjeta'],
  'n-encuentro-2': ['gruppo_2025_03_WhatsApp-Image-2025-03-25-at-13.36.34.jpeg', 'tarjeta'],
};
const WIDTHS = { hero: [960, 1440, 1920], foto: [640, 960, 1280], tarjeta: [480, 800, 1200] };

const manifest = {};
for (const [name, [file, kind]] of Object.entries(PHOTOS)) {
  const input = join(SRC, file);
  if (!existsSync(input)) throw new Error(`Falta el original: ${file}`);
  const meta = await sharp(input).rotate().metadata();
  const { width, height } = meta.autoOrient ?? meta;
  const widths = [...new Set(WIDTHS[kind].map((w) => Math.min(w, width)))];
  const { dominant } = await sharp(input).stats();
  const color = `#${[dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  for (const w of widths) {
    const pipe = sharp(input).rotate().resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: 50, effort: 6 }).toFile(join(OUT, `${name}-${w}.avif`));
    await pipe.clone().webp({ quality: 74, effort: 6 }).toFile(join(OUT, `${name}-${w}.webp`));
    await pipe.clone().jpeg({ quality: 78, mozjpeg: true, progressive: true }).toFile(join(OUT, `${name}-${w}.jpg`));
  }
  manifest[name] = { width, height, widths, color, v: hash(readFileSync(input)) };
  console.log(name, `${width}×${height}`, widths.join('/'));
}

// Sellos: ISCC «Certificate Holder» y el logotipo de Fundepalma (sin el fondo blanco).
await sharp(join(SRC, '2026_06_Certification_Holder_Banner_BLACK_positive_RGB.png'))
  .resize({ width: 520 })
  .webp({ quality: 90, alphaQuality: 100 })
  .toFile(join(OUT, 'iscc-520.webp'));
{
  // Fundepalma viene en una tarjeta blanca con borde y sombra grises: se recorta al
  // logotipo (píxeles de color o texto oscuro) y lo claro y neutro pasa a transparente.
  const { data, info } = await sharp(join(SRC, '2015_10_fundepalma.png')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const sat = Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]);
      const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
      if (data[i + 3] > 200 && (sat > 60 || lum < 110)) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  for (let i = 0; i < data.length; i += 4) {
    const sat = Math.max(data[i], data[i + 1], data[i + 2]) - Math.min(data[i], data[i + 1], data[i + 2]);
    const d = Math.max(255 - data[i], 255 - data[i + 1], 255 - data[i + 2]);
    // Neutros claros (blanco, borde y sombra grises) → transparentes; el color se queda.
    const keep = sat > 40 ? 1 : Math.max(0, Math.min(1, (d - 70) / 60));
    data[i + 3] = Math.round(data[i + 3] * keep);
  }
  const P = 3;
  const box = { left: Math.max(0, x0 - P), top: Math.max(0, y0 - P), width: Math.min(W, x1 + P + 1) - Math.max(0, x0 - P), height: Math.min(H, y1 + P + 1) - Math.max(0, y0 - P) };
  const clean = await sharp(data, { raw: { width: W, height: H, channels: 4 } }).extract(box).png().toBuffer();
  const m = await sharp(clean).metadata();
  await sharp(clean).webp({ quality: 92, alphaQuality: 100 }).toFile(join(OUT, 'fundepalma.webp'));
  console.log('fundepalma', `${m.width}×${m.height}`);
}

// Imagen para redes (1200×630): la planta desde el dron + sombra + logotipo.
const lock = await sharp(join(root, 'public', 'brand', 'oleo-original.png')).resize({ width: 760 }).png().toBuffer();
const lockMeta = await sharp(lock).metadata();
const shade = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F0E0C" stop-opacity=".55"/><stop offset=".5" stop-color="#0F0E0C" stop-opacity=".82"/><stop offset="1" stop-color="#0F0E0C" stop-opacity=".55"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`
);
await sharp(join(SRC, PHOTOS['planta-aerea'][0]))
  .resize(1200, 630, { fit: 'cover' })
  .composite([
    { input: shade, top: 0, left: 0 },
    { input: lock, top: Math.round((630 - lockMeta.height) / 2), left: Math.round((1200 - lockMeta.width) / 2) },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(join(OUT, 'og-morano-oleo.jpg'));

writeFileSync(join(root, 'src', 'data', 'images.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} fotos → src/data/images.json`);
