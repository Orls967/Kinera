#!/usr/bin/env node
// Writes src/assets/inventory.json: every file under public/, grouped by folder.
// The UI builds its galleries from this list and assetCoverage.test.ts checks
// that each file in it is claimed by a feature. Re-run after adding assets:
//   npm run assets:inventory
import { readdirSync, writeFileSync } from 'node:fs';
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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const inventory = scanPublic();
  writeFileSync(join(root, 'src/assets/inventory.json'), `${JSON.stringify(inventory, null, 1)}\n`);
  const count = Object.values(inventory).reduce((n, files) => n + files.length, 0);
  console.log(`inventory: ${count} files in ${Object.keys(inventory).length} folders`);
}
