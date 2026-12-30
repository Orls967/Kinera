import { execFileSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';

const run = (code: string) => JSON.parse(execFileSync('node', ['--input-type=module', '-e', code], { encoding: 'utf8', maxBuffer: 1 << 26 }));

describe('files in public/', () => {
  it('are all listed in the inventory', () => {
    const [disk, listed] = run(
      `import {readFileSync} from 'node:fs'; import {scanPublic} from './scripts/build-asset-inventory.mjs';
       console.log(JSON.stringify([scanPublic(), JSON.parse(readFileSync('src/assets/inventory.json','utf8'))]))`,
    );
    expect(disk, 'run npm run assets:inventory').toEqual(listed);
  });

  it('are all used by the app', () => {
    expect(run(`import {unusedAssets} from './scripts/asset-usage.mjs'; console.log(JSON.stringify(unusedAssets()))`)).toEqual([]);
  }, 30000);
});
