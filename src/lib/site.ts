// Datos generales del sitio (moranooleo.com).
export const SITE = {
  url: 'https://moranooleo.com',
  // Etiqueta de Google de la web anterior (Site Kit): se conserva para no perder las estadísticas.
  // Solo se carga en el dominio real (no cuenta morano4.vercel.app ni las pruebas locales).
  gaId: 'GT-TBWHPV49',
  gaHost: 'moranooleo.com',
  nombre: 'Morano Oleo',
  razonSocial: 'Morano Oleo — Planta de beneficio',
  descripcion:
    'Planta de beneficio de Morano Gruppo dedicada al procesamiento del fruto de palma de aceite para la extracción de aceite crudo de palma, aceite crudo de palmiste y torta de palmiste.',
  // Oficina principal (la misma de Morano Gruppo, como en la web actual).
  direccion: 'Cra 1 C No. 22-58, Edificio Bahía Centro',
  ciudad: 'Santa Marta, Colombia',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Edificio+Bahia+Centro+Carrera+1C+22-58+Santa+Marta+Colombia',
  email: 'info@moranogruppo.com',
  telefono: '+57 350 701 6570',
  telefonoHref: 'tel:+573507016570',
  proveedoresUrl: 'http://190.60.61.98/Proveedores/',
  gruppoUrl: 'https://moranogruppo.com/',
};

/** Menú principal. «Nosotros» abre un submenú. */
export const NAV: { href: string; label: string; externo?: boolean; sub?: { href: string; label: string; texto: string }[] }[] = [
  {
    href: '/#nosotros',
    label: 'Nosotros',
    sub: [
      { href: '/#nosotros', label: 'Nuestra empresa', texto: 'Reseña, misión y valores' },
      { href: '/departamentos/', label: 'Departamentos', texto: 'Cómo se organiza la planta' },
      { href: '/politicas/', label: 'Políticas', texto: 'Calidad, seguridad y sostenibilidad' },
    ],
  },
  { href: '/productos/', label: 'Productos' },
  { href: '/servicios/', label: 'Servicios' },
  { href: '/sostenibilidad/', label: 'Sostenibilidad' },
  { href: '/blog/', label: 'Comunicados' },
  { href: '/pqrs/', label: 'PQRS' },
  { href: SITE.proveedoresUrl, label: 'Proveedores', externo: true },
];
