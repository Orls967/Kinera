import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useKineraStore } from '../store/useKineraStore';
import { useUiStore } from '../store/useUiStore';
import type { CameraPresetId } from '../types/kinera';

const CAMERAS: CameraPresetId[] = [
  'isometric-front',
  'side-profile',
  'top-plan',
  'front-axle',
  'rear-axle',
  'underbody-drivetrain',
  'powertrain-focus',
];

/** Letter and number keys listed on gesture-keyboard-shortcuts-card.svg. */
export function useShortcuts() {
  const { pathname } = useLocation();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target instanceof HTMLElement ? e.target : null;
      if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented) return;
      if (el?.closest('input:not([type="range"]), textarea, select, [contenteditable="true"]')) return;
      if (document.querySelector('dialog[open], [role="dialog"]')) return;
      const ui = useUiStore.getState();
      if (e.key === '?') {
        ui.openHelp('controls');
        return;
      }
      if (!ui.shortcuts) return;

      const s = useKineraStore.getState();
      const key = e.key.toLowerCase();
      if (key === 'm') {
        ui.setPreference({ muted: !ui.muted });
        return;
      }
      if (key === ' ') {
        // A focused control keeps its own use of the space bar.
        if (el?.closest('button, a, input, summary')) return;
        if (pathname === '/journey') s.setJourneyPlaying(!s.journeyPlaying);
        else if (pathname === '/') s.setTurntableEnabled(!s.turntableEnabled);
        else return;
        e.preventDefault();
        return;
      }
      if (!['/', '/anatomy', '/journey'].includes(pathname)) return;
      if (key >= '1' && key <= '7') {
        s.setCameraPreset(CAMERAS[Number(key) - 1]);
        return;
      }
      // The rest acts on the assembly, whose controls are on the anatomy page.
      if (pathname !== '/anatomy') return;
      if (key === 'e') s.setExplodeFactor(s.explodeFactor > 0 ? 0 : 1);
      else if (key === 'r') s.resetAssembly();
      else if (key === 'escape') s.selectComponent(null);
      else if (key === 'x' || key === 'y' || key === 'z') {
        s.setSectionCutEnabled(!(s.sectionCutEnabled && s.sectionCutAxis === key));
        s.setSectionCutAxis(key);
      } else if (key === 'i' && s.selectedComponentId) {
        if (s.isolatedComponentId !== s.selectedComponentId) {
          s.setSoloIsolation(false);
          s.isolateComponent(s.selectedComponentId);
        } else if (!s.soloIsolation) s.setSoloIsolation(true);
        else {
          s.setSoloIsolation(false);
          s.isolateComponent(null);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pathname]);
}
