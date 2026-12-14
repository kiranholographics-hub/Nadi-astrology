import SeedState from '../models/SeedState.js';
import { sitemapPages } from '../routes/seo.js';

// IndexNow (Bing, Yandex, Seznam, Naver …): tells search engines about new or updated URLs.
// The key is public by design — the same value is served at /<key>.txt from client/public.
export const INDEXNOW_KEY = '85bc44738827515ac56a7371b0c73e03';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const FIRST_RUN_MS = 2 * 60 * 1000;
const EVERY_MS = 6 * 60 * 60 * 1000;

const doneKey = (url, lastmod) => `indexnow:${url}|${lastmod}`;

// Submits every sitemap URL (EN and HI) not yet submitted with its current lastmod.
export async function submitNewUrls() {
  const site = (process.env.SITE_URL || '').replace(/\/$/, '');
  if (!site) return;
  const host = new URL(site).host;
  const items = (await sitemapPages()).flatMap((p) => [[p.en, p.lastmod], [p.hi, p.lastmod]]);
  const keys = items.map(([u, m]) => doneKey(u, m));
  const done = new Set((await SeedState.find({ key: { $in: keys } }).select('key').lean()).map((d) => d.key));
  const todo = items.filter(([u, m]) => !done.has(doneKey(u, m)) && new URL(u).host === host);
  if (!todo.length) return;
  for (let i = 0; i < todo.length; i += 10000) {
    const batch = todo.slice(i, i + 10000);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList: batch.map(([u]) => u) }),
    });
    if (res.status !== 200 && res.status !== 202) {
      console.error(`[indexnow] HTTP ${res.status} for ${batch.length} URLs`);
      return;
    }
    await SeedState.insertMany(batch.map(([u, m]) => ({ key: doneKey(u, m) })), { ordered: false }).catch(() => {});
    console.log(`[indexnow] submitted ${batch.length} URLs (HTTP ${res.status})`);
  }
}

export function startIndexNow() {
  if (process.env.NODE_ENV !== 'production' || process.env.INDEXNOW === 'off') return;
  const run = () => submitNewUrls().catch((err) => console.error('[indexnow]', err.message));
  setTimeout(run, FIRST_RUN_MS).unref();
  setInterval(run, EVERY_MS).unref();
}
