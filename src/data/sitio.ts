// Datos generales del sitio. Editá acá tu contacto y textos fijos.
export const sitio = {
  titulo: 'Diseñadora Gráfica Camila Lomele',
  nombre: 'Camila Lomele',
  rol: 'Diseñadora Gráfica',
  descripcion:
    'Portfolio de Camila Lomele, diseñadora gráfica SSR (FADU-UBA): identidades corporativas, branding, social media y paid media. +40 marcas desarrolladas en +4 años.',
  ubicacion: 'CABA, Buenos Aires',
  email: 'lomelecamila@gmail.com',
  telefono: {
    texto: '+54 11-2745 1832',
    // Abre un chat de WhatsApp con este número
    whatsapp: 'https://wa.me/5491127451832?text=' + encodeURIComponent('¡Hola Camila! Vi tu portfolio y quería consultarte.'),
  },
  instagram: { usuario: '@capri.estudiocreativo', url: 'https://www.instagram.com/capri.estudiocreativo/' },
  behance: { usuario: 'behance.net/camilalomele', url: 'https://www.behance.net/camilalomele' },
  marcas: '+40',
  anios: '+4',
};

// Sección "Sobre mí": texto exacto pedido por Camila
export const sobreMi = {
  // Frases del texto que van en negrita, como en la lámina
  negritas: ['Diseñadora Gráfica graduada en la UBA (FADU)', '+40 marcas desarrolladas.'],
  texto:
    'Diseñadora Gráfica graduada en la UBA (FADU), con experiencia de +4 años en diseño, creación de contenido y community management. Me especializo en el desarrollo de identidades visuales, la gestión estratégica de redes sociales y la creación de piezas gráficas orientadas al entorno digital. Actualmente cuento con +40 marcas desarrolladas. Aspiro a aportar mis habilidades creativas, técnicas y de comunicación en proyectos que valoren la innovación, la construcción de marca y el crecimiento sostenido en plataformas digitales.',
  // Tal cual la lámina 3 del portfolio
  skills: [
    'Branding e Identidad visual.',
    'Diseño RRSS (post, reels, stories).',
    'Creación & Gestión de contenido.',
    'Planificación de contenidos.',
    'Paid Media.',
    'Edición de videos.',
    'Manejo de IA (Claude Code, ChatGPT, ElevenLabs, Gemini)',
  ],
  // Orden de la lámina: columna izquierda Ai, Ps, Canva, Claude; derecha Pr, Figma, Ae, CapCut. Nivel de 1 a 5.
  programas: [
    { nombre: 'Illustrator', sigla: 'Ai', fondo: '#330000', color: '#ff9a00', nivel: 5 },
    { nombre: 'Premiere Pro', sigla: 'Pr', fondo: '#00005b', color: '#9999ff', nivel: 3 },
    { nombre: 'Photoshop', sigla: 'Ps', fondo: '#001e36', color: '#31a8ff', nivel: 4 },
    { nombre: 'Figma', sigla: 'figma', fondo: '#000000', color: '#ffffff', nivel: 3 },
    { nombre: 'Canva', sigla: 'Canva', fondo: 'linear-gradient(135deg, #00c4cc, #7d2ae8)', color: '#ffffff', nivel: 5 },
    { nombre: 'After Effects', sigla: 'Ae', fondo: '#00005b', color: '#9999ff', nivel: 2 },
    { nombre: 'Claude', sigla: 'claude', fondo: '#d97757', color: '#ffffff', nivel: 4 },
    { nombre: 'CapCut', sigla: 'capcut', fondo: '#ffffff', color: '#000000', nivel: 5 },
  ],
};

export const tipos = {
  branding: { nombre: 'Branding', largo: 'Branding e identidad visual' },
  rrss: { nombre: 'Social Media', largo: 'Diseño de redes sociales' },
  packaging: { nombre: 'Packaging', largo: 'Packaging y aplicaciones' },
  universitario: { nombre: 'Universitarios', largo: 'Proyectos universitarios · FADU' },
  video: { nombre: 'Video', largo: 'Edición de video' },
} as const;

export type Tipo = keyof typeof tipos;
