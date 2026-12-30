import { create } from 'zustand';

export type Lang = 'en' | 'id';
export type ToastKind = 'export-ready' | 'pwa-offline-cached' | 'scenario-loaded' | 'sw-new-version';
export type HelpView = 'controls' | 'settings' | 'access' | 'tour';

interface Preferences {
  lang: Lang;
  /** Color-blind safe charts and scales. */
  colorSafe: boolean;
  muted: boolean;
  /** 0 to 1. */
  volume: number;
  /** Quiet room sound behind the 3D and simulator pages. */
  ambience: boolean;
  shortcuts: boolean;
  tourSeen: boolean;
}

interface UiState extends Preferences {
  toasts: { id: number; kind: ToastKind }[];
  help: HelpView | null;
  setPreference: (patch: Partial<Preferences>) => void;
  toast: (kind: ToastKind) => void;
  dismissToast: (id: number) => void;
  openHelp: (view: HelpView) => void;
  closeHelp: () => void;
}

const KEY = 'kinera.preferences';
const DEFAULTS: Preferences = { lang: 'en', colorSafe: false, muted: true, volume: 0.6, ambience: true, shortcuts: true, tourSeen: false };

function readPreferences(): Preferences {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Preferences>;
    return {
      lang: saved.lang === 'id' ? 'id' : 'en',
      colorSafe: saved.colorSafe === true,
      muted: saved.muted !== false,
      volume: typeof saved.volume === 'number' ? Math.min(1, Math.max(0, saved.volume)) : DEFAULTS.volume,
      ambience: saved.ambience !== false,
      shortcuts: saved.shortcuts !== false,
      tourSeen: saved.tourSeen === true,
    };
  } catch {
    return DEFAULTS;
  }
}

let nextToast = 1;

export const useUiStore = create<UiState>((set, get) => ({
  ...readPreferences(),
  toasts: [],
  help: null,
  setPreference: (patch) => {
    set(patch);
    const { lang, colorSafe, muted, volume, ambience, shortcuts, tourSeen } = get();
    try {
      localStorage.setItem(KEY, JSON.stringify({ lang, colorSafe, muted, volume, ambience, shortcuts, tourSeen }));
    } catch {
      // Private windows may refuse storage; the choice then lasts for this visit.
    }
  },
  toast: (kind) => {
    const id = nextToast++;
    set((s) => ({ toasts: [...s.toasts.filter((t) => t.kind !== kind), { id, kind }] }));
    // The update notice stays until it is used or closed.
    if (kind !== 'sw-new-version') window.setTimeout(() => get().dismissToast(id), 5000);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
  openHelp: (help) => set({ help }),
  closeHelp: () => set({ help: null }),
}));
