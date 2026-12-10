// @ts-check
import { defineConfig } from 'astro/config';

// Web estática: cualquier hosting (Vercel, Hostinger) la publica sin servidor.
export default defineConfig({
  site: 'https://moranooleo.com',
  output: 'static',
  trailingSlash: 'ignore',
  compressHTML: true,
  build: { inlineStylesheets: 'never' },
  prefetch: false,
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 } },
  // Política de seguridad de contenido (CSP): Astro la pone como <meta> en cada página,
  // con la huella de cada script en línea. Sirve igual en Vercel y en el plugin de WordPress.
  // Solo se permite lo propio + la etiqueta de Google (Analytics).
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://*.google-analytics.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com",
        "font-src 'self'",
        "media-src 'self'",
        "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://*.g.doubleclick.net https://*.google.com",
        "frame-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'", 'https://*.googletagmanager.com'] },
      styleDirective: { resources: ["'self'"] },
    },
  },
});
