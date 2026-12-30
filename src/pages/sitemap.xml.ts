import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';
import { EMPRENDIMIENTOS } from '../data/emprendimientos';

export const GET: APIRoute = async () => {
  const ideas = await getCollection('ideas');
  const today = new Date().toISOString().slice(0, 10);

  const urls: Array<{ loc: string; lastmod: string; priority: string }> = [
    { loc: `${SITE.url}/`, lastmod: today, priority: '1.0' },
    { loc: `${SITE.url}/emprendimientos/`, lastmod: today, priority: '0.9' },
    ...EMPRENDIMIENTOS.map((v) => ({
      loc: `${SITE.url}/emprendimientos/${v.slug}/`,
      lastmod: today,
      priority: v.status === 'activo' ? '0.8' : '0.6',
    })),
    { loc: `${SITE.url}/ideas/`, lastmod: today, priority: '0.8' },
    ...ideas.map((post) => ({
      loc: `${SITE.url}/ideas/${post.id}/`,
      lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10),
      priority: '0.8',
    })),
    { loc: `${SITE.url}/politica-de-datos/`, lastmod: '2026-12-30', priority: '0.3' },
  ];

  // Excluye deliberadamente /propuesta/ (noindex) y /2026/12/28/hello-world/ (redirect 301)
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (u) =>
        `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
