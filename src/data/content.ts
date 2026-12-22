// Contenido de la web: áreas de práctica, preguntas frecuentes, temas del blog y publicaciones de Instagram.

export const areas = [
  {
    id: 'penal',
    slug: 'derecho-penal',
    photo: '/areas/penal.webp',
    alt: 'Derecho Penal: defensa técnica en el proceso penal venezolano',
    title: 'Derecho Penal',
    featured: true,
    icon: 'scale',
    image: 'Mazo de juez o sala de audiencias en penumbra',
    text: 'Defensa técnica en todas las fases del proceso: investigación, fase intermedia, juicio y ejecución. Asistencia en audiencias de presentación y medidas cautelares, recursos de apelación, y denuncias y querellas para víctimas.',
    seoTitle: 'Abogados penalistas en Venezuela · Defensa penal',
    seoDescription: 'Defensa penal en Caracas y toda Venezuela: detenciones, audiencias de presentación, juicio, recursos y querellas. Primera consulta gratuita, 24 horas.',
    intro: 'Cuando un familiar es detenido o recibes una citación de la Fiscalía, las primeras horas son decisivas. La Constitución exige que toda persona detenida sea presentada ante un juez en un máximo de 48 horas (art. 44) y garantiza el derecho a la defensa en todo estado del proceso (art. 49). Te acompañamos con rigor técnico en cada fase: investigación, fase intermedia, juicio y ejecución de la pena.',
    services: [
      'asistencia en audiencias de presentación',
      'medidas cautelares y su revisión',
      'defensa en juicio',
      'recursos de apelación y casación',
      'denuncias y querellas para víctimas',
      'delitos informáticos, estafa, drogas, delitos contra las personas y la propiedad',
      'revisión de retardo procesal',
    ],
  },
  {
    id: 'civil',
    slug: 'derecho-civil',
    photo: '/areas/civil.webp',
    alt: 'Derecho Civil: contratos, herencias y desalojos',
    title: 'Derecho Civil',
    icon: 'doc',
    image: 'Firma de un contrato o llaves de un inmueble',
    text: 'Demandas y contestaciones, cobro de bolívares, contratos, desalojos, partición de bienes, sucesiones y redacción de documentos.',
    seoTitle: 'Abogados civiles en Venezuela · Contratos, herencias, desalojos',
    seoDescription: 'Demandas, cobro de dinero, contratos, desalojos, herencias y partición de bienes en Venezuela. Primera consulta gratuita.',
    intro: 'Los conflictos por dinero, inmuebles o herencias se resuelven mejor con documentos claros y una estrategia a tiempo. Te ayudamos a prevenir problemas con contratos bien redactados y, cuando el conflicto ya existe, a defender tus derechos ante los tribunales civiles.',
    services: [
      'demandas y contestaciones',
      'cobro de bolívares y divisas',
      'redacción y revisión de contratos',
      'arrendamientos y desalojos',
      'sucesiones, declaraciones sucesorales y partición de herencias',
      'documentos de compraventa',
    ],
  },
  {
    id: 'funcionarial',
    slug: 'derecho-funcionarial',
    photo: '/areas/funcionarial.webp',
    alt: 'Derecho Funcionarial: defensa de funcionarios públicos y policiales',
    title: 'Derecho Funcionarial',
    icon: 'badge',
    image: 'Expediente con sellos sobre un escritorio',
    text: 'Defensa de funcionarios públicos y policiales en procedimientos disciplinarios, destituciones, sanciones, jubilaciones y reclamos de beneficios, en vía administrativa y ante la jurisdicción contencioso-administrativa.',
    seoTitle: 'Abogados para funcionarios públicos y policiales en Venezuela',
    seoDescription: 'Defensa de funcionarios en procedimientos disciplinarios, destituciones, jubilaciones y querellas funcionariales. Primera consulta gratuita.',
    intro: 'Si eres funcionario de carrera, tienes derecho a la estabilidad y a defenderte antes de cualquier sanción (Ley del Estatuto de la Función Pública). Los lapsos son cortos: para la querella funcionarial solo hay tres meses desde la notificación. Te acompañamos desde el primer acto del procedimiento.',
    services: [
      'descargos en procedimientos disciplinarios',
      'querellas contra destituciones y retiros',
      'jubilaciones y pensiones',
      'reclamo de beneficios',
      'defensa de funcionarios policiales',
    ],
  },
  {
    id: 'administrativo',
    slug: 'derecho-administrativo',
    photo: '/areas/administrativo.webp',
    alt: 'Derecho Administrativo: recursos ante la Administración Pública',
    title: 'Derecho Administrativo',
    icon: 'building',
    image: 'Fachada de edificio público con columnas',
    text: 'Recursos contra actos de la administración pública, permisos y procedimientos ante organismos del Estado, y demandas contencioso-administrativas.',
    seoTitle: 'Abogados en derecho administrativo en Venezuela',
    seoDescription: 'Recursos contra actos de la Administración Pública, permisos, trámites y demandas contencioso-administrativas en Venezuela.',
    intro: 'Cuando un organismo del Estado te niega un permiso, te sanciona o no responde, la ley te da vías para reclamar. Te asesoramos en el procedimiento administrativo y, si hace falta, ante la jurisdicción contencioso-administrativa.',
    services: [
      'recursos administrativos',
      'trámites y permisos ante organismos públicos',
      'demandas de nulidad',
      'reclamos por abstención o silencio de la Administración',
    ],
  },
  {
    id: 'mercantil',
    slug: 'derecho-mercantil',
    photo: '/areas/mercantil.webp',
    alt: 'Derecho Mercantil: empresas y contratos comerciales',
    title: 'Derecho Mercantil',
    icon: 'briefcase',
    image: 'Reunión de negocios en una oficina',
    text: 'Constitución y modificación de compañías, actas de asamblea, contratos comerciales y cobro de deudas entre empresas.',
    seoTitle: 'Abogados mercantiles en Venezuela · Empresas y contratos',
    seoDescription: 'Constitución de compañías, actas de asamblea, contratos comerciales y cobro de deudas entre empresas en Venezuela.',
    intro: 'Una empresa bien constituida y con contratos claros evita conflictos costosos. Acompañamos a emprendedores y empresas desde su registro hasta la defensa de sus intereses frente a clientes y proveedores.',
    services: [
      'constitución y modificación de compañías',
      'actas de asamblea',
      'contratos comerciales',
      'cobro de deudas entre empresas',
      'asesoría a emprendedores y comercios',
    ],
  },
  {
    id: 'laboral',
    slug: 'derecho-laboral',
    photo: '/areas/laboral.webp',
    alt: 'Derecho Laboral: prestaciones sociales y despidos',
    title: 'Derecho Laboral',
    icon: 'hammer',
    image: 'Persona revisando un recibo de pago',
    text: 'Cálculo y reclamo de prestaciones sociales, despidos injustificados, calificación de despido y asesoría a trabajadores y patronos.',
    seoTitle: 'Abogados laborales en Venezuela · Prestaciones y despidos',
    seoDescription: 'Cálculo y reclamo de prestaciones sociales, despidos injustificados, renuncias forzadas y reenganche en Venezuela. Primera consulta gratuita.',
    intro: 'Las prestaciones sociales son un derecho (Constitución, art. 92) y deben pagarse en los 5 días siguientes al fin de la relación de trabajo (LOTTT, art. 142). Si te despidieron, te obligaron a renunciar o te pagaron incompleto, revisamos tu caso. También asesoramos a patronos para cumplir la ley.',
    services: [
      'cálculo y reclamo de prestaciones',
      'despidos injustificados y reenganche',
      'renuncias forzadas',
      'calificación de despido',
      'asesoría a trabajadores y patronos',
    ],
  },
  {
    id: 'familia',
    slug: 'familia-lopnna',
    photo: '/areas/familia.webp',
    alt: 'Familia y LOPNNA: divorcio, manutención y convivencia familiar',
    title: 'Familia y LOPNNA',
    icon: 'family',
    image: 'Manos de un adulto y un niño, sin rostros',
    text: 'Divorcios, obligación de manutención, régimen de convivencia familiar, responsabilidad de crianza y colocación familiar.',
    seoTitle: 'Abogados de familia en Venezuela · Divorcio y manutención',
    seoDescription: 'Divorcio por mutuo acuerdo o desafecto, manutención, régimen de convivencia, custodia y permisos de viaje. También desde el exterior.',
    intro: 'Los asuntos de familia necesitan firmeza y sensibilidad. Te acompañamos en divorcios, manutención y convivencia familiar, siempre con el interés superior de los niños como prioridad (LOPNNA). Si vives fuera del país, muchos trámites pueden hacerse mediante un poder.',
    services: [
      'divorcio por mutuo acuerdo y por desafecto',
      'obligación de manutención',
      'régimen de convivencia familiar',
      'responsabilidad de crianza',
      'permisos de viaje de menores',
      'colocación familiar',
    ],
  },
];

