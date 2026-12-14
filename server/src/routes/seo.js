import { Router } from 'express';
import Yantra from '../models/Yantra.js';
import Country from '../models/Country.js';
import { STATIC_PAGES } from '../data/pages.js';
import Post, { liveFilter } from '../models/Post.js';

const router = Router();
const base = () => (process.env.SITE_URL || 'https://example.com').replace(/\/$/, '');

// The public read APIs stay crawlable: Google renders the React pages and needs their data,
// otherwise country / yantra / blog pages look empty to it ("Soft 404").
router.get('/robots.txt', (_req, res) => {
  res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /cart\nDisallow: /admin\nDisallow: /api/\nAllow: /api/countries\nAllow: /api/posts\nAllow: /api/yantras\n\nSitemap: ${base()}/sitemap.xml\n`);
});

// Every page twice: English at /…, Hindi at /hi/… — [{ en, hi, extra, lastmod }]
export async function sitemapPages() {
  const yantras = await Yantra.find({ active: true }).select('slug updatedAt').lean();
  const countries = await Country.find({ status: 'active' }).select('slug updatedAt').lean();
  const posts = await Post.find(liveFilter()).select('slug updatedAt').lean();
  const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
  const page = (p, priority, updated) => ({
    en: `${base()}${p}`,
    hi: `${base()}/hi${p === '/' ? '' : p}`,
    priority,
    lastmod: day(updated),
  });
  return [
    ...STATIC_PAGES.map(([p, pr]) => page(p, pr)),
    ...posts.map((p) => page(`/blog/${p.slug}`, 0.6, p.updatedAt)),
    ...countries.map((c) => page(`/nadi-astrology/${c.slug}`, 0.8, c.updatedAt)),
    ...yantras.map((y) => page(`/yantra-shop/${y.slug}`, 0.7, y.updatedAt)),
  ];
}

router.get('/sitemap.xml', async (_req, res, next) => {
  try {
    const urls = (await sitemapPages()).flatMap(({ en, hi, priority, lastmod }) => {
      const extra = `${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority>`;
      const alt = `<xhtml:link rel="alternate" hreflang="en" href="${en}"/><xhtml:link rel="alternate" hreflang="hi" href="${hi}"/>`;
      return [`<url><loc>${en}</loc>${extra}${alt}</url>`, `<url><loc>${hi}</loc>${extra}${alt}</url>`];
    });
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);
  } catch (err) {
    next(err);
  }
});

export default router;
