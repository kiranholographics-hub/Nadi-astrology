import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import Yantra from './models/Yantra.js';
import { seedYantras } from './seed/seed.js';
import { ensureAdmin } from './utils/auth.js';
import Country from './models/Country.js';
import { countries } from './data/countries.js';
import Post from './models/Post.js';
import { blogSeed } from './data/blogSeed.js';
import { blogArticles, isPlaceholder } from './data/blogArticles.js';
import { EXTRA_FAQS, COUNTRY_CONTENT_VERSION } from './data/countries.js';
import { COUNTRY_BATCH2, countries2 } from './data/countries2.js';
import { cleanHtml } from './utils/sanitize.js';
import { BLOG_BATCH, blogPosts2 } from './data/blogArticles2.js';
import { BLOG_BATCH3, blogPosts3 } from './data/blogArticles3.js';
import { BLOG_BATCH4, blogPosts4 } from './data/blogArticles4.js';
import { BLOG_BATCH5, BLOG_SCHEDULE_ORDER_5, blogPosts5 } from './data/blogArticles5.js';
import { BLOG_BATCH6, BLOG_SCHEDULE_ORDER_6, blogPosts6 } from './data/blogArticles6.js';
import SeedState from './models/SeedState.js';
import { startIndexNow } from './utils/indexnow.js';
import { BLOG_SCHEDULE_KEY, BLOG_SCHEDULE_ORDER, publishSlots } from './utils/blogSchedule.js';

const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || '0.0.0.0';

function checkEnv() {
  const missing = ['MONGODB_URI'].filter((k) => !process.env[k]);
  if (process.env.NODE_ENV === 'production') {
    if (!process.env.SITE_URL || process.env.SITE_URL.includes('your-domain')) missing.push('SITE_URL');
    if (!process.env.ADMIN_SECRET || process.env.ADMIN_SECRET.length < 32) missing.push('ADMIN_SECRET (32+ characters)');
  }
  if (missing.length) {
    console.error(`[server] missing settings in .env: ${missing.join(', ')} — see .env.example`);
    process.exit(1);
  }
}

