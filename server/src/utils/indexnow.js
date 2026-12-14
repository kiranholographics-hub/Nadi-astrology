import SeedState from '../models/SeedState.js';
import { sitemapPages } from '../routes/seo.js';

// IndexNow (Bing, Yandex, Seznam, Naver …): tells search engines about new or updated URLs.
// The key is public by design — the same value is served at /<key>.txt from client/public.
export const INDEXNOW_KEY = '85bc44738827515ac56a7371b0c73e03';
// The shared endpoint first; Bing's own endpoint if that refuses.
const ENDPOINTS = ['https://api.indexnow.org/indexnow', 'https://www.bing.com/indexnow'];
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
  // The host stops idle Node processes after a few minutes, so this runs on almost every cold start:
  // after a refused submission, wait until the next day instead of retrying on each start.
  const failKey = `indexnow-failed:${new Date().toISOString().slice(0, 10)}`;
  if (await SeedState.exists({ key: failKey })) return;
  for (let i = 0; i < todo.length; i += 10000) {
    const batch = todo.slice(i, i + 10000);
    const body = JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${site}/${INDEXNOW_KEY}.txt`, urlList: batch.map(([u]) => u) });
    let ok = null;
    for (const url of ENDPOINTS) {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body });
      if (res.status === 200 || res.status === 202) { ok = `${new URL(url).host} HTTP ${res.status}`; break; }
      const text = (await res.text().catch(() => '')).replace(/\s+/g, ' ').slice(0, 300);
      console.error(`[indexnow] ${new URL(url).host} HTTP ${res.status} for ${batch.length} URLs: ${text}`);
    }
    if (!ok) {
      await SeedState.create({ key: failKey }).catch(() => {});
      return;
    }
    await SeedState.insertMany(batch.map(([u, m]) => ({ key: doneKey(u, m) })), { ordered: false }).catch(() => {});
    console.log(`[indexnow] submitted ${batch.length} URLs (${ok})`);
  }
}

export function startIndexNow() {
  if (process.env.NODE_ENV !== 'production' || process.env.INDEXNOW === 'off') return;
  const run = () => submitNewUrls().catch((err) => console.error('[indexnow]', err.message));
  setTimeout(run, FIRST_RUN_MS).unref();
  setInterval(run, EVERY_MS).unref();
}
