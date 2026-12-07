// Textos de moranooleo.com (web anterior, extraídos en diciembre de 2026) con
// correcciones de forma: ortografía, mayúsculas y dos errores de contenido de la
// web vieja (los textos de Relaciones Corporativas y Administrativo y Financiero
// estaban cruzados, y el aceite de palmiste se obtiene de la almendra, no del
// mesocarpio). No se añade información que la empresa no haya publicado.
import type images from './images.json';

type Foto = keyof typeof images;

export const HOME = {
  heroTitulo: ['Generamos evolución', 'en el mercado de', 'las oleaginosas.'],
  heroTexto:
    'Procesamos el fruto de palma de aceite para la extracción de aceite crudo de palma, aceite crudo de palmiste y torta de palmiste, y acompañamos con asistencia técnica a los pequeños y medianos cultivadores.',
  nosotrosTitulo: ['Comprometidos con cada', 'área de valor.'],
  nosotros:
    'Morano Oleo está dedicada al procesamiento del fruto de palma africana para la extracción de aceite crudo, aceite de palmiste y torta de palmiste. Así mismo, brinda asistencia técnica para la generación y el sostenimiento de cultivos de palma, fomentando oportunidades y progreso para los pequeños y medianos cultivadores.',
  nosotrosNota:
    'Somos una empresa comprometida con cada una de las áreas de valor responsables de la idoneidad de nuestros procesos.',
  pilares: [
    { titulo: 'Calidad', texto: 'en todos nuestros productos' },
    { titulo: 'Compromiso', texto: 'social y comunitario' },
    { titulo: 'Confianza', texto: 'para clientes y proveedores' },
    { titulo: 'Organización', texto: 'de los departamentos internos' },
  ],
  resena:
    'Como resultado de un movimiento estratégico de Morano Gruppo nace, el 1 de abril de 2024, la planta extractora Morano Oleo, que se consolida en la agroindustria colombiana en el mercado de aceite crudo de palma, aceite de palmiste, POME y torta de palmiste.',
  antecedentes:
    'Sus antecedentes están en Extractora El Roble S.A.S. (Extrarsa S.A.S.), fundada en 1977 cuando El Roble Agrícola S.A., compañía con más de 35 años de trayectoria en el sector de las oleaginosas, decidió especializar su actividad agroindustrial de extracción de aceites vegetales, con la participación como accionistas de un grupo de proveedores tradicionales de su núcleo palmero.',
  mision:
    'Trabajamos bajo los mejores estándares de calidad para desarrollar y administrar de forma sostenible nuestros procesos, logrando eficiencia en la producción y fomentando oportunidades de crecimiento integral para nuestros colaboradores y la comunidad de la zona de influencia.',
};

export const VALORES = [
  { nombre: 'Honestidad', texto: 'Actuamos con la verdad, honradez y claridad sobre los procesos, orientados al respeto de la compañía, nuestros colaboradores y nuestro entorno.' },
  { nombre: 'Respeto', texto: 'Es el lenguaje corporativo de la compañía: reconocer la dignidad de la empresa, los colaboradores y todos los actores que participan e interactúan con ella.' },
  { nombre: 'Responsabilidad', texto: 'Nos permite cumplir, actuar, reflexionar, administrar, orientar y valorar los actos desarrollados dentro y fuera de la compañía, orientados a su mejoramiento continuo.' },
  { nombre: 'Lealtad', texto: 'Honramos y respetamos la confianza otorgada por la compañía, nuestros colaboradores y la comunidad. No defraudamos a quienes confían en nosotros.' },
  { nombre: 'Humildad', texto: 'Honramos la cualidad de ser modestos y respetuosos.' },
  { nombre: 'Laboriosidad', texto: 'Promovemos el gusto por trabajar y esforzarnos en conseguir los objetivos sin rendirnos.' },
  { nombre: 'Prudencia', texto: 'Actuamos de forma justa, disciplinada y con cautela.' },
  { nombre: 'Tolerancia', texto: 'Somos una organización donde los actos deben ser justos y objetivos.' },
];

