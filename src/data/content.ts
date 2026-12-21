// Contenido de la web: áreas de práctica, preguntas frecuentes, temas del blog y publicaciones de Instagram.

export const areas = [
  {
    id: 'penal',
    photo: '/areas/penal.webp',
    alt: 'Abogado revisando documentos en una sala de tribunal',
    title: 'Derecho Penal',
    featured: true,
    icon: 'scale',
    image: 'Mazo de juez o sala de audiencias en penumbra',
    text: 'Defensa técnica en todas las fases del proceso: investigación, fase intermedia, juicio y ejecución. Asistencia en audiencias de presentación y medidas cautelares, recursos de apelación, y denuncias y querellas para víctimas.',
  },
  {
    id: 'civil',
    photo: '/areas/civil.webp',
    alt: 'Abogado atendiendo a una clienta en su oficina',
    title: 'Derecho Civil',
    icon: 'doc',
    image: 'Firma de un contrato o llaves de un inmueble',
    text: 'Demandas y contestaciones, cobro de bolívares, contratos, desalojos, partición de bienes, sucesiones y redacción de documentos.',
  },
  {
    id: 'funcionarial',
    photo: '/areas/funcionarial.webp',
    alt: 'Abogado asesorando a dos funcionarios policiales',
    title: 'Derecho Funcionarial',
    icon: 'badge',
    image: 'Expediente con sellos sobre un escritorio',
    text: 'Defensa de funcionarios públicos y policiales en procedimientos disciplinarios, destituciones, sanciones, jubilaciones y reclamos de beneficios, en vía administrativa y ante la jurisdicción contencioso-administrativa.',
  },
  {
    id: 'administrativo',
    photo: '/areas/administrativo.webp',
    alt: 'Abogado firmando un expediente sobre su escritorio',
    title: 'Derecho Administrativo',
    icon: 'building',
    image: 'Fachada de edificio público con columnas',
    text: 'Recursos contra actos de la administración pública, permisos y procedimientos ante organismos del Estado, y demandas contencioso-administrativas.',
  },
  {
    id: 'mercantil',
    photo: '/areas/mercantil.webp',
    alt: 'Abogado firmando un contrato',
    title: 'Derecho Mercantil',
    icon: 'briefcase',
    image: 'Reunión de negocios en una oficina',
    text: 'Constitución y modificación de compañías, actas de asamblea, contratos comerciales y cobro de deudas entre empresas.',
  },
  {
    id: 'laboral',
    photo: '/areas/laboral.webp',
    alt: 'Contrato de trabajo sobre un escritorio',
    title: 'Derecho Laboral',
    icon: 'hammer',
    image: 'Persona revisando un recibo de pago',
    text: 'Cálculo y reclamo de prestaciones sociales, despidos injustificados, calificación de despido y asesoría a trabajadores y patronos.',
  },
  {
    id: 'familia',
    photo: '/areas/familia.webp',
    alt: 'Familia jugando en la sala de su casa',
    title: 'Familia y LOPNNA',
    icon: 'family',
    image: 'Manos de un adulto y un niño, sin rostros',
    text: 'Divorcios, obligación de manutención, régimen de convivencia familiar, responsabilidad de crianza y colocación familiar.',
  },
];

export const faqs = [
  { q: '¿La primera consulta tiene costo?', a: 'No. La primera consulta es gratuita: escuchamos tu caso y te explicamos tus opciones.' },
  { q: '¿Atienden fuera de Caracas?', a: 'Sí. Damos asesoría en línea por WhatsApp, videollamada o correo en toda Venezuela. También atendemos de forma presencial en nuestra oficina de Caracas.' },
  { q: '¿Qué debo tener a mano para la consulta?', a: 'Tu cédula y cualquier documento del caso: actas, citaciones, notificaciones, contratos o sentencias.' },
  { q: 'Detuvieron a un familiar, ¿qué hago?', a: 'Escríbenos de inmediato. La Constitución establece que el detenido debe ser presentado ante un juez en un máximo de 48 horas, y la defensa debe estar lista para esa audiencia.' },
  { q: 'Soy funcionario y me abrieron un procedimiento disciplinario, ¿qué hago?', a: 'Busca asesoría desde que recibas la notificación. Los lapsos para presentar descargos y pruebas son cortos.' },
  { q: '¿Puede la policía revisar mi vehículo sin testigos?', a: 'El Código Orgánico Procesal Penal permite la inspección cuando hay motivos suficientes. Los testigos no son obligatorios, pero el funcionario debe procurarlos e informarte qué busca.' },
  { q: '¿Pueden entrar a mi casa sin orden judicial?', a: 'Como regla, no: la Constitución protege la inviolabilidad del hogar. La ley prevé excepciones puntuales, como impedir un delito en curso o capturar a alguien que viene siendo perseguido.' },
  { q: '¿Cómo se fijan los honorarios?', a: 'Según el tipo y la complejidad del caso. Se acuerdan por escrito antes de empezar.' },
  { q: '¿Mi información es confidencial?', a: 'Sí. Todo lo que nos cuentes está protegido por el secreto profesional.' },
];

export const articles = [
  { slug: 'como-se-inicia-una-investigacion-penal', title: '¿Cómo se inicia una investigación penal?' },
  { slug: 'la-denuncia-cuando-es-obligatoria', title: 'La denuncia: cuándo es obligatoria' },
  { slug: 'en-que-consiste-el-delito-flagrante', title: '¿En qué consiste el delito flagrante?' },
  { slug: 'allanamiento-sin-orden-judicial', title: 'Allanamiento sin orden judicial: las excepciones' },
  { slug: 'inspeccion-de-vehiculos', title: 'Procedimiento para la inspección de vehículos' },
  { slug: 'homicidio-intencional-dolo-eventual', title: 'Homicidio intencional a título de dolo eventual' },
  { slug: 'robo-agravado-facsimil', title: 'Robo agravado con facsímil de arma de fuego' },
  { slug: 'rina-tumultuaria', title: 'Riña tumultuaria' },
  { slug: 'complicidad-correspectiva', title: 'Complicidad correspectiva' },
  { slug: 'reconocimiento-en-rueda-de-individuos', title: 'Reconocimiento en rueda de individuos' },
  { slug: 'perturbacion-a-la-posesion-pacifica', title: 'Perturbación a la posesión pacífica' },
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
