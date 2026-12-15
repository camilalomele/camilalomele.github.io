// Arma enlaces internos respetando la ruta base (necesaria en GitHub Pages).
export const url = (ruta = '') => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${ruta.replace(/^\//, '')}`;
};
