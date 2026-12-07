# Morano Oleo — web

Rediseño de [moranooleo.com](https://moranooleo.com), la planta de beneficio de palma de aceite de Morano Gruppo en el Magdalena. Mantiene la información de la web actual: empresa, reseña y misión, departamentos, políticas, productos, servicios, sostenibilidad (programas sociales, Asomuetuc, compromiso ambiental, ISCC), comunicados en PDF, PQRS y contacto.

Web **estática** (Astro): no necesita servidor ni base de datos. Se puede publicar en el WordPress actual como plugin (mismo método que moranogruppo.com) o en cualquier hosting subiendo la carpeta `dist/`.

Las direcciones viejas de WordPress (`/about/`, `/departaments/`, `/sostenibility/`, `/contac/`, `/noticias/`…) redirigen a las nuevas (ver `vercel.json`; el plugin las lee de ahí). Los comunicados conservan su dirección (`/<slug>/`).

## Cómo se edita

| Qué | Archivo |
| --- | --- |
| Datos de contacto, menú | [src/lib/site.ts](src/lib/site.ts) |
| Textos: portada, productos, servicios, departamentos, políticas, sostenibilidad, PQRS, comunicados | [src/data/contenido.ts](src/data/contenido.ts) |
| Comunicados (PDF) | `public/docs/comunicados/` + lista `COMUNICADOS` en `contenido.ts` |
| Fotos | originales en `Desktop\MATERIAL-CLIENTES\morano-oleo\web-actual` → registrar en `scripts/build-images.mjs` → `npm run images` |
| Video de la portada | `public/video/planta-tolva.mp4` (vertical, recepción de fruta, enviado por Morano Oleo); póster en `_video/poster-tolva.jpg` del material |
| Logotipo | `_material/logo-morano-oleo.png` → `npm run brand` |

## En local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run check      # revisa tipos
npm run wp         # compila y arma el plugin de WordPress en dist-wp/
```

## Decisiones

- Misma familia visual que Morano Gruppo y Morano Europe (negro cálido, marfil, esquinas rectas, marcos desplazados); el acento es el ámbar de la gota del logotipo.
- El video de la portada es vertical: en celular ocupa la pantalla y en computador va enmarcado a la derecha del título (estirado se vería borroso). Se carga después de la página, se pausa fuera de pantalla, tiene botón de pausa siempre visible y no se descarga con ahorro de datos o red 2G. Si el navegador bloquea la reproducción automática, arranca con el primer toque.
- Fotos de productos, recepción de fruta y placa de 1977: enviadas por Morano Oleo (6-dic-2026). No se usan la foto exterior de Famar, el fruto con aceite ni el montón de racimos de moranogruppo.com, ni el logo de Fundepalma.
- El formulario abre el correo con el mensaje redactado para info@moranogruppo.com; el tipo «PQR» se puede preseleccionar con `/contacto/?tipo=pqr`. La web no guarda datos.
- Las noticias de Morano Oleo están publicadas en moranogruppo.com: aquí se enlazan, no se copian.
- Correcciones sobre la web anterior: los textos de Relaciones Corporativas y de Administrativo y Financiero estaban intercambiados; el aceite de palmiste sale de la almendra (no del mesocarpio); «MORAN OLEO» → Morano Oleo; correo info@moranogruppo.com; teléfono = celular de la oficina +57 350 701 6570. La visión con meta 2018 no se publica.
- Sin Google Analytics (la web anterior no tenía).
