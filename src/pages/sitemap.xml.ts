import type { APIRoute } from 'astro';

interface SitemapEntry {
  loc: string;
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

const SITE = 'https://escbilisim.com';

const pages: SitemapEntry[] = [
  { loc: '/',                                  changefreq: 'weekly',  priority: 1.0 },
  { loc: '/destek-paketleri',                  changefreq: 'weekly',  priority: 0.9 },
  { loc: '/esc-network',                       changefreq: 'weekly',  priority: 0.9 },
  { loc: '/hizmetler',                         changefreq: 'weekly',  priority: 0.9 },
  { loc: '/hizmetler/kurumsal-eposta',         changefreq: 'monthly', priority: 0.8 },
  { loc: '/hizmetler/web-tasarim',             changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/office-365-kurulum',      changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/google-workspace-kurulum', changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/custom-yazilim',          changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/mobil-app',               changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/seo',                     changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/sosyal-medya',            changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/dijital-pazarlama',       changefreq: 'monthly', priority: 0.7 },
  { loc: '/hizmetler/office-365-egitimi',      changefreq: 'monthly', priority: 0.6 },
  { loc: '/hizmetler/google-workspace-egitimi', changefreq: 'monthly', priority: 0.6 },
  { loc: '/hizmetler/kurumsal-bilgi-guvenligi', changefreq: 'monthly', priority: 0.6 },
  { loc: '/hizmetler/kvkk-egitimi',            changefreq: 'monthly', priority: 0.6 },
  { loc: '/hizmetler/claude-ai-egitimi',       changefreq: 'monthly', priority: 0.7 },
  { loc: '/iletisim',                          changefreq: 'monthly', priority: 0.8 },
  { loc: '/sss',                               changefreq: 'monthly', priority: 0.6 },
  { loc: '/gizlilik',                          changefreq: 'yearly',  priority: 0.3 },
  { loc: '/cerezler',                          changefreq: 'yearly',  priority: 0.3 },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().split('T')[0];

  const urlEntries = pages
    .map(
      (p) => `  <url>
    <loc>${SITE}${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq ?? 'monthly'}</changefreq>
    <priority>${(p.priority ?? 0.5).toFixed(1)}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
