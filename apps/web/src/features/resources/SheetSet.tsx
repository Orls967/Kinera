import { Download, Printer } from 'lucide-react';
import type { ReactNode } from 'react';
import { assetBaseName, assetTitle, assetUrl } from '../../assets/assets';
import { AssetImage } from '../../shared/AssetImage';
import { printHtml } from '../../shared/saveFile';
import { useT } from '../../i18n/useT';
import ownTitles from './titles.json';

const TITLES: Record<string, string> = {
  ...ownTitles,
  'assets/marketing/github-social-preview.png': 'Repository preview',
  'assets/marketing/poster-7-configs-comparison.png': 'Seven vehicle layouts compared',
  'og/og-image-main.png': 'Link preview',
  'og/twitter-card-large.png': 'Link preview, wide card',
  'assets/roadmap/blueprint-ev-tri-motor.svg': 'EV with three motors',
  'assets/roadmap/blueprint-hev-parallel-series.svg': 'Hybrid with power-split gearbox',
  'assets/roadmap/diag-pacejka-magic-formula.svg': 'Magic Formula tire curve',
  'assets/roadmap/diag-roll-dof-kinematics.svg': 'Body roll and suspension geometry',
  'assets/roadmap/diag-thermal-derating-envelope.svg': 'Power limits when motors and brakes get hot',
  'assets/marketing/spec-sheets/datasheet-all-29-equations-a4.svg': 'All 29 equations',
  'assets/marketing/spec-sheets/datasheet-glossary-poster-a3.svg': 'Glossary (A3)',
  'assets/marketing/spec-sheets/datasheet-iso8855-si-reference-a4.svg': 'ISO 8855 axes and SI units',
  'assets/education/personas/persona-01-alya-me-student.svg': 'Alya, engineering student',
  'assets/education/personas/persona-02-rafi-ev-learner.svg': 'Rafi, learning about EVs',
  'assets/education/personas/persona-03-dr-hendra-lecturer.svg': 'Dr. Hendra, lecturer',
  'assets/education/personas/persona-04-dito-auto-enthusiast.svg': 'Dito, car enthusiast',
  'assets/roadmap/ui-quiz-badge-ev.svg': 'Electric',
};

export type Paper = 'A4' | 'A3' | 'A4 landscape';

function printSheets(paths: string[], paper: Paper) {
  const pages = paths
    .map((p) => `<img src="${new URL(assetUrl(p), document.baseURI).href}" alt="">`)
    .join('');
  printHtml(
    `<!doctype html><title>KINERA ${assetBaseName(paths[0])}</title><style>@page{size:${paper};margin:0}body{margin:0}img{display:block;width:100vw;height:100vh;object-fit:contain;break-after:page}img:last-child{break-after:auto}</style>${pages}`,
  );
}

/** A titled group of pictures to enlarge, print and download. Without `paper` they cannot be printed. */
export function SheetSet({
  title,
  note,
  paths,
  strip,
  titleOf = (p) => TITLES[p] ?? assetTitle(p, strip),
  paper,
  minWidth = 170,
  children,
}: {
  title: string;
  note?: string;
  paths: string[];
  strip?: RegExp;
  titleOf?: (path: string) => string;
  paper?: Paper;
  minWidth?: number;
  children?: ReactNode;
}) {
  const t = useT();
  const group = paths.map((path) => ({ path, title: titleOf(path) }));
  return (
    <section className="kin-panel kin-resource">
      <header>
        <div>
          <h2>{title}</h2>
          {note && <p>{note}</p>}
        </div>
        {paper && paths.length > 1 && (
          <button type="button" className="kin-btn kin-btn-sm" onClick={() => printSheets(paths, paper)}>
            <Printer size={13} />
            {t('Print all')} ({paths.length})
          </button>
        )}
      </header>
      <div className="kin-asset-grid" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minWidth}px), 1fr))` }}>
        {group.map((g) => (
          <div key={g.path} className="kin-resource-item">
            <AssetImage path={g.path} title={g.title} group={group} style={g.path.endsWith('-light.svg') ? { background: '#fff' } : undefined} />
            <div className="kin-resource-actions">
              <span>{g.title}</span>
              {paper && (
                <button type="button" className="kin-btn kin-btn-sm" aria-label={`${t('Print')}: ${g.title}`} onClick={() => printSheets([g.path], paper)}>
                  <Printer size={13} />
                </button>
              )}
              <a className="kin-btn kin-btn-sm" href={assetUrl(g.path)} download aria-label={`${t('Download')}: ${g.title}`}>
                <Download size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>
      {children}
    </section>
  );
}
