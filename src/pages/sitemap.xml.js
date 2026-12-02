import { recetas, categoriasConRecetas, slugify } from '../lib/recetas.js';

// Sitemap para Google: páginas fijas, categorías y todas las recetas de Notion
export function GET({ site }) {
  const url = (path) => new URL(path, site).href;
  const hoy = new Date().toISOString().slice(0, 10);

  const entradas = [
    { loc: url('/'), lastmod: hoy },
    { loc: url('/recetas/'), lastmod: hoy },
    { loc: url('/cocina-curiosa/'), lastmod: hoy },
    { loc: url('/sobre-mi/') },
    ...categoriasConRecetas().map((c) => ({ loc: url(`/recetas/${slugify(c)}/`) })),
    ...recetas.map((r) => ({ loc: url(`/receta/${r.slug}/`), lastmod: r.date })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entradas
  .map((e) => `  <url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`)
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
