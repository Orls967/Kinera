import { create } from 'zustand';
import type { FloorId, PaintId, ViewMode } from '../scene3d/look/catalog';

interface LookState {
  view: ViewMode;
  environment: string | null;
  rig: string;
  lut: string | null;
  floor: FloorId;
  paint: PaintId;
  calibration: string | null;
  decals: boolean;
  effects: boolean;
  vignette: boolean;
  backdrop: boolean;
  /** Camera rail being played, by file name. */
  rail: string | null;
  shadersReady: boolean;
  set: (patch: Partial<LookState>) => void;
  reset: () => void;
}

const DEFAULTS = {
  view: 'studio' as ViewMode,
  environment: null,
  rig: 'lighting-rig-engineering-lab',
  lut: null,
  floor: 'turntable' as FloorId,
  paint: 'standard' as PaintId,
  calibration: null,
  decals: true,
  effects: false,
  vignette: true,
  backdrop: false,
  rail: null,
};

export const useLookStore = create<LookState>((set) => ({
  ...DEFAULTS,
  shadersReady: false,
  set: (patch) => set(patch),
  reset: () => set(DEFAULTS),
}));
