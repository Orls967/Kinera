import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { listAssets } from '../assets/assets';
import { useT } from '../i18n/useT';
import { StateArt } from '../shared/Icon';
import { AssetImage } from '../shared/AssetImage';
import { useUiStore, type HelpView } from '../store/useUiStore';

const TABS: { id: HelpView; label: string }[] = [
  { id: 'controls', label: 'Controls' },
  { id: 'settings', label: 'Settings' },
  { id: 'access', label: 'Accessibility' },
  { id: 'tour', label: 'Tour' },
];

const STEPS = [
  'KINERA has six sections. They all show the same car, so what you change in one carries over to the others.',
  'Choose one of seven cars in the menu at the top. Four run on gasoline and three on electricity.',
  'Drag to turn the car, scroll to zoom, or pick one of the seven camera views.',
  'Pull the exploded view slider to take the car apart, or switch on the section cut to look inside.',
  'Click any of the 76 parts to read what it does, how it works and where its limits are.',
  'Press play in Powertrain Journey to follow energy from the engine or battery to the wheels.',
  'Change speed, load or road surface in the simulator and compare up to seven cars.',
  'After the first visit the app also works without internet. Nothing you do is sent anywhere.',
];

const GESTURES = [
  ['gesture-orbit-drag', 'Drag with the left button to turn the car'],
  ['gesture-pan-rightdrag', 'Drag with the right button, or hold Shift, to move the view'],
  ['gesture-zoom-scroll', 'Scroll to zoom'],
  ['gesture-touch-pinch', 'Pinch to zoom on a touch screen'],
  ['gesture-touch-twofinger-pan', 'Drag with two fingers to move the view'],
] as const;

function Tour({ onDone }: { onDone: () => void }) {
  const t = useT();
  const [step, setStep] = useState(0);
  const pictures = listAssets('assets/ui/onboarding');
  return (
    <div className="kin-stack" data-testid="tour">
      <AssetImage key={pictures[step]} path={pictures[step]} title={STEPS[step]} zoom={false} />
      <p style={{ margin: 0, minHeight: '3.2em' }} aria-live="polite">
        {t(STEPS[step])}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
        <button type="button" className="kin-btn" disabled={step === 0} onClick={() => setStep(step - 1)}>
          <ChevronLeft size={15} />
          {t('Back')}
        </button>
        <span className="mono" style={{ fontSize: '0.78rem' }}>
          {step + 1} / {STEPS.length}
        </span>
        {step < STEPS.length - 1 ? (
          <button type="button" className="kin-btn kin-btn-primary" onClick={() => setStep(step + 1)} data-testid="tour-next">
            {t('Next')}
            <ChevronRight size={15} />
          </button>
        ) : (
          <button type="button" className="kin-btn kin-btn-primary" onClick={onDone}>
            {t('Start exploring')}
          </button>
        )}
      </div>
    </div>
  );
}

function Settings() {
  const t = useT();
  const ui = useUiStore();
  const switches = [
    ['colorSafe', 'Color-blind safe charts', 'Charts and scales use Okabe-Ito colors with a different dash for each line.'],
    ['shortcuts', 'Letter shortcuts', 'Single keys such as E, X and R control the car. Turn this off if you use voice control.'],
  ] as const;
  return (
    <div className="kin-stack">
      <div className="kin-setting">
        <div>
          <strong>{t('Language')}</strong>
          <p>{t('Menus, the glossary and summary cards are in Indonesian. Longer texts stay in English.')}</p>
        </div>
        <div style={{ display: 'flex', gap: '0.3rem' }} role="group" aria-label={t('Language')}>
          {(['en', 'id'] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={ui.lang === l}
              className={`kin-btn kin-btn-sm ${ui.lang === l ? 'kin-btn-primary' : ''}`}
              onClick={() => ui.setPreference({ lang: l })}
            >
              {l === 'en' ? 'English' : 'Indonesia'}
            </button>
          ))}
        </div>
      </div>
      {switches.map(([key, label, note]) => (
        <label key={key} className="kin-setting">
          <div>
            <strong>{t(label)}</strong>
            <p>{t(note)}</p>
          </div>
          <input
            type="checkbox"
            checked={ui[key]}
            onChange={(e) => ui.setPreference({ [key]: e.target.checked })}
            data-testid={`setting-${key}`}
          />
        </label>
      ))}
      <div className="kin-setting">
        <div>
          <strong>{t('Sound')}</strong>
          <p>{t('Engine, road and part sounds, and short tones for the controls.')}</p>
        </div>
        <button
          type="button"
          className={`kin-btn kin-btn-sm ${ui.muted ? '' : 'kin-btn-primary'}`}
          aria-pressed={!ui.muted}
          onClick={() => ui.setPreference({ muted: !ui.muted })}
        >
          {t(ui.muted ? 'Sound is off' : 'Sound is on')}
        </button>
      </div>
      {!ui.muted && (
        <>
          <label className="kin-setting">
            <strong>{t('Volume')}</strong>
            <input
              type="range"
              className="kin-range"
              style={{ maxWidth: 220 }}
              min={0}
              max={1}
              step={0.05}
              value={ui.volume}
              onChange={(e) => ui.setPreference({ volume: Number(e.target.value) })}
            />
          </label>
          <label className="kin-setting">
            <div>
              <strong>{t('Room sound')}</strong>
              <p>{t('A quiet background on the 3D and simulator pages.')}</p>
            </div>
            <input type="checkbox" checked={ui.ambience} onChange={(e) => ui.setPreference({ ambience: e.target.checked })} />
          </label>
        </>
      )}
      {Boolean(navigator.serviceWorker?.controller) && (
        <StateArt name="state-offline-ready" alt={t('Ready for offline use. The simulator works without internet.')} width={240} />
      )}
    </div>
  );
}

