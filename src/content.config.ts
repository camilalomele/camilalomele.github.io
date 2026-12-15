import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada proyecto es una carpeta en src/content/proyectos/<slug>/ con index.md + imágenes.
// Para sumar uno nuevo: copiá la carpeta en ../Proyectos y corré `npm run importar`.
const proyectos = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/proyectos', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      nombre: z.string(),
      rubro: z.string().default(''),
      anio: z.number().nullable().default(null),
      tipos: z.array(z.enum(['branding', 'rrss', 'packaging', 'universitario', 'video'])).default(['branding']),
      destacado: z.number().nullable().default(null),
      color: z.string().default('#141210'), // color de fondo de la marca
      tinta: z.string().optional(), // color del texto sobre ese fondo (si falta, se calcula)
      resumen: z.string().default(''),
      cuenta: z.string().optional(), // usuario de Instagram de la marca, ej: @soymargomez
      portada: image(),
      logos: z.array(image()).default([]),
      piezas: z.array(image()).default([]),
      laminas: z.array(image()).default([]),
      // Páginas de presentación (láminas completas, sin encabezados). Si hay, el caso muestra solo estas + los logos.
      paginas: z.array(image()).default([]),
      entregables: z.array(z.string()).default([]),
      // Solo para la categoría video: enlace de YouTube/Vimeo o archivo .mp4 en /public
      video: z.string().optional(),
      formato: z.enum(['vertical', 'horizontal']).optional(),
    }),
});

export const collections = { proyectos };
