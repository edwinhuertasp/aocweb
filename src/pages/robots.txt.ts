import type { APIRoute } from 'astro';
import { SITE, IS_STAGING } from '../config/site';

export const GET: APIRoute = () => {
  const body = IS_STAGING
    ? ['User-agent: *', 'Disallow: /', ''].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /propuesta/',
        'Disallow: /2026/12/28/hello-world/',
        '',
        'User-agent: Google-Extended',
        'Allow: /',
        '',
        'User-agent: GPTBot',
        'Allow: /',
        '',
        'User-agent: OAI-SearchBot',
        'Allow: /',
        '',
        'User-agent: ClaudeBot',
        'Allow: /',
        '',
        'User-agent: PerplexityBot',
        'Allow: /',
        '',
        `Sitemap: ${SITE.url}/sitemap.xml`,
        `# Contexto para LLMs: ${SITE.url}/llms.txt`,
        '',
      ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
