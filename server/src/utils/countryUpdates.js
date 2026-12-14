import Country from '../models/Country.js';
import { COUNTRY_CONTENT_VERSION, EXTRA_FAQS, EXTRA_FAQS_V2, SEO_V2 } from '../data/countries.js';

export async function applyCountryUpdates() {
  // Existing country pages get each content version once (FAQs skipped when the question is already
  // there; titles only replaced while they still hold the old starter text).
  const updates = [[1, EXTRA_FAQS, {}], [2, EXTRA_FAQS_V2, SEO_V2]];
  const slugs = new Set(updates.flatMap(([, f, seo]) => [...Object.keys(f), ...Object.keys(seo)]));
  for (const slug of slugs) {
    // $not/$gte also matches pages saved before the field existed (no contentVersion at all).
    const c = await Country.findOne({ slug, contentVersion: { $not: { $gte: COUNTRY_CONTENT_VERSION } } });
    if (!c) continue;
    const have = new Set(c.faqs.map((f) => f.q?.en));
    for (const [version, faqs, seo] of updates) {
      if ((c.contentVersion || 0) >= version) continue;
      (faqs[slug] || []).filter(([q]) => !have.has(q.en)).forEach(([q, a]) => { c.faqs.push({ q, a }); have.add(q.en); });
      const u = seo[slug];
      if (u && c.seoTitle === u.from) c.seoTitle = u.seoTitle;
      if (u?.metaDescription && c.metaDescription === u.fromDesc) c.metaDescription = u.metaDescription;
    }
    c.contentVersion = COUNTRY_CONTENT_VERSION;
    await c.save();
    console.log(`[seed] updated country page "${slug}" to content version ${COUNTRY_CONTENT_VERSION}`);
  }
}
