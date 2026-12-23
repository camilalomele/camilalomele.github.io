// Reseñas de clientes, en el orden en que aparecen en la home.
// `proyecto` es el id de la carpeta en content/proyectos: si está, la tarjeta lleva a ese caso.
export interface Resena {
  marca: string;
  quien: string;
  texto: string;
  internacional?: boolean;
  proyecto?: string;
}

export const resenas: Resena[] = [
  {
    marca: 'London Instituto de inglés',
    quien: 'Melody, creadora',
    texto: 'Encantada de haberte elegido, Cami! El logo de mi instituto quedó como quería. Gracias!',
    proyecto: 'london-instituto-de-ingles',
  },
  {
    marca: 'Luana Lencería',
    quien: 'Luana, creadora',
    texto: 'Gracias Cami por ayudarnos a diseñar nuestro nuevo logo. Una genia y la atención increíble.',
  },
  {
    marca: 'Scrapia',
    quien: 'Luciana, creadora',
    texto: 'Me encantó todo el proceso y los resultados fueron todo lo que había pensado, estoy super contenta!!',
  },
  {
    marca: 'Lups',
    quien: 'Luciana, creadora',
    texto: 'Quedó hermoso, ver los mockups me dan ganas de meterle más a mi proyecto.',
    proyecto: 'lups',
  },
  {
    marca: 'Altas Burgas',
    quien: 'Sus creadores',
    texto:
      '¡Muchas gracias, Cami! Gracias por la dedicación, tu compromiso y por el hermoso trabajo que hiciste con Altas Burgas. Estamos felices con el resultado ¡Un placer trabajar con vos!',
    proyecto: 'altas-burgas',
  },
  {
    marca: 'Lejitos',
    quien: 'Pamela, creadora',
    texto: 'Mil gracias!! Super servicio Cami! Me encantó y me encantó el diseño. No sentí que usaras IA.',
    internacional: true,
    proyecto: 'lejitos-viajes',
  },
  {
    marca: 'Soy Mar Gomez',
    quien: 'Mariel, creadora',
    texto: 'Oigann!! Si hay alguien que pueda transmitir tu vibra y concepto a través del diseño es Cami.',
    internacional: true,
    proyecto: 'soy-mar-gomez',
  },
];
