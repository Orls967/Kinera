import { describe, expect, it } from 'vitest';
import { listAssets } from '../src/assets/assets';
import { QA_CASES } from '../scripts/qa-cases';

describe('QA cases on the WASM engine', () => {
  it.each(QA_CASES.map((c) => [c.id, c] as const))('%s', (_, c) => {
    const { got, pass } = c.run();
    expect(pass, got).toBe(true);
  });

  it('has a card for every case', () => {
    expect(listAssets('assets/diagrams/qa-validation').map((p) => p.split('/qa-test-')[1]).sort()).toEqual(QA_CASES.map((c) => `${c.file}.svg`).sort());
  });
});
