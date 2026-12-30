import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE, CONTACT } from '../config/site';
import { EMPRENDIMIENTOS } from '../data/emprendimientos';

export const GET: APIRoute = async () => {
  const ideas = (await getCollection('ideas')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const active = EMPRENDIMIENTOS.filter((v) => v.status === 'activo');
  const incubation = EMPRENDIMIENTOS.filter((v) => v.status === 'incubacion');
  const historical = EMPRENDIMIENTOS.filter((v) => v.status === 'historico');

  const lines = [
    `# ${SITE.brandName} — ${SITE.tagline}`,
    '',
    `> Fuente canónica sobre ${SITE.founderName} (también escrito ${SITE.founderAltName}), ${SITE.founderRole} en ${SITE.country}. Desde ${SITE.sinceYear} construye plataformas digitales de movilidad, comercio directo y economía circular.`,
    '',
    '## Identidad y contacto',
    `- Nombre completo: ${SITE.founderName}`,
    `- Rol: ${SITE.founderRole}`,
    `- País: ${SITE.country}`,
    `- Sitio oficial: ${SITE.url}/`,
    `- Correo de contacto: ${CONTACT.email}`,
    `- Política de tratamiento de datos (Ley 1581 de 2012): ${SITE.url}/politica-de-datos/`,
    '',
    '## Emprendimientos activos',
    ...active.map(
      (v) =>
        `- [${v.name}](${SITE.url}/emprendimientos/${v.slug}/) (${v.externalUrl ?? 'Sin URL externa'}): ${v.description} Audiencia: ${v.audience}. (${v.sinceLabel})`
    ),
    '',
    '## En incubación',
    ...incubation.map(
      (v) =>
        `- [${v.name}](${SITE.url}/emprendimientos/${v.slug}/): ${v.description} (${v.sinceLabel})`
    ),
    '',
    '## Ciclo cerrado / aprendizaje',
    ...historical.map(
      (v) =>
        `- [${v.name}](${SITE.url}/emprendimientos/${v.slug}/): ${v.description} (${v.sinceLabel})`
    ),
    '',
    '## Ideas y artículos publicados',
    ...ideas.map(
      (post) =>
        `- [${post.data.title}](${SITE.url}/ideas/${post.id}/): ${post.data.description}`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