export const faqs = [
  { q: '¿La primera consulta tiene costo?', a: 'No. La primera consulta es gratuita: escuchamos tu caso y te explicamos tus opciones.' },
  { q: '¿Atienden fuera de Caracas?', a: 'Sí. Damos asesoría en línea por WhatsApp, videollamada o correo en toda Venezuela y también a venezolanos en el exterior. Además atendemos de forma presencial en nuestra oficina de Caracas.' },
  { q: 'Vivo fuera de Venezuela, ¿pueden ayudarme?', a: 'Sí. Atendemos en línea a venezolanos en cualquier país en asuntos regidos por la ley venezolana. En muchos casos basta con un poder para que te representemos sin que tengas que viajar.' },
  { q: '¿Qué debo tener a mano para la consulta?', a: 'Tu cédula y cualquier documento del caso: actas, citaciones, notificaciones, contratos o sentencias.' },
  { q: 'Detuvieron a un familiar, ¿qué hago?', a: 'Escríbenos de inmediato. La Constitución establece que el detenido debe ser presentado ante un juez en un máximo de 48 horas, y la defensa debe estar lista para esa audiencia.' },
  { q: 'Soy funcionario y me abrieron un procedimiento disciplinario, ¿qué hago?', a: 'Busca asesoría desde que recibas la notificación. Los lapsos para presentar descargos y pruebas son cortos.' },
  { q: '¿Puede la policía revisar mi vehículo sin testigos?', a: 'El Código Orgánico Procesal Penal permite la inspección cuando hay motivos suficientes. Los testigos no son obligatorios, pero el funcionario debe procurarlos e informarte qué busca.' },
  { q: '¿Pueden entrar a mi casa sin orden judicial?', a: 'Como regla, no: la Constitución protege la inviolabilidad del hogar. La ley prevé excepciones puntuales, como impedir un delito en curso o capturar a alguien que viene siendo perseguido.' },
  { q: '¿Cómo se fijan los honorarios?', a: 'Según el tipo y la complejidad del caso. Se acuerdan por escrito antes de empezar.' },
  { q: '¿Cómo se pagan los honorarios?', a: 'En dólares estadounidenses o en bolívares, por Zelle, Pago Móvil o Binance. El monto se acuerda por escrito antes de empezar.' },
  { q: '¿Mi información es confidencial?', a: 'Sí. Todo lo que nos cuentes está protegido por el secreto profesional.' },
];

