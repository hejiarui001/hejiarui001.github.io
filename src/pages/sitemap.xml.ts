import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../site.config';

interface SitemapEntry {
  path: string;
  lastmod?: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const staticPaths = ['/', '/projects/', '/blog/', '/moments/', '/docs/', '/cheatsheet/', '/arcade/', '/about/', '/search/'];

  const [projects, posts, docs] = await Promise.all([
    getCollection('projects'),
    getCollection('blog'),
    getCollection('docs'),
  ]);

  const entries: SitemapEntry[] = [
    ...staticPaths.map((path) => ({ path })),
    ...projects.map((p) => ({
      path: `/projects/${p.id}/`,
      lastmod: p.data.date.toISOString(),
    })),
    ...posts
      .filter((p) => !p.data.draft)
      .map((p) => ({
        path: `/blog/${p.id}/`,
        lastmod: p.data.pubDate.toISOString(),
      })),
    ...docs.map((d) => ({
      path: `/docs/${d.id}/`,
    })),
  ];

  const urls = entries
    .map((entry) => {
      const loc = escapeXml(new URL(entry.path, SITE.url).href);
      const lastmod = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