export interface Bloque {
  slug: string;
  titulo: string;
  resumen: string;
  texto: string;
  puntos?: string[];
  /** Sin foto, el bloque va solo con texto. */
  foto?: Foto;
  alt?: string;
  /** Segunda foto, apaisada, debajo del texto. */
  foto2?: Foto;
  alt2?: string;
}

export const PRODUCTOS: Bloque[] = [
  {
    slug: 'aceite-crudo-de-palma',
    titulo: 'Aceite crudo de palma',
    resumen: 'Del mesocarpio del fruto de palma.',
    texto:
      'Aceite de origen vegetal que se obtiene del mesocarpio del fruto de la palma Elaeis guineensis, por procesos de extracción mecánica o por solventes.',
    puntos: ['Productos de limpieza', 'Cosméticos', 'Alimentos', 'Industria oleoquímica'],
    foto: 'racimo',
    alt: 'Racimo de fruto fresco de palma de aceite',
  },
  {
    slug: 'aceite-crudo-de-palmiste',
    titulo: 'Aceite crudo de palmiste',
    resumen: 'De la almendra del fruto.',
    texto:
      'Aceite de origen vegetal que se obtiene de la almendra (palmiste) del fruto de la palma Elaeis guineensis, por procesos de extracción mecánica o por solventes.',
    puntos: ['Productos de limpieza', 'Cosméticos', 'Alimentos', 'Industria oleoquímica'],
    foto: 'almendras',
    alt: 'Almendras de palma de aceite (palmiste)',
  },
  {
    slug: 'torta-de-palmiste',
    titulo: 'Torta de palmiste',
    resumen: 'Energía y proteína para nutrición animal.',
    texto:
      'Se obtiene a partir de la almendra del fruto de palma de aceite. Es una gran fuente de energía y proteínas, por lo que se utiliza como materia prima para la producción de concentrados para animales, especialmente en el sector ganadero.',
    puntos: ['Concentrados para animales', 'Sector ganadero'],
    foto: 'torta',
    alt: 'Torta de palmiste en la planta',
  },
  {
    slug: 'biomasas',
    titulo: 'Biomasas',
    resumen: 'Cascarilla, fibra y raquis.',
    texto:
      'Biomasa que resulta del proceso de extracción: la cascarilla que recubre la almendra, la fibra del mesocarpio y el raquis del racimo.',
    foto: 'biomasa',
    alt: 'Biomasa de palma acopiada en la planta',
    foto2: 'cascarilla',
    alt2: 'Cascarilla de palmiste',
  },
];

export const SERVICIOS: Bloque[] = [
  {
    slug: 'asistencia-tecnica',
    titulo: 'Asistencia técnica',
    resumen: 'Manejo agronómico de las plantaciones proveedoras.',
    texto: 'Asistencia técnica integral para el manejo agronómico de nuestras plantaciones proveedoras de racimos de fruta fresca (RFF).',
    foto: 'asistencia',
    alt: 'Visita de asistencia técnica en un cultivo de palma',
  },
  {
    slug: 'servicio-de-recoleccion',
    titulo: 'Servicio de recolección',
    resumen: 'Recogemos la fruta en el núcleo palmero.',
    texto: 'Como valor agregado, ofrecemos el servicio de recolección de racimos de fruta fresca a nuestros proveedores del núcleo palmero.',
    foto: 'cultivo',
    alt: 'Racimos cosechados en un cultivo de palma',
  },
  {
    slug: 'estandares-de-sostenibilidad',
    titulo: 'Asesoría en estándares de sostenibilidad',
    resumen: 'Acompañamos a los proveedores de fruta.',
    texto: 'Asesoramos a nuestros proveedores de fruta en la implementación de estándares de sostenibilidad.',
    foto: 'flores',
    alt: 'Cultivo de palma con plantas en flor entre las calles',
  },
];