/** Lo que más nos consultan los venezolanos en el exterior (sección #exterior). */
export const exteriorTopics = [
  { t: 'Poderes desde el exterior.', d: 'Te explicamos qué poder necesitas y cómo otorgarlo en el consulado o ante notario con apostilla, para que podamos representarte.' },
  { t: 'Herencias y partición de bienes.', d: 'Declaraciones sucesorales, partición amistosa o judicial de una casa o un terreno en Venezuela, aunque los herederos vivan en países distintos.' },
  { t: 'Manutención de tus hijos.', d: 'Reclamarla si el otro padre se fue del país, o regularizar tu obligación si eres tú quien vive afuera (LOPNNA).' },
  { t: 'Divorcio desde el exterior.', d: 'Por mutuo acuerdo o por desafecto, mediante un poder.' },
  { t: 'Permisos de viaje de menores', d: 'y autorizaciones del otro progenitor.' },
  { t: 'Compra, venta y alquiler de inmuebles', d: 'en Venezuela, y redacción y revisión de contratos.' },
  { t: 'Causas penales de familiares detenidos', d: 'en Venezuela: te mantenemos informado en cada paso.' },
  { t: 'Apostilla y legalización', d: 'de documentos venezolanos para usarlos en otro país.' },
];

export const ARTICLE_CLOSING =
  'Contenido informativo. Cada caso es distinto. Escríbenos por WhatsApp al +58 426-229-2862; la primera consulta es gratuita.';

