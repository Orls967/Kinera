import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { listAssets } from '../src/assets/assets';
import { DOMAIN_LEARNING, equationPictures, insightAssets, moduleAssets, referencePictures, termCard } from '../src/assets/learningAssets';
import { EQUATIONS } from '../src/data/equations';
import { ENGINEERING_INSIGHTS } from '../src/data/insights';
import { TECHNICAL_LIBRARY_MODULES } from '../src/data/library';
import { REFERENCES } from '../src/data/references';
import { fillCertificate, readQuiz, shuffleQuiz } from '../src/features/learning/Quiz';

const read = (path: string) => readFileSync(`public/${path}`, 'utf8');

describe('learning pictures', () => {
  it('shows every picture of the Insights and Library folders on some page', () => {
    const shown = new Set<string | undefined>();
    for (const t of ENGINEERING_INSIGHTS) {
      const a = insightAssets(t.id);
      [a.hero, a.check, ...a.animated, ...a.cards.map((c) => c.path)].forEach((p) => shown.add(p));
    }
    for (const m of TECHNICAL_LIBRARY_MODULES) {
      const { exam, print, lookalikes, extraEquations, animated, ...single } = moduleAssets(m.number);
      [exam, ...print, ...lookalikes, ...extraEquations, ...animated, ...Object.values(single)].forEach((p) => shown.add(p));
      m.glossaryTerms.forEach((g) => shown.add(termCard(g.term)));
    }
    Object.keys(EQUATIONS).forEach((id) => equationPictures(id).forEach((p) => shown.add(p.path)));
    Object.keys(REFERENCES).forEach((id) => Object.values(referencePictures(id)).forEach((p) => shown.add(p)));
    Object.values(DOMAIN_LEARNING).forEach((d) => [d.quiz, d.certificate, ...d.problems.map((p) => p.picture)].forEach((p) => shown.add(p)));

    expect(shown.has(undefined)).toBe(false);
    const folders = [
      'animated', 'insights', 'insights-worked', 'insights-prereqs', 'insights-challenges', 'insights-practical', 'insights-limits', 'operating-principles',
      'library/covers', 'library-fundamentals', 'library-mechanisms', 'library-applications', 'library-assumptions', 'library-tradeoffs', 'library-labs',
      'library-worked', 'glossary', 'glossary-terms', 'print-light', 'equations', 'eq-dimensions', 'eq-rearrangements', 'reference-maps',
    ].map((d) => `assets/diagrams/${d}`);
    const files = [...folders, 'assets/education/quizzes', 'assets/education/certificates', 'assets/ui/references'].flatMap((d) => listAssets(d));
    files.push(...listAssets('assets/education/quizzes-ext', '.json'));
    expect(files.filter((f) => !shown.has(f))).toEqual([]);
  });
});

describe('quizzes and exams', () => {
  const files = [...listAssets('assets/education/quizzes', '.json'), ...listAssets('assets/education/quizzes-ext', '.json')];

  it.each(files)('%s has ten different, complete questions', (path) => {
    const questions = readQuiz(JSON.parse(read(path)));
    expect(new Set(questions.map((q) => q.prompt)).size).toBe(10);
    for (const q of questions) {
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.options[q.correctIndex]).toBeTruthy();
      expect(q.explanation).toBeTruthy();
      if (q.equationId) expect(EQUATIONS[q.equationId]).toBeDefined();
    }
  });

  it('spreads the correct answers of the exams over all four places', () => {
    const count = [0, 0, 0, 0];
    listAssets('assets/education/quizzes-ext', '.json').forEach((p) => readQuiz(JSON.parse(read(p))).forEach((q) => (count[q.correctIndex] += 1)));
    expect(Math.min(...count)).toBeGreaterThan(15);
  });

  it('keeps the correct answer when it shuffles', () => {
    const original = readQuiz(JSON.parse(read(files[0])));
    for (const q of shuffleQuiz(original)) {
      const before = original.find((o) => o.prompt === q.prompt)!;
      expect(q.options[q.correctIndex]).toBe(before.options[before.correctIndex]);
    }
  });

  it('writes the name, date and score into each certificate', () => {
    for (const d of Object.values(DOMAIN_LEARNING)) {
      const svg = fillCertificate(read(d.certificate), 'Sari <b> & Co', '30 December 2026', '9 of 10');
      expect(svg).toContain('Sari &lt;b&gt; &amp; Co');
      expect(svg).toContain('30 December 2026');
      expect(svg).not.toContain('LEARNER');
    }
  });
});
