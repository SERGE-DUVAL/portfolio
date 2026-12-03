import { absoluteUrl } from '~/lib/seo';
import { alternatePath, prerenderPaths } from '~/lib/routes';

/** /sitemap.xml — généré au build (pré-rendu), projets non publiés exclus. */
export function loader() {
  const urls = prerenderPaths()
    .filter((p) => p !== '/sitemap.xml' && p !== '/robots.txt')
    .map((path) => {
      const fr = absoluteUrl(alternatePath(path, 'fr'));
      const en = absoluteUrl(alternatePath(path, 'en'));
      return `  <url>
    <loc>${absoluteUrl(path)}</loc>
    <xhtml:link rel="alternate" hreflang="fr" href="${fr}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
