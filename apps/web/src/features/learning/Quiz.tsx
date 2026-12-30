import { Check, Printer, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { assetUrl } from '../../assets/assets';
import { useAssetJson } from '../../assets/useAssetJson';
import { EQUATIONS } from '../../data/equations';
import { playSound } from '../../audio/sound';
import { AssetImage } from '../../shared/AssetImage';
import { printHtml } from '../../shared/saveFile';
import type { Problem } from '../../assets/learningAssets';

interface Question {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  equationId?: string;
  picture?: string;
}

/** The domain quizzes and the module exams use two file formats. */
interface QuizFile {
  passThresholdPct?: number;
  stimulusAsset?: string;
  questions: {
    prompt: string;
    choices?: string[];
    options?: string[];
    correctIndex: number;
    explanation: string;
    equationId?: string;
    equationRef?: string;
    usesStimulus?: boolean;
  }[];
}

function shuffle<T>(items: T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function readQuiz(file: QuizFile): Question[] {
  return file.questions.map((q) => ({
    prompt: q.prompt,
    options: q.options ?? q.choices ?? [],
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    equationId: q.equationId ?? q.equationRef,
    picture: q.usesStimulus ? file.stimulusAsset : undefined,
  }));
}

/** New order for questions and answers, with the correct answer still marked. */
export function shuffleQuiz(questions: Question[]): Question[] {
  return shuffle(questions).map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), correctIndex: order.indexOf(q.correctIndex) };
  });
}

export function Quiz({ path, title, certificate }: { path: string; title: string; certificate?: string }) {
  const [round, setRound] = useState(0);
  return (
    <section className="kin-quiz" aria-label={title} data-testid="quiz">
      {round === 0 ? (
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <strong>{title}</strong>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>10 questions. 80% correct is a pass.</div>
          </div>
          <button type="button" className="kin-btn kin-btn-primary kin-btn-sm" onClick={() => setRound(1)}>
            Start
          </button>
        </div>
      ) : (
        <QuizRound key={`${path}-${round}`} path={path} title={title} certificate={certificate} onAgain={() => setRound((r) => r + 1)} />
      )}
    </section>
  );
}

