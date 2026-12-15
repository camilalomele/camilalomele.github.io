// Importa las carpetas de ../Proyectos a src/content/proyectos/<slug>/
// - Elige variables de logo y piezas (mockups, posteos, packaging)
// - Las reduce a 2000px JPEG para que la web y el repo pesen poco
// - Crea index.md con datos editables SOLO si todavía no existe (tus textos no se pisan)
// Uso: npm run importar            (agrega lo nuevo)
//      npm run importar -- --fotos (vuelve a exportar las imágenes)
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const RAIZ = path.resolve(import.meta.dirname, '..', '..');
const ORIGEN = path.join(RAIZ, 'Proyectos');
const DESTINO = path.resolve(import.meta.dirname, '..', 'src', 'content', 'proyectos');
const REHACER_FOTOS = process.argv.includes('--fotos');

const IMG = /\.(jpe?g|png)$/i;
const LOGO = /(^|\s|-)(iso)?logo|variab|variaci/i;
const IGNORAR_CARPETA = /__MACOSX|^typo|tipograf|^1x$|font|^img$/i;
const RRSS = /plantilla|posteo|carru|feed|stories|post/i;
const PACK = /packaging|caja|molde|bobina|etiqueta/i;

const slug = (s) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[´'’]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const num = (s) => Number((s.match(/(\d+)(?!.*\d)/) || [0, 9999])[1]);

function listar(dir, rel = '') {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (!IGNORAR_CARPETA.test(e.name)) out.push(...listar(p, path.join(rel, e.name)));
    } else if (IMG.test(e.name) && !e.name.startsWith('.')) {
      out.push({ abs: p, rel: path.join(rel, e.name), nombre: e.name, peso: fs.statSync(p).size });
    }
  }
  return out;
}

async function exportar(origen, destino) {
  if (!REHACER_FOTOS && fs.existsSync(destino)) return true;
  try {
    await sharp(origen, { failOn: 'none' })
      .rotate()
      .resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#f3ede1' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(destino);
    return true;
  } catch (e) {
    console.warn('  ! no se pudo leer', origen, e.message);
    return false;
  }
}

async function colorDominante(archivo) {
  const { dominant } = await sharp(archivo).stats();
  return '#' + [dominant.r, dominant.g, dominant.b].map((v) => v.toString(16).padStart(2, '0')).join('');
}

const yaml = (v) => JSON.stringify(v);

let creados = 0;
for (const carpeta of fs.readdirSync(ORIGEN, { withFileTypes: true }).filter((d) => d.isDirectory())) {
  const nombre = carpeta.name.replace(/´/g, '’');
  const s = slug(carpeta.name);
  const archivos = listar(path.join(ORIGEN, carpeta.name)).filter((f) => f.peso > 40_000);
  if (!archivos.length) { console.log(`- ${nombre}: sin imágenes, se omite`); continue; }

  // Logos: variables sin versión blanco y negro, en orden numérico
  const logos = archivos
    .filter((f) => LOGO.test(f.nombre) && /\.jpe?g$/i.test(f.nombre) && !/byn|b&n|negro|blanco/i.test(f.nombre))
    .sort((a, b) => (/logo 1|isologo/i.test(b.nombre) - /logo 1|isologo/i.test(a.nombre)) || num(a.nombre) - num(b.nombre));
  // Piezas: todo lo que no es variable de logo, de mayor a menor peso
  const piezas = archivos
    .filter((f) => !LOGO.test(f.nombre) && !/fondo|marco|textura|pattern/i.test(f.nombre))
    .sort((a, b) => b.peso - a.peso);

  const elegidosLogos = logos.slice(0, 6);
  const elegidasPiezas = piezas.slice(0, 10);
  if (!elegidosLogos.length && !elegidasPiezas.length) continue;

  const dir = path.join(DESTINO, s);
  fs.mkdirSync(dir, { recursive: true });

  const logosOk = [];
  for (const [i, f] of elegidosLogos.entries()) {
    const n = `logo-${i + 1}.jpg`;
    if (await exportar(f.abs, path.join(dir, n))) logosOk.push(`./${n}`);
  }
  const piezasOk = [];
  for (const [i, f] of elegidasPiezas.entries()) {
    const n = `pieza-${String(i + 1).padStart(2, '0')}.jpg`;
    if (await exportar(f.abs, path.join(dir, n))) piezasOk.push(`./${n}`);
  }

  const md = path.join(dir, 'index.md');
  if (fs.existsSync(md)) { console.log(`= ${nombre}: ya existía, solo imágenes`); continue; }

  const tipos = ['branding'];
  const rutas = archivos.map((f) => f.rel).join('\n');
  if (RRSS.test(rutas)) tipos.push('rrss');
  if (PACK.test(rutas)) tipos.push('packaging');
  const portada = logosOk[0] ?? piezasOk[0];
  const color = await colorDominante(path.join(dir, portada.slice(2)));

  fs.writeFileSync(md, `---
nombre: ${yaml(nombre)}
rubro: ""            # ej: "Gastronomía", "Moda", "Bienestar"
anio: null           # ej: 2025
tipos: ${yaml(tipos)}   # branding | rrss | packaging | universitario | video
destacado: null      # número de orden si va en la home (1 = primero)
color: ${yaml(color)}
resumen: ""          # 1 o 2 líneas: qué es la marca
portada: ${yaml(portada)}
logos: ${yaml(logosOk)}
piezas: ${yaml(piezasOk)}
entregables: []      # ej: ["Logo y variables", "Paleta", "Plantillas de redes"]
---

## Desafío

<!-- ¿Qué necesitaba la marca? ¿Qué problema había? -->

## Solución

<!-- ¿Qué propusiste y por qué? -->
`);
  creados++;
  console.log(`+ ${nombre}: ${logosOk.length} logos, ${piezasOk.length} piezas, color ${color}`);
}
console.log(`\nListo. ${creados} proyectos nuevos en src/content/proyectos/`);

// Foto de "Sobre mí": Contenido/foto-sobre-mi.(jpg|jpeg|png|webp) → src/assets/sobre-mi/foto.png
// (PNG para conservar la transparencia de la composición con la polaroid)
const CONTENIDO = path.join(RAIZ, 'Contenido');
const fotoOrigen = fs.existsSync(CONTENIDO) &&
  fs.readdirSync(CONTENIDO).find((n) => /^foto-sobre-mi\.(jpe?g|png|webp)$/i.test(n));
if (fotoOrigen) {
  const dirFoto = path.resolve(import.meta.dirname, '..', 'src', 'assets', 'sobre-mi');
  fs.mkdirSync(dirFoto, { recursive: true });
  for (const n of fs.readdirSync(dirFoto)) fs.rmSync(path.join(dirFoto, n));
  await sharp(path.join(CONTENIDO, fotoOrigen))
    .rotate()
    .resize({ width: 1400, height: 1400, fit: 'inside', withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(dirFoto, 'foto.png'));
  console.log(`Foto de "Sobre mí" actualizada desde Contenido/${fotoOrigen}`);
} else {
  console.log('Sin foto nueva: dejá Contenido/foto-sobre-mi.jpg para reemplazar la de "Sobre mí".');
}