async function start() {
  checkEnv();
  await connectDB(process.env.MONGODB_URI);

  // First start on a fresh database: add the 15 yantras so the shop is not empty.
  if ((await Yantra.estimatedDocumentCount()) === 0) {
    const n = await seedYantras();
    console.log(`[seed] empty database — added ${n} yantras`);
  }

  // First start: add the first 7 country pages (edit them later in /admin/countries).
  if ((await Country.estimatedDocumentCount()) === 0) {
    await Country.insertMany(countries);
    console.log(`[seed] added ${countries.length} country pages`);
  }

  if ((await Post.estimatedDocumentCount()) === 0) {
    await Post.insertMany(blogSeed);
    console.log(`[seed] added ${blogSeed.length} blog drafts`);
  }

  // Later batches of blog articles: each added once as drafts (slugs that already exist are skipped).
  for (const [key, posts] of [[BLOG_BATCH, blogPosts2], [BLOG_BATCH3, blogPosts3], [BLOG_BATCH4, blogPosts4], [BLOG_BATCH5, blogPosts5], [BLOG_BATCH6, blogPosts6]]) {
    if (await SeedState.exists({ key })) continue;
    let added = 0;
    for (const p of posts) {
      if (await Post.exists({ slug: p.slug })) continue;
      // one bad article must never stop the server from starting
      try {
        await Post.create({ ...p, content: cleanHtml(p.content), contentHi: cleanHtml(p.contentHi), status: 'draft', allCountries: true });
        added++;
      } catch (err) {
        console.error(`[seed] could not add blog draft "${p.slug}": ${err.message}`);
      }
    }
    await SeedState.create({ key });
    console.log(`[seed] added ${added} blog drafts (${key})`);
  }

  // Second batch of country pages: added once (slugs that already exist are skipped).
  if (!(await SeedState.exists({ key: COUNTRY_BATCH2 }))) {
    let added = 0;
    for (const c of countries2) {
      if (await Country.exists({ slug: c.slug })) continue;
      await Country.create(c);
      added++;
    }
    await SeedState.create({ key: COUNTRY_BATCH2 });
    console.log(`[seed] added ${added} country pages (${COUNTRY_BATCH2})`);
  }

  // Existing country pages get the extra FAQs once (skipping any question already there).
  for (const [slug, list] of Object.entries(EXTRA_FAQS)) {
    // $not/$gte also matches pages saved before the field existed (no contentVersion at all).
    const c = await Country.findOne({ slug, contentVersion: { $not: { $gte: COUNTRY_CONTENT_VERSION } } });
    if (!c) continue;
    const have = new Set(c.faqs.map((f) => f.q?.en));
    list.filter(([q]) => !have.has(q.en)).forEach(([q, a]) => c.faqs.push({ q, a }));
    c.contentVersion = COUNTRY_CONTENT_VERSION;
    await c.save();
    console.log(`[seed] added FAQs to country page "${slug}"`);
  }

  // Starter drafts that still hold the placeholder text get the written article.
  // Posts that were already edited in /admin/blog are never touched; status stays as it is.
  for (const [slug, a] of Object.entries(blogArticles)) {
    const post = await Post.findOne({ slug }).select('content contentHi seoTitle metaDescription');
    if (!post || !isPlaceholder(post.content)) continue;
    post.content = cleanHtml(a.content);
    if (!post.contentHi) post.contentHi = cleanHtml(a.contentHi);
    if (!post.seoTitle) post.seoTitle = a.seoTitle;
    if (!post.metaDescription) post.metaDescription = a.metaDescription;
    await post.save();
    console.log(`[seed] filled article text for blog draft "${slug}"`);
  }

  // Once per list: schedule its articles that are still drafts — 3 a week (Mon/Wed/Fri 10:00 IST),
  // following any posts already scheduled. Published, scheduled or placeholder posts are left alone.
  const schedules = [
    [BLOG_SCHEDULE_KEY, BLOG_SCHEDULE_ORDER],
    ['blog-schedule-2', blogPosts4.map((p) => p.slug)],
    ['blog-schedule-3', BLOG_SCHEDULE_ORDER_5],
    ['blog-schedule-4', BLOG_SCHEDULE_ORDER_6],
  ];
  for (const [key, order] of schedules) {
    if (await SeedState.exists({ key })) continue;
    const drafts = await Post.find({ slug: { $in: order }, status: 'draft' }).select('slug content');
    const ready = order.map((slug) => drafts.find((d) => d.slug === slug)).filter((d) => d && !isPlaceholder(d.content));
    const last = await Post.findOne({ status: 'scheduled', publishAt: { $gt: new Date() } }).sort({ publishAt: -1 }).select('publishAt');
    const slots = publishSlots(last ? last.publishAt : new Date(), ready.length);
    for (const [i, post] of ready.entries()) {
      post.status = 'scheduled';
      post.publishAt = slots[i];
      await post.save();
    }
    await SeedState.create({ key });
    console.log(`[seed] scheduled ${ready.length} blog posts (${key})${ready.length ? ` ${slots[0].toISOString()} … ${slots.at(-1).toISOString()}` : ''}`);
  }

  await ensureAdmin();

  const server = createApp().listen(PORT, HOST, () => console.log(`[server] listening on http://${HOST}:${PORT} (${process.env.NODE_ENV || 'development'})`));
  startIndexNow();

  const shutdown = (signal) => {
    console.log(`[server] ${signal} received, shutting down…`);
    server.close(() => mongoose.disconnect().finally(() => process.exit(0)));
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

process.on('unhandledRejection', (err) => console.error('[server] unhandled rejection:', err));

start().catch((err) => {
  console.error('[server] failed to start:', err.message);
  process.exit(1);
});
