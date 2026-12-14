// Textos de las tres opciones de «Qué hacemos» en /mercado-libre/ (laboratorio).
// TEXTO NUEVO, pendiente de aprobación. Se apoya en photoGuides, services y faqs de site.ts:
// no agrega servicios, cifras ni promesas que no estén ya publicadas.

/** Opción A — «Índice»: el servicio, tarea por tarea. */
export const whatIndex = [
  {
    id: 'foto',
    title: 'Fotografía comercial con IA',
    desc: 'A partir de tu foto de referencia generamos la portada en fondo blanco y las fotos secundarias. Nuestro equipo revisa cada imagen antes de publicarla y te decimos cuáles se hicieron con IA.',
    tags: ['Portada en fondo blanco', 'Producto en uso', 'Detalle y medidas'],
  },
  {
    id: 'titulo',
    title: 'Título y descripción',
    desc: 'Escribimos el título con producto, marca, modelo y característica principal, y una descripción clara, sin datos de contacto ni enlaces.',
    tags: ['Producto', 'Marca', 'Modelo', 'Característica'],
  },
  {
    id: 'ficha',
    title: 'Categoría y ficha técnica',
    desc: 'Ubicamos cada producto en su categoría y completamos los atributos obligatorios que pide esa categoría.',
    tags: ['Categoría correcta', 'Atributos obligatorios'],
  },
  {
    id: 'variantes',
    title: 'Variantes',
    desc: 'Agrupamos colores, tallas y modelos en una sola publicación, cada uno con sus propias fotos.',
    tags: ['Color', 'Talla', 'Modelo'],
  },
  {
    id: 'publicacion',
    title: 'Publicación y mantenimiento',
    desc: 'Cargamos los productos, revisamos incidencias y mantenemos tus fichas actualizadas.',
    tags: ['Carga', 'Incidencias', 'Actualización'],
  },
  {
    id: 'campanas',
    title: 'Campañas y promociones',
    desc: 'Gestionamos las campañas del marketplace en las que participa tu tienda y configuramos cupones y promociones.',
    tags: ['Campañas', 'Cupones', 'Promociones'],
  },
] as const;

/** Opción B — «Anatomía»: lo que cambia en una publicación. */
export const whatAnatomy = [
  { id: 'portada', title: 'Portada', desc: 'Producto centrado sobre fondo blanco, sin textos, logotipos ni marcas de agua.' },
  { id: 'galeria', title: 'Fotos secundarias', desc: 'Producto en uso, detalle y medidas. Hechas con IA a partir de tu referencia y revisadas por nuestro equipo.' },
  { id: 'titulo', title: 'Título', desc: 'Producto, marca, modelo y característica principal, en ese orden.' },
  { id: 'variantes', title: 'Variantes', desc: 'Cada color dentro de la misma publicación, con sus propias fotos.' },
  { id: 'ficha', title: 'Ficha técnica', desc: 'Atributos obligatorios completos según la categoría.' },
] as const;

/** Opción C — «Reparto»: lo que envías y lo que entregamos. */
export const whatSplit = [
  {
    topic: 'Fotos',
    you: 'Una foto de referencia de cada producto, como la tengas.',
    us: 'Portada en fondo blanco y fotos secundarias con IA, revisadas por nuestro equipo.',
  },
  {
    topic: 'Información',
    you: 'Tu lista de productos: medidas, materiales, colores y precios.',
    us: 'Título, categoría, ficha técnica y variantes completos.',
  },
  {
    topic: 'Publicación',
    you: 'Los accesos necesarios para operar tu cuenta.',
    us: 'Productos cargados, incidencias revisadas y fichas al día.',
  },
  {
    topic: 'Promociones',
    you: 'Los precios y descuentos que autorizas.',
    us: 'Campañas, cupones y promociones configurados.',
  },
] as const;

export const whatSplitNote = {
  title: 'Tu cuenta sigue siendo tuya.',
  desc: 'Las cuentas siguen a nombre de tu empresa. Nos das solo los accesos necesarios para operar y puedes retirarlos cuando quieras.',
} as const;
