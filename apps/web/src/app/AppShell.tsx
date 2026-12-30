import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Activity,
  BookOpen,
  Compass,
  Cpu,
  Gauge,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { useSoundscape } from '../audio/useSoundscape';
import { assetUrl } from '../assets/assets';
import { VEHICLE_CONFIGURATIONS } from '../data/configs';
import { useLoadLanguage, useT } from '../i18n/useT';
import { Lightbox } from '../shared/AssetImage';
import { Icon } from '../shared/Icon';
import { useKineraStore } from '../store/useKineraStore';
import { useUiStore } from '../store/useUiStore';
import type { ConfigId } from '../types/kinera';
import { HelpDialog } from './HelpDialog';
import { Toaster } from './Toaster';
import { useShortcuts } from './useShortcuts';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: Compass, end: true },
  { to: '/anatomy', label: 'Vehicle Anatomy', icon: Layers, end: false },
  { to: '/journey', label: 'Powertrain Journey', icon: Activity, end: false },
  { to: '/simulator', label: 'Engineering Simulator', icon: Gauge, end: false },
  { to: '/insights', label: 'Engineering Insights', icon: Cpu, end: false },
  { to: '/library', label: 'Technical Library', icon: BookOpen, end: false },
];

export function AppShell({ children }: { children: ReactNode }) {
  const activeConfigId = useKineraStore((s) => s.activeConfigId);
  const setActiveConfigId = useKineraStore((s) => s.setActiveConfigId);
  const unitMode = useKineraStore((s) => s.unitMode);
  const setUnitMode = useKineraStore((s) => s.setUnitMode);
  const isOnline = useKineraStore((s) => s.isOnline);
  const swUpdateAvailable = useKineraStore((s) => s.swUpdateAvailable);

  const lang = useUiStore((s) => s.lang);
  const muted = useUiStore((s) => s.muted);
  const setPreference = useUiStore((s) => s.setPreference);
  const openHelp = useUiStore((s) => s.openHelp);
  const t = useT();
  useLoadLanguage();
  // On a phone the menu is one row that scrolls sideways; keep the current page in view.
  const nav = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    const link = nav.current?.querySelector<HTMLElement>('.active');
    if (nav.current && link) nav.current.scrollLeft = link.offsetLeft - (nav.current.clientWidth - link.offsetWidth) / 2;
  }, [pathname, lang]);

  // A new page starts at the top, also when it was opened from the footer.
  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, [pathname]);

  useShortcuts();
  useSoundscape();

  return (
    <div className="kin-app-shell">
      <button type="button" className="kin-skip" onClick={() => document.getElementById('main')?.focus()}>
        {t('Skip to the page')}
      </button>
      <header className="kin-header" lang={lang}>
        <div className="kin-header-inner">
          <NavLink to="/" className="kin-brand" style={{ textDecoration: 'none' }}>
            <img
              className="kin-brand-mark-img"
              src={assetUrl('icons/brand-logo-mark.svg')}
              alt=""
              width={34}
              height={34}
            />
            <div>
              <span className="kin-brand-title">KINERA</span>
              <span className="kin-brand-sub">Explore the Mechanics. Understand the Motion.</span>
            </div>
          </NavLink>

          <nav ref={nav} className="kin-nav" aria-label="Primary sections">
            {NAV_ITEMS.map((item) => {
              const NavIcon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `kin-nav-link ${isActive ? 'active' : ''}`}
                >
                  <NavIcon size={15} />
                  <span>{t(item.label)}</span>
                </NavLink>
              );
            })}
          </nav>

          <div className="kin-header-tools">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.76rem' }}>
              <span className="kin-wide-only" style={{ color: 'var(--text-muted)' }}>{t('Car')}</span>
              <select
                aria-label="Active vehicle configuration"
                className="kin-select mono"
                value={activeConfigId}
                onChange={(e) => setActiveConfigId(e.target.value as ConfigId)}
                data-testid="global-config-selector"
              >
                {VEHICLE_CONFIGURATIONS.map((cfg) => (
                  <option key={cfg.id} value={cfg.id}>
                    {cfg.code}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="kin-btn kin-btn-sm mono"
              onClick={() => setUnitMode(unitMode === 'si' ? 'engineering' : 'si')}
              title="Toggle between strict SI units and engineering display units"
              data-testid="unit-mode-toggle"
            >
              <Icon name={`controls/${unitMode === 'si' ? 'ctrl-unit-si-strict' : 'ctrl-unit-display-metric'}`} />
              {unitMode === 'si' ? t('SI Strict') : 'km/h · kW'}
            </button>

            <button
              type="button"
              className="kin-btn kin-btn-sm mono"
              onClick={() => setPreference({ lang: lang === 'en' ? 'id' : 'en' })}
              aria-label={lang === 'en' ? 'Ganti ke bahasa Indonesia' : 'Switch to English'}
              data-testid="language-toggle"
            >
              {lang === 'en' ? 'EN' : 'ID'}
            </button>

            <button
              type="button"
              className="kin-btn kin-btn-sm"
              onClick={() => setPreference({ muted: !muted })}
              aria-pressed={!muted}
              aria-label={t('Sound')}
              title={muted ? t('Sound is off') : t('Sound is on')}
              data-testid="sound-toggle"
            >
              <span className={muted ? 'kin-muted' : undefined}>
                <Icon name="controls/ctrl-audio-mute-toggle" />
              </span>
            </button>

            <button
              type="button"
              className="kin-btn kin-btn-sm"
              onClick={() => openHelp('controls')}
              aria-label={t('Help and settings')}
              title={t('Help and settings')}
              data-testid="help-open"
            >
              <HelpCircle size={15} />
            </button>

            <span
              className={`kin-badge ${isOnline ? 'kin-badge-emerald' : 'kin-badge-amber'}`}
              title={isOnline ? 'Online — PWA assets cached' : 'Offline Mode — Running locally'}
            >
              <Icon name={`controls/${isOnline ? 'ctrl-status-online-ready' : 'ctrl-status-offline-active'}`} size={14} />
              <span className="kin-wide-only">{isOnline ? t('Ready') : 'Offline'}</span>
            </span>

            {swUpdateAvailable && (
              <button
                type="button"
                className="kin-btn kin-btn-sm kin-btn-primary"
                onClick={() => window.location.reload()}
              >
                <Icon name="controls/ctrl-sw-update-available" size={14} />
                {t('Update')}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="kin-main" id="main" tabIndex={-1}>{children}</main>

      <footer className="kin-footer">
        <img
          src={assetUrl('icons/brand-logo-horizontal.svg')}
          alt="KINERA — Automotive Powertrain and Vehicle Dynamics Explorer"
          height={34}
        />
        <span lang={lang}>{t('Educational estimates in SI units. Not for road or safety decisions.')}</span>
        <Link to="/resources">{t('Resources')}</Link>
      </footer>
      <Lightbox />
      <HelpDialog />
      <Toaster />
    </div>
  );
}