export const DEPARTAMENTOS: Bloque[] = [
  {
    slug: 'direccion-de-planta',
    titulo: 'Dirección de Planta',
    resumen: 'Procesamiento, mantenimiento, calidad y manejo ambiental.',
    texto:
      'Responsable del procesamiento del fruto de palma africana para la extracción de aceite crudo, aceite de palmiste y torta de palmiste.',
    puntos: [
      'Mantenimiento de la maquinaria industrial de la planta de beneficio',
      'Control de calidad del proceso y de los productos terminados',
      'Manejo ambiental de residuos y desechos del proceso productivo',
    ],
    foto: 'planta-interior',
    alt: 'Interior de la planta de beneficio de Morano Oleo',
  },
  {
    slug: 'logistica',
    titulo: 'Logística',
    resumen: 'Transporte de fruta, vehículos y maquinaria pesada.',
    texto: 'Responsable de la logística de transporte para la recogida de fruta.',
    puntos: ['Mantenimiento de vehículos', 'Manejo de la maquinaria pesada'],
    foto: 'logistica',
    alt: 'Tractor en un cultivo de palma',
  },
  {
    slug: 'agronomico',
    titulo: 'Agronómico',
    resumen: 'Asistencia técnica a proveedores de fruta.',
    texto:
      'Responsable del servicio de asistencia técnica a los proveedores de fruta, velando por la sanidad vegetal y la adecuada implementación de buenas prácticas agrícolas.',
    puntos: ['Sanidad vegetal', 'Buenas prácticas agrícolas', 'Elaboración y comercialización de productos biológicos'],
    foto: 'cosecha',
    alt: 'Trabajador con un racimo de palma recién cosechado',
  },
  {
    slug: 'relaciones-corporativas',
    titulo: 'Relaciones Corporativas',
    resumen: 'Colaboradores, proveedores de fruta y comunidad.',
    texto:
      'Responsable de las relaciones estratégicas de la compañía con colaboradores, proveedores de fruta y comunidad, a través de procesos de bienestar integral, satisfacción al cliente, seguridad industrial y salud ocupacional.',
    puntos: ['Bienestar integral', 'Satisfacción al cliente', 'Seguridad industrial y salud ocupacional', 'Estandarización y certificación'],
    foto: 'n-encuentro-2',
    alt: 'II Encuentro Conexión Núcleo Palmero de Morano Oleo',
  },
  {
    slug: 'administrativo-y-financiero',
    titulo: 'Administrativo y Financiero',
    resumen: 'Tesorería, contabilidad, compras y sistemas.',
    texto: 'Responsable del manejo administrativo y financiero de la organización.',
    puntos: ['Tesorería y contabilidad', 'Compras: provisión de insumos y materiales', 'Sistemas: hardware y desarrollo de software'],
    foto: 'planta-aerea-2',
    alt: 'Vista aérea de la planta de beneficio entre cultivos de palma',
  },
];