export function HelpDialog() {
  const view = useUiStore((s) => s.help);
  const openHelp = useUiStore((s) => s.openHelp);
  const closeHelp = useUiStore((s) => s.closeHelp);
  const lang = useUiStore((s) => s.lang);
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (view && !dialog.open) dialog.showModal?.();
    if (!view && dialog.open) dialog.close?.();
  }, [view]);

  const done = () => {
    useUiStore.getState().setPreference({ tourSeen: true });
    closeHelp();
  };

  return (
    <dialog
      ref={ref}
      className="kin-help"
      aria-label={t('Help and settings')}
      lang={lang}
      onClose={closeHelp}
      onClick={(e) => {
        if (e.target === ref.current) closeHelp();
      }}
    >
      {view && (
        <div className="kin-help-body">
          <div className="kin-help-bar">
            <div role="tablist" aria-label={t('Help and settings')} style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={view === tab.id}
                  className={`kin-btn kin-btn-sm ${view === tab.id ? 'kin-btn-primary' : ''}`}
                  onClick={() => openHelp(tab.id)}
                  data-testid={`help-tab-${tab.id}`}
                >
                  {t(tab.label)}
                </button>
              ))}
            </div>
            <button type="button" className="kin-btn kin-btn-sm" onClick={closeHelp} aria-label={t('Close')}>
              <X size={15} />
            </button>
          </div>
          {view === 'controls' && (
            <div className="kin-stack">
              <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}>
                {GESTURES.map(([name, what]) => (
                  <figure key={name} className="kin-gesture">
                    <AssetImage path={`assets/ui/gestures/${name}.svg`} title="" zoom={false} />
                    <figcaption>{t(what)}</figcaption>
                  </figure>
                ))}
              </div>
              <AssetImage
                path="assets/ui/gestures/gesture-keyboard-shortcuts-card.svg"
                title="Keyboard: 1 to 7 camera, E exploded view, X Y Z section cut, I isolate, Space play, R reset, Esc clear, M sound"
                zoom={false}
              />
            </div>
          )}
          {view === 'settings' && <Settings />}
          {view === 'access' && (
            <div className="kin-asset-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}>
              {listAssets('assets/ui/a11y-boards').map((path) => (
                <AssetImage key={path} path={path} title={BOARD_TEXT[path.split('a11y-board-')[1]] ?? ''} zoom={false} />
              ))}
            </div>
          )}
          {view === 'tour' && <Tour onDone={done} />}
        </div>
      )}
    </dialog>
  );
}

const BOARD_TEXT: Record<string, string> = {
  'aria-screenreader-flow.svg': 'Order for keyboards and screen readers: skip link, menu, tools, page. Notices are read when you pause, errors at once.',
  'contrast-audit-aaa.svg': 'Text contrast: every text color reaches at least WCAG level AA.',
  'keyboard-shortcuts.svg': 'Standard keys: Tab, Shift Tab, Enter, Space, arrow keys, Esc, and question mark for help.',
  'okabe-ito-legend.svg': 'Color-blind safe charts: each car has its own Okabe-Ito color and dash.',
  'reduced-motion-modes.svg': 'Less movement: the camera jumps, drawings stand still and the turntable waits until you turn it on.',
  'touch-trackpad-guide.svg': 'Touch: tap to select, one finger to turn, two fingers to move, pinch to zoom.',
};