type Block = { p: string } | { ul: string[] };

export const articles: {
  slug: string;
  area: string;
  title: string;
  description: string;
  body: Block[];
}[] = [
  {
    slug: 'allanamiento-sin-orden',
    area: 'penal',
    title: '¿Pueden entrar a tu casa sin orden judicial?',
    description: 'Tu hogar es inviolable. Cuándo se necesita orden de un juez para registrar una vivienda, cuáles son las excepciones y qué hacer si ocurre.',
    body: [
      { p: 'Tu hogar es inviolable: así lo dice la Constitución en su artículo 47. Por regla general, para registrar una vivienda hace falta una orden escrita de un juez, entregarte una copia y contar con dos testigos que no tengan relación con los funcionarios.' },
      { p: 'El Código Orgánico Procesal Penal (art. 196) admite solo dos excepciones: impedir que un delito se cometa o continúe, y perseguir a una persona para aprehenderla.' },
      { p: '<strong>Qué hacer si ocurre:</strong> anota la hora, los nombres de los funcionarios y de los testigos; pide ver la orden; lee el acta completa antes de firmarla y deja constancia de lo que no sea cierto.' },
      { p: 'Si el registro no cumplió la ley, la defensa puede pedir la nulidad de esa actuación. Eso no ocurre de forma automática: hay que plantearlo a tiempo ante el juez.' },
    ],
  },
  {
    slug: 'detencion-48-horas',
    area: 'penal',
    title: 'Detuvieron a un familiar: el reloj de las 48 horas',
    description: 'Plazos tras una detención en flagrancia: 12 horas para la Fiscalía y 36 más para presentarlo ante un juez. Derechos del detenido y qué hacer.',
    body: [
      { p: 'Cuando detienen a alguien en flagrancia, la policía tiene 12 horas para ponerlo a la orden del Ministerio Público, y la Fiscalía 36 horas más para presentarlo ante un juez. En total, 48 horas (Constitución, art. 44; COPP, art. 373).' },
      { p: '<strong>Sus derechos:</strong> comunicarse con su familia y con un abogado de confianza, y que la familia sepa dónde está.' },
      { p: '<strong>Qué hacer:</strong> anota la hora y el lugar de la detención y los nombres de los funcionarios; reúne su cédula y cualquier documento útil; busca un abogado antes de la audiencia de presentación, porque allí se decide la medida que se le impondrá mientras dura el proceso.' },
    ],
  },
  {
    slug: 'manutencion-padre-en-el-exterior',
    area: 'familia',
    title: 'Se fue del país y no pasa la manutención',
    description: 'Irse de Venezuela no elimina la obligación de manutención. Qué incluye, desde cuándo se debe y qué pruebas reunir para reclamarla.',
    body: [
      { p: 'Irse de Venezuela no elimina la obligación con los hijos. La manutención corresponde al padre y a la madre, vivan donde vivan, e incluye alimentación, vivienda, vestido, educación, salud y recreación (LOPNNA, arts. 365 y 366).' },
      { p: 'Según el criterio del Tribunal Supremo de Justicia, la manutención se debe desde que se presenta la demanda. Por eso conviene no esperar.' },
      { p: '<strong>Tus pruebas:</strong> mensajes, facturas de gastos del niño y comprobantes de las transferencias recibidas o no recibidas.' },
      { p: 'Si eres tú quien vive afuera y quieres regularizar tu situación, también podemos ayudarte a fijar un monto justo.' },
    ],
  },
  {
    slug: 'deuda-no-es-estafa',
    area: 'penal',
    title: 'Te denunciaron por estafa por una deuda',
    description: 'Deber dinero no es, por sí solo, un delito. Cuándo hay estafa según el Código Penal y qué hacer si recibes una citación de la Fiscalía.',
    body: [
      { p: 'Deber dinero no es, por sí solo, un delito. Para que haya estafa tiene que haber engaño: alguien que, con artificios, hace caer a otro en un error para obtener un provecho injusto (Código Penal, art. 462). Incumplir un pago sin ese engaño es un asunto civil o mercantil.' },
      { p: 'La Sala Constitucional del TSJ ha calificado como “terrorismo judicial” el uso de la vía penal para resolver conflictos de esa naturaleza (sentencia 1904 del 26-11-2025).' },
      { p: '<strong>Importante:</strong> no ignores la citación de la Fiscalía. Reúne el contrato, los pagos y los mensajes, y asiste acompañado de un abogado.' },
    ],
  },
  {
    slug: 'prestaciones-sociales',
    area: 'laboral',
    title: 'Te botaron y no te pagan las prestaciones',
    description: 'Las prestaciones sociales son un derecho: plazo de pago, intereses de mora, liquidaciones incompletas y tiempo para reclamar según la LOTTT.',
    body: [
      { p: 'Las prestaciones sociales son un derecho, no un favor (Constitución, art. 92). La LOTTT establece:' },
      {
        ul: [
          'Deben pagarse en los 5 días siguientes al fin de la relación de trabajo (art. 142).',
          'Si se atrasan, generan intereses de mora.',
          'Si firmaste una liquidación incompleta, puedes reclamar la diferencia.',
          'Para reclamar las prestaciones tienes 10 años; para otros reclamos laborales, 5 (art. 51).',
        ],
      },
      { p: '<strong>Reúne:</strong> recibos de pago, contrato, constancias de trabajo y mensajes con el patrono.' },
    ],
  },
];