export const POLITICAS = [
  {
    slug: 'calidad',
    titulo: 'Política de calidad',
    texto: [
      'En Morano Oleo fundamentamos nuestras actividades productivas y administrativas en la satisfacción de las necesidades y expectativas de nuestros clientes, aplicando la mejora continua en nuestros procesos e impulsando el desarrollo socioeconómico del sector mediante alianzas estratégicas con el núcleo de interés, al que brindamos la asistencia técnica necesaria para asegurar la adopción de las mejores prácticas en el cultivo, la cosecha y el procesamiento del fruto de la palma de aceite.',
    ],
  },
  {
    slug: 'seguridad-y-salud-en-el-trabajo',
    titulo: 'Política de seguridad y salud en el trabajo',
    texto: [
      'Promovemos una cultura de seguridad y salud en el trabajo, para lo cual desarrollamos planes de formación, entrenamiento y capacitación de nuestros funcionarios. Nuestras actividades se desarrollan con base en la identificación, evaluación, mitigación o eliminación de los riesgos presentes en los diferentes procesos, así como en el mejoramiento continuo.',
    ],
  },
  {
    slug: 'sostenibilidad',
    titulo: 'Política de sostenibilidad',
    texto: [
      'Generamos valor a la agroindustria palmera a través de relaciones sólidas, confiables y de largo plazo con nuestros clientes, proveedores, accionistas y grupos de interés. Promovemos una agroindustria de la palma de aceite sostenible, a través de un actuar responsable en lo social, en lo ambiental y en lo productivo.',
      'Promovemos un sistema de producción y comercialización de aceite de palma sostenible en toda la cadena de valor, enmarcado en las exigencias de sostenibilidad del mercado y en los estándares internacionales vigentes, con programas y acciones basados en la cultura del mejoramiento continuo de todos nuestros procesos.',
    ],
  },
  {
    slug: 'prevencion-de-alcohol-y-drogas',
    titulo: 'Política de prevención de alcohol y drogas',
    texto: [
      'El compromiso de la gerencia con la protección y la integridad de sus colaboradores nos impulsa a proveer y mantener un ambiente de trabajo sano, seguro y productivo, mediante procesos de formación, prevención e intervención que promuevan la toma de conciencia sobre el impacto del uso o abuso de alcohol y drogas.',
    ],
  },
  {
    slug: 'seguridad-vial',
    titulo: 'Política de seguridad vial',
    texto: [
      'Morano Oleo se compromete a establecer actividades de promoción y prevención de accidentes que puedan afectar la integridad física, mental y social de las personas, mediante políticas institucionales enmarcadas en el Plan Nacional de Seguridad Vial.',
      'Todo el personal que labora en Morano Oleo debe conocer, respetar y cumplir el Código Nacional de Tránsito Terrestre y las demás normas vigentes relacionadas con la seguridad vial en Colombia, teniendo en cuenta el rol que cada persona representa para la seguridad de las operaciones de transporte.',
    ],
  },
];
export const POLITICAS_CIERRE =
  'Para ello nos apoyamos en una infraestructura adecuada, talento humano competente y una oportuna provisión de recursos que faciliten el cumplimiento de los requisitos aplicables y el logro de los resultados planificados.';

export const SOSTENIBILIDAD = {
  intro:
    'Fundamentamos nuestros ejes de trabajo a partir de los impactos y necesidades identificados en nuestras zonas de influencia. Trabajamos con fuerza en el emprendimiento, a través de la consolidación de una asociación de mujeres emprendedoras, y continuamos trabajando con niños, generando espacios de aprendizaje, recreación y disciplina.',
  ejes: ['Educación', 'Recreación', 'Medio ambiente', 'Emprendimiento'],
  programas: [
    {
      eje: 'Educación',
      titulo: 'Fomento lector',
      texto: 'Niños y niñas de 4 a 12 años del corregimiento de Tucurinca, con actividades para entrenar la comprensión lectora, la creatividad, la redacción y la escritura.',
      foto: 'p-fomento' as Foto,
    },
    {
      eje: 'Educación',
      titulo: 'Orientación vocacional',
      texto: 'Sensibiliza a los jóvenes de Tucurinca que cursan su último grado de secundaria sobre su posición dentro de la sociedad, sus deberes y sus derechos.',
      foto: 'p-vocacional' as Foto,
    },
    {
      eje: 'Recreación',
      titulo: 'Taekwondo',
      texto: 'Para la población infantil de Tucurinca: ejercicios para mejorar la coordinación y preparar a los participantes para su primer encuentro de combate con niños de otra escuela.',
      foto: 'p-taekwondo' as Foto,
    },
    {
      eje: 'Recreación',
      titulo: 'Cuento-terapia',
      texto: 'Para el adulto mayor de Guacamayal (Zona Bananera): habilidades psicomotoras, destrezas físicas y psíquicas, autoestima, autocuidado, salud, bienestar y desarrollo cognitivo.',
      foto: 'p-cuento' as Foto,
    },
    {
      eje: 'Medio ambiente',
      titulo: 'Sembratón',
      texto: 'Reforestamos para repoblar zonas que necesitan arborización y fomentar el cuidado del medio ambiente.',
      foto: 'p-sembraton' as Foto,
    },
  ],
  asomuetuc: {
    titulo: 'Asomuetuc',
    subtitulo: 'Asociación de Mujeres Emprendedoras de Tucurinca',
    texto: [
      'Nuestro proyecto modelo impulsa la equidad de género, el emprendimiento y la generación de ingresos en el núcleo palmero. La asociación nace en el programa de emprendimiento y empresarismo iniciado en 2015 para llevar desarrollo económico a las zonas de influencia del núcleo palmero de El Roble, con formación en desarrollo empresarial, decoración de eventos, arreglos navideños, cocina saludable y buenas prácticas de manipulación de alimentos.',
      'En junio de 2018 se formalizó como la primera asociación de mujeres emprendedoras de Tucurinca, impulsada y acompañada por Morano Oleo y su fundación Fundepalma. Sus clientes principales son empresas del núcleo de El Roble, y ha ganado reconocimiento en colegios, extractoras y fincas con el suministro de comidas, refrigerios, pasabocas, decoración y organización de eventos y capacitaciones.',
    ],
    telefonos: [
      { texto: '317 590 7017', href: 'tel:+573175907017' },
      { texto: '313 753 3158', href: 'tel:+573137533158' },
    ],
  },
  ambiental: [
    'La realización de un estudio de impacto ambiental de las actividades de producción de aceite de palma de Morano Oleo es un compromiso que viene fortaleciéndose desde hace varios años.',
    'La compañía fortalece sus compromisos con la sostenibilidad de sus actividades agroindustriales y fomenta la conservación y protección del medio ambiente con un Sistema de Gestión Ambiental para la mitigación de los impactos, en cumplimiento de la normativa nacional de extracción de aceite vegetal de palma, en especial la relacionada con los vertimientos de los efluentes del proceso y las emisiones atmosféricas.',
  ],
  iscc:
    'Morano Oleo cuenta con la certificación ISCC (International Sustainability and Carbon Certification), estándar internacional de sostenibilidad y trazabilidad para cadenas de suministro de materias primas renovables.',
};

