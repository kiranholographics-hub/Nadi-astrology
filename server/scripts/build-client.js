// Builds the React site (../client) and copies it into server/public,
// so the server folder alone has everything needed to run the live website.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const client = path.resolve(root, '../client');
const out = path.join(root, 'public');

if (!fs.existsSync(path.join(client, 'package.json'))) {
  console.error('client folder not found next to server/ — upload the ready-made server/public folder instead.');
  process.exit(1);
}
const run = (cmd) => execSync(cmd, { cwd: client, stdio: 'inherit' });
if (!fs.existsSync(path.join(client, 'node_modules'))) run('npm install');
run('npm run build');

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(client, 'dist'), out, { recursive: true });
// The build manifest is for the server only (page → JS files); keep it out of the public folder.
const manifestTmp = path.join(out, '.vite', 'manifest.json');
const manifestJson = fs.readFileSync(manifestTmp, 'utf8');
fs.rmSync(path.join(out, '.vite'), { recursive: true, force: true });
console.log(`[build] website copied to ${path.relative(process.cwd(), out)}`);

// Server-side render bundle (page HTML for search engines) → server/ssr
run('npx vite build --ssr src/entry-server.jsx --outDir dist-ssr');
const ssrOut = path.join(root, 'ssr');
fs.rmSync(ssrOut, { recursive: true, force: true });
fs.cpSync(path.join(client, 'dist-ssr'), ssrOut, { recursive: true });
fs.writeFileSync(path.join(ssrOut, 'package.json'), '{ "type": "module" }\n');
fs.writeFileSync(path.join(ssrOut, 'manifest.json'), manifestJson);
console.log(`[build] server-side render bundle copied to ${path.relative(process.cwd(), ssrOut)}`);
