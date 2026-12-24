// Marcas de Social Media con el formato nuevo (primera página animada + celular con flechas).
// Para sumar una marca: carpeta en src/assets/redes/<id>/ con logo.png, avatar.jpg, telefono.png,
// los tres posteos de la primera página y los slides como c1-s1.jpg, c1-s2.jpg, c2-s1.jpg…
// Un posteo suelto (sin carrusel) es un grupo de un solo slide: c5-s1.jpg.
import type { ImageMetadata } from 'astro';
import type { Proyecto } from '../lib/proyectos';

const archivos = import.meta.glob<{ default: ImageMetadata }>('../assets/redes/**/*.{jpg,png}', { eager: true });
const imagen = (id: string, nombre: string) => {
  const m = archivos[`../assets/redes/${id}/${nombre}`];
  if (!m) throw new Error(`Falta la imagen ${nombre} en src/assets/redes/${id}/`);
  return m.default;
};

/** Slides agrupados por carrusel, en orden */
const carruseles = (id: string) => {
  const grupos: ImageMetadata[][] = [];
  for (const [ruta, m] of Object.entries(archivos)) {
    const r = ruta.match(new RegExp(`/${id}/c(\\d+)-s(\\d+)\\.jpg$`));
    if (r) (grupos[Number(r[1]) - 1] ??= [])[Number(r[2]) - 1] = m.default;
  }
  return grupos;
};

interface Textos {
  texto: string;
  /** Línea debajo del usuario: ubicación o canción */
  lugar: string;
  /** Los tres carruseles que se despliegan en la home (una fila cada uno, con sus tres primeros slides) */
  feed: [number, number, number];
  posteos: { izquierda: string; arriba: string; abajo: string };
  /** Logo más alto que ancho: va más chico y centrado sobre el texto */
  logoAlto?: boolean;
  /** Datos del celular, copiados de la captura de Instagram de cada marca */
  hora: string;
  bateria: number;
  meGusta: number;
  comentarios?: number;
  compartidos?: number;
  enviados?: number;
  /** Botón "Seguir" arriba a la derecha */
  seguir?: boolean;
  /** Aro de colores en la foto de perfil */
  historia?: boolean;
  /** Segunda línea del posteo que asoma abajo */
  pie?: string;
}

const marca = (id: string, textos: Textos) => ({
  ...textos,
  id,
  logo: imagen(id, 'logo.png'),
  avatar: imagen(id, 'avatar.jpg'),
  /** Círculo de la home: el logo si hay circulo.png; si no, la foto de perfil */
  circulo: archivos[`../assets/redes/${id}/circulo.png`]?.default ?? imagen(id, 'avatar.jpg'),
  telefono: imagen(id, 'telefono.png'),
  /** Celular entero con el perfil de Instagram */
  perfil: imagen(id, 'perfil.png'),
  posteos: {
    izquierda: imagen(id, textos.posteos.izquierda),
    arriba: imagen(id, textos.posteos.arriba),
    abajo: imagen(id, textos.posteos.abajo),
  },
  carruseles: carruseles(id),
});
export type MarcaRedes = ReturnType<typeof marca>;

export const redes: Record<string, MarcaRedes> = {
  'hadas-viajeras': marca('hadas-viajeras', {
    texto:
      'La marca se especializa en el diseño y planificación de <strong>viajes personalizados a Disney</strong> y Universal, ofreciendo asesoramiento con precios directos como agentes certificadas de ambos destinos.',
    lugar: 'Walt Disney World Resort',
    hora: '10:50',
    bateria: 92,
    meGusta: 15,
    compartidos: 1,
    historia: true,
    pie: '♫ Oliver Max · Orange Skies',
    feed: [3, 1, 2],
    posteos: { izquierda: 'posteo-expertas.jpg', arriba: 'posteo-comidas.jpg', abajo: 'posteo-reservar.jpg' },
  }),
  giaga: marca('giaga', {
    texto:
      'La marca se especializa en la gestión integral de <strong>alquileres temporales de alta gama en CABA</strong>, ofreciendo propiedades cuidadosamente seleccionadas y una experiencia premium tanto para propietarios como para huéspedes.',
    lugar: 'Ciudad Autónoma de Buenos Aires',
    logoAlto: true,
    hora: '11:41',
    bateria: 85,
    meGusta: 11,
    comentarios: 2,
    compartidos: 1,
    enviados: 2,
    pie: 'Ciudad Autónoma de Buenos Aires',
    feed: [1, 2, 5],
    posteos: { izquierda: 'posteo-ventajas.jpg', arriba: 'posteo-celular.jpg', abajo: 'posteo-valor.jpg' },
  }),
  'grabados-tradicion-criolla': marca('grabados-tradicion-criolla', {
    texto:
      '<strong>Grabados Tradición Criolla</strong> es una marca dedicada a productos y accesorios inspirados en la cultura y estética gaucha argentina. Su identidad combina calidad, materiales nobles y un fuerte arraigo a las costumbres locales.',
    lugar: 'Buenos Aires, Argentina',
    hora: '12:29',
    bateria: 80,
    meGusta: 10,
    compartidos: 1,
    enviados: 1,
    seguir: true,
    pie: 'Buenos Aires, Argentina',
    feed: [1, 3, 2],
    posteos: { izquierda: 'posteo-unicenter.jpg', arriba: 'posteo-matera.jpg', abajo: 'posteo-cuchillo.jpg' },
  }),
  codice: marca('codice', {
    texto:
      '<strong>Códice</strong> nace con el objetivo de ofrecer un servicio inmobiliario moderno, eficiente y confiable, especializado en alquileres temporarios, compra y venta de propiedades. La marca busca profesionalizar cada etapa del proceso, brindando soluciones ágiles tanto para propietarios como para clientes, a través de una gestión innovadora y altamente efectiva.',
    lugar: '♫ Kensun · Beautifully Stranded (Reels Sound -…',
    hora: '1:24',
    bateria: 76,
    meGusta: 3,
    seguir: true,
    feed: [1, 2, 3],
    posteos: { izquierda: 'posteo-terminar.jpg', arriba: 'posteo-garantia.jpg', abajo: 'posteo-temporarios.jpg' },
  }),
};

/**
 * Final de la dirección del caso de Social Media. Si la marca también está en Branding, su página
 * principal muestra el branding y la de redes va aparte, en 'redes/'.
 */
export const rutaRedes = (p: Proyecto) => (redes[p.id] && p.data.tipos.includes('branding') ? 'redes/' : '');