export const PQRS = {
  intro:
    'De acuerdo con nuestra política de transparencia, usted puede solicitar información de dominio público y presentar peticiones, quejas, reclamos o sugerencias a través de los canales definidos.',
  buzones: [
    'Planta extractora',
    'Oficina principal en Santa Marta',
    'Oficinas de Asopalmag en Guacamayal',
    'Oficinas de Asopalmag cerca de la estación de Sevilla',
  ],
  publicos: [
    'Títulos de propiedad',
    'Plan de salud y seguridad industrial',
    'Resultados de evaluaciones de impacto ambiental y social y sus planes de mejora',
    'Documentación sobre las áreas de alto valor de conservación y altas reservas de carbono',
    'Planes de prevención y reducción de la contaminación',
    'Planes de mejora continua',
    'Programa de capacitación',
    'Informes de auditoría',
    'Detalles de reclamos y quejas',
    'Procedimientos de negociación',
    'Resumen público del informe de evaluación de la certificación',
    'Política integral de sostenibilidad (ambiental y de responsabilidad social)',
    'Procedimiento de PQRS',
    'Plan de comunicaciones',
    'Derechos consuetudinarios, de uso o tradición identificados y metodologías de identificación',
    'Procedimiento de solución de conflictos y justa compensación',
    'Código de ética',
    'Procedimientos operativos estándar',
  ],
  confidenciales: ['Presupuestos', 'Documentos financieros', 'Información personal de trabajadores, proveedores y contratistas'],
  plazos: [
    'Cualquier persona puede presentar su solicitud de manera anónima o identificándose. La empresa responderá en un máximo de 15 días hábiles y, si lo considera pertinente, informará por teléfono sobre el avance a quien hizo la solicitud.',
    'Las solicitudes anónimas se responden mediante comunicados externos por correo electrónico, WhatsApp o en las carteleras informativas.',
  ],
};

