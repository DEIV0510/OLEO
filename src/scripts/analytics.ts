// Google Analytics (etiqueta de Google de la web anterior), solo en el dominio real:
// no cuenta morano4.vercel.app, las vistas previas ni las pruebas locales.
// Va en un archivo propio (no en línea) para que la política de seguridad (CSP) lo cubra.
import { SITE } from '../lib/site.ts';

type Gtag = (...args: unknown[]) => void;

const host = location.hostname;
if (SITE.gaId && (host === SITE.gaHost || host === `www.${SITE.gaHost}`)) {
  const w = window as unknown as { dataLayer: unknown[]; gtag: Gtag };
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() {
    // gtag necesita el objeto arguments tal cual.
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  };
  w.gtag('js', new Date());
  w.gtag('config', SITE.gaId);
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE.gaId)}`;
  document.head.appendChild(s);
}
