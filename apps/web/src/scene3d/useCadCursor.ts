import { useEffect, type RefObject } from 'react';
import { assetUrl } from '../assets/assets';
import { useKineraStore } from '../store/useKineraStore';
import { useLookStore } from '../store/useLookStore';

const FALLBACK = {
  orbit: 'grab',
  pan: 'move',
  'zoom-in': 'zoom-in',
  'zoom-out': 'zoom-out',
  'raycast-pick': 'pointer',
  'section-slice': 'crosshair',
  'isolate-solo': 'grab',
  'measure-caliper': 'crosshair',
} as const;
type Cursor = keyof typeof FALLBACK;

const css = (name: Cursor) => `url("${assetUrl(`assets/ui/cursors/cursor-cad-${name}.svg`)}") 16 16, ${FALLBACK[name]}`;

/** Shows what the mouse does in the 3D view: the running gesture first, then the part under it, then the tool in use. */
export function useCadCursor(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gesture: Cursor | null = null;
    let timer = 0;

    const show = () => {
      const s = useKineraStore.getState();
      const idle: Cursor = s.hoveredComponentId
        ? 'raycast-pick'
        : s.isolatedComponentId && s.soloIsolation
          ? 'isolate-solo'
          : s.sectionCutEnabled
            ? 'section-slice'
            : useLookStore.getState().view === 'blueprint'
              ? 'measure-caliper'
              : 'orbit';
      const next = css(gesture ?? idle);
      if (el.style.cursor !== next) el.style.cursor = next;
    };
    const set = (g: Cursor | null) => {
      window.clearTimeout(timer);
      gesture = g;
      show();
    };
    const down = (e: PointerEvent) => set(e.button === 0 && !e.shiftKey && !e.ctrlKey && !e.metaKey ? 'orbit' : 'pan');
    const up = () => set(null);
    const wheel = (e: WheelEvent) => {
      set(e.deltaY < 0 ? 'zoom-in' : 'zoom-out');
      timer = window.setTimeout(() => set(null), 400);
    };

    show();
    const offs = [useKineraStore.subscribe(show), useLookStore.subscribe(show)];
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    el.addEventListener('wheel', wheel, { passive: true });
    return () => {
      offs.forEach((off) => off());
      window.clearTimeout(timer);
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      el.removeEventListener('wheel', wheel);
    };
  }, [ref]);
}
