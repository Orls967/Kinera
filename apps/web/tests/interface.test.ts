import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { ENGINEERING_INSIGHTS } from '../src/data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../src/data/library';
import { MODULES_ID, TOPICS_ID } from '../src/i18n/indonesian';

const read = (p: string) => JSON.parse(readFileSync(`public/assets/tokens/${p}.json`, 'utf8'));
const sources = (readdirSync('src', { recursive: true }) as string[])
  .filter((f) => f.endsWith('.tsx') && !f.endsWith('.test.tsx'))
  .map((f) => readFileSync(`src/${f}`, 'utf8'));

describe('Indonesian interface', () => {
  const id = read('i18n-id-ui-strings').strings as Record<string, string>;

  it('has the same entries in both languages', () => {
    expect(Object.keys(read('i18n-en-ui-strings').strings)).toEqual(Object.keys(id));
  });

  it('translates every text passed to t()', () => {
    const used = sources.flatMap((s) => [...s.matchAll(/\bt\('([^']+)'\)/g)].map((m) => m[1]));
    expect(used.length).toBeGreaterThan(30);
    expect(used.filter((u) => !(u in id))).toEqual([]);
  });

  it('uses every translation', () => {
    const all = sources.join('\n');
    expect(Object.keys(id).filter((k) => !all.includes(k))).toEqual([]);
  });

  it('covers every topic, module and glossary term', () => {
    expect(TOPICS_ID).toHaveLength(ENGINEERING_INSIGHTS.length);
    expect(MODULES_ID).toHaveLength(TECHNICAL_LIBRARY_MODULES.length);
    const terms = new Set((read('i18n-id-glossary-37').terms as { en: string }[]).map((t) => t.en));
    const used = TECHNICAL_LIBRARY_MODULES.flatMap((m) => m.glossaryTerms.map((g) => g.term));
    expect(used.filter((t) => !terms.has(t))).toEqual([]);
  });
});