export const areaOptions = ['Penal', 'Civil', 'Funcionarial', 'Administrativo', 'Mercantil', 'Laboral', 'Familia y LOPNNA', 'Otro'];

// Últimas publicaciones de Instagram (orden de la cuadrícula: izquierda→derecha, arriba→abajo).
// Imágenes en public/redes/post-NN.webp (640×800).
export const instagramPosts = [
  { title: 'Delito flagrante', url: 'https://www.instagram.com/p/CBwe7x6ndub/', image: '/redes/post-01.webp' },
  { title: 'Inspección de vehículo', url: 'https://www.instagram.com/p/CBjhCqfHoS8/', image: '/redes/post-02.webp' },
  { title: 'Allanamiento', url: 'https://www.instagram.com/p/CBedG2dnfkB/', image: '/redes/post-03.webp' },
  { title: 'El dolo eventual en el delito de homicidio', url: 'https://www.instagram.com/p/CBJz2QvHksY/', image: '/redes/post-04.webp' },
  { title: 'Homicidio en la ejecución de un robo', url: 'https://www.instagram.com/p/CA3x8u8nzL8/', image: '/redes/post-05.webp' },
  { title: 'El uso de facsímil de arma de fuego', url: 'https://www.instagram.com/p/CAysMRxHxxn/', image: '/redes/post-06.webp' },
];