function QuizRound({ path, title, certificate, onAgain }: { path: string; title: string; certificate?: string; onAgain: () => void }) {
  const file = useAssetJson<QuizFile>(path);
  const questions = useMemo(() => (file ? shuffleQuiz(readQuiz(file)) : []), [file]);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<number[]>([]);

  if (!file) return <div role="status">Loading questions…</div>;
  const correct = picks.filter((p, i) => p === questions[i].correctIndex).length;

  if (at >= questions.length) {
    const pct = Math.round((100 * correct) / questions.length);
    const passed = pct >= (file.passThresholdPct ?? 80);
    return (
      <div className="kin-stack" role="status">
        <strong>
          {title}: {correct} of {questions.length} correct ({pct}%)
        </strong>
        <div style={{ color: passed ? '#6ee7b7' : 'var(--accent-amber)' }}>
          {passed ? 'Passed.' : 'Not passed yet. Read the topics again and try once more.'}
        </div>
        {passed && certificate && <Certificate path={certificate} score={`${correct} of ${questions.length} (${pct}%)`} />}
        <button type="button" className="kin-btn kin-btn-sm" style={{ alignSelf: 'flex-start' }} onClick={onAgain}>
          <RotateCcw size={13} /> Try again
        </button>
      </div>
    );
  }

  const q = questions[at];
  const pick = picks[at];
  const answered = pick !== undefined;
  return (
    <div className="kin-stack">
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
        <span>{title}</span>
        <span>
          Question {at + 1} of {questions.length} · {correct} correct
        </span>
      </div>
      {q.picture && <AssetImage path={q.picture} title="Chart for this question" style={{ maxWidth: 480 }} />}
      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{q.prompt}</div>
      <div className="kin-quiz-options">
        {q.options.map((option, i) => {
          const state = !answered ? '' : i === q.correctIndex ? 'right' : i === pick ? 'wrong' : '';
          return (
            <button key={option} type="button" className="kin-quiz-option" data-state={state} disabled={answered} onClick={() => {
                setPicks([...picks, i]);
                if (i === q.correctIndex) playSound('ui-quiz-correct-chime');
              }}>
              <span>{option}</span>
              {state === 'right' && <Check size={15} aria-label="Correct answer" />}
              {state === 'wrong' && <X size={15} aria-label="Your answer, not correct" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div role="status" style={{ fontSize: '0.85rem', lineHeight: 1.5 }}>
          <strong style={{ color: pick === q.correctIndex ? '#6ee7b7' : 'var(--accent-amber)' }}>{pick === q.correctIndex ? 'Correct.' : 'Not correct.'}</strong>{' '}
          {q.explanation}
          {q.equationId && EQUATIONS[q.equationId] && <span style={{ color: 'var(--text-muted)' }}> Equation: {EQUATIONS[q.equationId].name}.</span>}
        </div>
      )}
      <button type="button" className="kin-btn kin-btn-primary kin-btn-sm" style={{ alignSelf: 'flex-start' }} disabled={!answered} onClick={() => setAt(at + 1)}>
        {at + 1 === questions.length ? 'See result' : 'Next question'}
      </button>
    </div>
  );
}

const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Fills the name, date and score into the certificate drawing. */
export function fillCertificate(svg: string, name: string, date: string, score: string): string {
  const field = (x: number, value: string) =>
    `<text x="${x}" y="660" text-anchor="middle" fill="#0F172A" font-family="system-ui,sans-serif" font-size="17" font-weight="600">${escapeXml(value)}</text>`;
  return svg
    .replace(/fill="#94A3B8"([^>]*)font-size="22">\[ LEARNER[^<]*</, (_, rest: string) => `fill="#0F172A"${rest}font-size="30" font-weight="700">${escapeXml(name)}<`)
    .replace('</svg>', `${field(260, date)}${field(862, score)}</svg>`);
}

function Certificate({ path, score }: { path: string; score: string }) {
  const [name, setName] = useState('');
  const [failed, setFailed] = useState(false);
  const print = async () => {
    setFailed(false);
    try {
      const res = await fetch(assetUrl(path));
      if (!res.ok) throw new Error(String(res.status));
      const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      const svg = fillCertificate(await res.text(), name.trim(), date, score);
      printHtml(`<!doctype html><title>KINERA certificate</title><style>@page{size:A4 landscape;margin:0}body{margin:0}svg{display:block;width:100vw;height:auto}</style>${svg}`);
    } catch {
      setFailed(true);
    }
  };
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.9rem', alignItems: 'center' }}>
      <AssetImage path={path} title="Self-study certificate" />
      <form
        className="kin-stack"
        onSubmit={(e) => {
          e.preventDefault();
          void print();
        }}
      >
        <label className="kin-field">
          Name on the certificate
          <input className="kin-input" value={name} maxLength={48} required onChange={(e) => setName(e.target.value)} autoComplete="off" />
        </label>
        <button type="submit" className="kin-btn kin-btn-primary kin-btn-sm" style={{ alignSelf: 'flex-start' }} disabled={!name.trim()}>
          <Printer size={13} /> Print certificate
        </button>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>This is a self-study certificate and not an official qualification. Your name stays on this device.</div>
        {failed && <div role="alert">The certificate could not be loaded. Check your connection and try again.</div>}
      </form>
    </div>
  );
}

/** Open problems: solve on paper, then compare with the answer. */
export function Problems({ problems }: { problems: Problem[] }) {
  return (
    <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))' }}>
      {problems.map((p) => (
        <div key={p.picture} className="kin-stack">
          <AssetImage path={p.picture} />
          <details className="kin-details">
            <summary>Show answer</summary>
            <div style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>{p.answer}</div>
          </details>
        </div>
      ))}
    </div>
  );
}