/** Comunicados (PDF) publicados en el blog de la web anterior; mismas direcciones. */
export interface Comunicado {
  slug: string;
  titulo: string;
  fecha: string; // publicación en la web
  documento?: string; // fecha del documento
  resumen: string;
  pdf: string; // public/docs/comunicados/
  kb: number;
}
export const COMUNICADOS: Comunicado[] = [
  {
    slug: 'acta-morano-oleo',
    titulo: 'Acta Morano Oleo',
    fecha: '2025-11-07',
    resumen: 'Acta radicada con el número 2025-04-006136.',
    pdf: 'ACTA-MORANO-OLEO-2025-04-006136.pdf',
    kb: 369,
  },
  {
    slug: '240229-aviso-de-reorganizacion-extractora-el-roble',
    titulo: 'Aviso de reorganización de Extractora El Roble',
    fecha: '2024-05-08',
    documento: '2024-02-29',
    resumen:
      'Aviso de la Superintendencia de Sociedades sobre la admisión de Extractora El Roble S.A.S. al proceso de reorganización de la Ley 1116 de 2006.',
    pdf: '240229-Aviso-de-reorganizacion-Extractora-El-Roble.pdf',
    kb: 307,
  },
  {
    slug: '240227-auto-resuelve-solicitud-de-adicion',
    titulo: 'Auto que resuelve la solicitud de adición',
    fecha: '2024-05-08',
    documento: '2024-02-27',
    resumen: 'Auto No. 2024-04-000798 de la Superintendencia de Sociedades, que adiciona el auto de admisión.',
    pdf: '240227-Auto-resuelve-solicitud-de-adicion.pdf',
    kb: 396,
  },
  {
    slug: '240215-auto-admision',
    titulo: 'Auto de admisión',
    fecha: '2024-05-08',
    documento: '2024-02-15',
    resumen: 'Auto No. 2024-04-000577 de la Superintendencia de Sociedades, que admite el proceso de reorganización.',
    pdf: '240215-Auto-admision.pdf',
    kb: 491,
  },
  {
    slug: 'carta-acreedores',
    titulo: 'Carta a los acreedores',
    fecha: '2024-05-08',
    resumen: 'Comunicación dirigida a los acreedores dentro del proceso de reorganización.',
    pdf: '0.Carta-Acreedores.pdf',
    kb: 315,
  },
];

/** Noticias de Morano Oleo publicadas en moranogruppo.com (enlazan allí). */
export const NOTICIAS_GRUPPO: { titulo: string; url: string; foto: Foto; resumen: string }[] = [
  {
    titulo: 'II Encuentro Conexión Núcleo Palmero de Morano Oleo',
    url: 'https://moranogruppo.com/ii-encuentro-conexion-nucleo-palmero-de-morano-oleo/',
    foto: 'n-encuentro-2',
    resumen: 'Un espacio para fortalecer la relación con nuestros aliados estratégicos del núcleo palmero.',
  },
  {
    titulo: 'Morano impulsa la educación ambiental en la Zona Bananera',
    url: 'https://moranogruppo.com/morano-impulsa-la-educacion-ambiental-en-la-zona-bananera/',
    foto: 'n-educacion',
    resumen: 'Charla sobre educación ambiental con estudiantes de grado 11 de la IED Soplador.',
  },
  {
    titulo: 'Nueva alianza entre Morano y Nitrofert para impulsar a los palmicultores',
    url: 'https://moranogruppo.com/nueva-alianza-entre-morano-y-nitrofert-para-impulsar-a-los-palmicultores/',
    foto: 'n-nitrofert',
    resumen: 'Una alianza para que los palmicultores accedan a financiamiento innovador.',
  },
  {
    titulo: 'Morano Óleo realiza el I Encuentro Conexión Núcleo Palmero',
    url: 'https://moranogruppo.com/morano-oleo-realiza-el-i-encuentro-conexion-nucleo-palmero-para-fortalecer-el-sector/',
    foto: 'n-encuentro-1',
    resumen: 'Productores y aliados reunidos para impulsar el crecimiento y la innovación en la agroindustria.',
  },
];

const largo = new Intl.DateTimeFormat('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const fecha = (iso: string) => largo.format(new Date(`${iso}T00:00:00Z`));
