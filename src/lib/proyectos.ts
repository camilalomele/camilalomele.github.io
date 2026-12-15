import { getCollection, type CollectionEntry } from 'astro:content';

export type Proyecto = CollectionEntry<'proyectos'>;

const CREMA = '#fefcef';
const TINTA = '#141210';

function luminancia(hex: string) {
  const v = hex.replace('#', '').match(/.{2}/g)!.map((x) => parseInt(x, 16) / 255);
  const [r, g, b] = v.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Texto legible sobre el color de la marca */
export const tintaPara = (p: Proyecto) => p.data.tinta ?? (luminancia(p.data.color) > 0.35 ? TINTA : CREMA);

export async function todosLosProyectos() {
  // Los proyectos universitarios quedan guardados pero no se publican
  const lista = (await getCollection('proyectos')).filter((p) => !p.data.tipos.includes('universitario'));
  return lista.sort((a, b) => {
    const da = a.data.destacado ?? 999;
    const db = b.data.destacado ?? 999;
    return da - db || a.data.nombre.localeCompare(b.data.nombre, 'es');
  });
}

export const destacados = (lista: Proyecto[]) => lista.filter((p) => p.data.destacado !== null);

/** Proyectos con logo propio: los que alimentan la pared de marcas */
export const conLogo = (lista: Proyecto[]) => lista.filter((p) => p.data.logos.length > 0);

/** Agrupa los proyectos por rubro, en filas como un catálogo (orden de aparición en la página) */
const GRUPOS: { id: string; nombre: string; rubros: RegExp }[] = [
  { id: 'gastronomia', nombre: 'Gastronomía', rubros: /gastronom|paster|panader|caf[eé]|confiter/i },
  { id: 'moda-belleza', nombre: 'Moda y belleza', rubros: /moda|belleza|perfum/i },
  { id: 'turismo-eventos', nombre: 'Turismo y eventos', rubros: /turismo|evento/i },
  { id: 'espacios', nombre: 'Inmobiliarias e interiores', rubros: /inmobiliar|interior/i },
  { id: 'bienestar', nombre: 'Bienestar y deporte', rubros: /bienestar|deporte|yoga/i },
  { id: 'productos', nombre: 'Productos', rubros: /regional|mate|accesorio/i },
  { id: 'servicios', nombre: 'Servicios, educación y cultura', rubros: /educaci|marketing|estudio|m[uú]sica/i },
];

export function porRubro(lista: Proyecto[]) {
  const grupos = GRUPOS.map((g) => ({ ...g, proyectos: [] as Proyecto[] }));
  const otros = { id: 'otros', nombre: 'Más marcas', rubros: /$^/, proyectos: [] as Proyecto[] };
  for (const p of lista) {
    const g = grupos.find((g) => g.rubros.test(p.data.rubro));
    (g ?? otros).proyectos.push(p);
  }
  return [...grupos, otros].filter((g) => g.proyectos.length > 0);
}

/** Imagen de tapa para las tarjetas: una pieza real del proyecto, si hay */
// Portada de cada marca: el logo si lo tiene; si no, la primera pieza
export const tapa = (p: Proyecto) => (p.data.logos.length ? p.data.portada : p.data.piezas[0] ?? p.data.laminas[0] ?? p.data.portada);

/** Secciones del portfolio: 01 Branding · 02 Social Media · 03 Edición de videos */
export const SECCIONES = [
  { id: 'branding', numero: '01', nombre: 'Branding', etiqueta: 'Branding' },
  { id: 'rrss', numero: '02', nombre: 'Social Media', etiqueta: 'Social Media' },
  { id: 'video', numero: '03', nombre: 'Edición de videos', etiqueta: 'Edición de videos' },
] as const;
export type Seccion = (typeof SECCIONES)[number]['id'];

/** La sección de un proyecto sale de su primer tipo de trabajo */
export const seccionDe = (p: Proyecto): Seccion =>
  p.data.tipos[0] === 'rrss' ? 'rrss' : p.data.tipos[0] === 'video' ? 'video' : 'branding';

// Orden en que aparecen en el portfolio (láminas 30–33 y 35–38)
const ORDEN: Record<string, number> = {
  'hadas-viajeras': 1, giaga: 2, 'grabados-tradicion-criolla': 3, codice: 4,
  'tesis-diseno-iv': 1, 'diseno-iii-2025': 2, 'tipografia-ii-2025': 3, 'ilustracion-editorial-2026': 4,
};

/** Proyectos de una sección, en el orden del portfolio (después, el resto por nombre) */
export const deSeccion = (lista: Proyecto[], s: Seccion) =>
  lista
    .filter((p) => seccionDe(p) === s)
    .sort((a, b) => (a.data.destacado ?? ORDEN[a.id] ?? 999) - (b.data.destacado ?? ORDEN[b.id] ?? 999) || a.data.nombre.localeCompare(b.data.nombre, 'es'));
