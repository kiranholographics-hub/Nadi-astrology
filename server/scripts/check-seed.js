// Validates every piece of seed data against its Mongoose schema without a database.
// Run before every release: a document that fails validation during startup seeding can stop
// the server from starting. Usage: npm run check
import Post from '../src/models/Post.js';
import Country from '../src/models/Country.js';
import Yantra from '../src/models/Yantra.js';
import { blogSeed } from '../src/data/blogSeed.js';
import { blogPosts2 } from '../src/data/blogArticles2.js';
import { blogPosts3 } from '../src/data/blogArticles3.js';
import { blogPosts4 } from '../src/data/blogArticles4.js';
import { blogPosts5 } from '../src/data/blogArticles5.js';
import { blogPosts6 } from '../src/data/blogArticles6.js';
import { countries } from '../src/data/countries.js';
import { countries2 } from '../src/data/countries2.js';
import { yantras } from '../src/data/yantras.js';

let bad = 0;
const check = (Model, label, docs, extra = {}) => {
  const slugs = new Set();
  for (const d of docs) {
    const err = new Model({ ...d, ...extra }).validateSync();
    if (err) {
      bad++;
      console.error(`✗ ${label} "${d.slug}": ${Object.values(err.errors).map((e) => e.message).join('; ')}`);
    }
    if (slugs.has(d.slug)) {
      bad++;
      console.error(`✗ ${label} duplicate slug "${d.slug}"`);
    }
    slugs.add(d.slug);
  }
  console.log(`${label}: ${docs.length} checked`);
};

check(Post, 'blog', [...blogSeed, ...blogPosts2, ...blogPosts3, ...blogPosts4, ...blogPosts5, ...blogPosts6], { status: 'draft' });
check(Country, 'country', [...countries, ...countries2]);
check(Yantra, 'yantra', yantras);

if (bad) {
  console.error(`\n${bad} problem(s) found`);
  process.exit(1);
}
console.log('\nall seed data valid');
