#!/usr/bin/env node
// Writes src/assets/inventory.json: every file under public/, grouped by folder.
// The UI builds its galleries from this list and assetCoverage.test.ts checks
// that each file in it is claimed by a feature. Re-run after adding assets:
//   npm run assets:inventory
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');

export function scanPublic() {
  const dirs = {};
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else {
        const key = relative(publicDir, dir).split(sep).join('/');
        (dirs[key] ??= []).push(entry.name);
      }
    }
  };
  walk(publicDir);
  const sorted = {};
  for (const key of Object.keys(dirs).sort()) {
    sorted[key] = dirs[key].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  }
  return sorted;
}

/** Sizes and checksums in the model manifest follow the files on disk. */
function refreshManifest() {
  const file = join(publicDir, 'assets/assets-manifest.json');
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  for (const asset of Object.values(manifest.assets))
    for (const entry of asset.lods ? Object.values(asset.lods) : [asset]) {
      const data = readFileSync(join(publicDir, entry.path));
      entry.bytes = data.length;
      entry.sha256 = createHash('sha256').update(data).digest('hex');
    }
  writeFileSync(file, `${JSON.stringify(manifest, null, 2)}\n`);
}

/** Titles that the pictures on the Resources page carry in their own aria-label. */
const TITLED =
  /^assets\/(education\/(slides|posters-a3|journeys)|marketing\/(releases|promo-kit|covers|badges)|docs\/|roadmap\/v2-diagrams|diagrams\/qa-validation|ui\/mockups)/;
const plain = (s) => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

function pictureTitles(inventory) {
  const titles = {};
  for (const [dir, names] of Object.entries(inventory))
    for (const name of names) {
      if (!TITLED.test(dir) || !name.endsWith('.svg')) continue;
      const label = /<svg[^>]*aria-label="([^"]*)"/.exec(readFileSync(join(publicDir, dir, name), 'utf8'))?.[1];
      if (label) titles[`${dir}/${name}`] = plain(label.replace(/^(Badge|Storyboard|Cover|Scene): /, ''));
    }
  return titles;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  refreshManifest();
  const inventory = scanPublic();
  writeFileSync(join(root, 'src/assets/inventory.json'), `${JSON.stringify(inventory, null, 1)}\n`);
  writeFileSync(join(root, 'src/features/resources/titles.json'), `${JSON.stringify(pictureTitles(inventory), null, 1)}\n`);
  const count = Object.values(inventory).reduce((n, files) => n + files.length, 0);
  console.log(`inventory: ${count} files in ${Object.keys(inventory).length} folders`);
}
