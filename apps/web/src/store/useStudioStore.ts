import { create } from 'zustand';
import type { LabPropId, OverlayId, RimStyle } from '../scene3d/studio/catalog';

/** Live quantities the 3D overlays draw. Filled by a running demo or by the simulator. */
export interface SceneTelemetry {
  /** Per-wheel vertical load divided by its static value [FL, FR, RL, RR]. */
  loadRatio: [number, number, number, number];
  /** Per-wheel friction utilisation, 0..1. */
  utilization: [number, number, number, number];
  /** Longitudinal and lateral acceleration in g. */
  accelG: [number, number];
  slipFrontRad: number;
  slipRearRad: number;
  yawRate: number;
  /** Left and right driven-wheel torque relative to the larger of the two. */
  torqueLR: [number, number];
  brakeHeat: number;
  soc: number;
  /** Vehicle speed normalised to 60 m/s. */
  speedNorm: number;
}

export const NEUTRAL_TELEMETRY: SceneTelemetry = {
  loadRatio: [1, 1, 1, 1],
  utilization: [0.35, 0.35, 0.35, 0.35],
  accelG: [0.2, 0],
  slipFrontRad: 0.04,
  slipRearRad: 0.03,
  yawRate: 0.2,
  torqueLR: [1, 1],
  brakeHeat: 0.12,
  soc: 0.85,
  speedNorm: 0.4,
};

export interface DemoState {
  id: string;
  playing: boolean;
  /** Progress through the demo, 0..1, updated a few times per second for the readout. */
  progress: number;
  readout: { label: string; value: string }[];
  caption: string;
}

interface StudioState {
  overlays: Partial<Record<OverlayId, boolean>>;
  labProp: LabPropId;
  rimStyle: RimStyle;
  slottedRotors: boolean;
  roofRack: boolean;
  fascia: boolean;
  aeroUnderbody: boolean;
  showHardware: boolean;
  demo: DemoState | null;
  telemetry: SceneTelemetry;
  /** Components lit by the running demo step. */
  highlightIds: string[];
  toggleOverlay: (id: OverlayId) => void;
  setOverlays: (ids: OverlayId[]) => void;
  set: (patch: Partial<StudioState>) => void;
  startDemo: (id: string) => void;
  updateDemo: (patch: Partial<DemoState>) => void;
  stopDemo: () => void;
}

export const useStudioStore = create<StudioState>((set) => ({
  overlays: {},
  labProp: 'none',
  rimStyle: 'standard',
  slottedRotors: false,
  roofRack: false,
  fascia: true,
  aeroUnderbody: false,
  showHardware: false,
  demo: null,
  telemetry: NEUTRAL_TELEMETRY,
  highlightIds: [],
  toggleOverlay: (id) => set((s) => ({ overlays: { ...s.overlays, [id]: !s.overlays[id] } })),
  setOverlays: (ids) => set({ overlays: Object.fromEntries(ids.map((id) => [id, true])) }),
  set: (patch) => set(patch),
  startDemo: (id) => set({ demo: { id, playing: true, progress: 0, readout: [], caption: '' } }),
  updateDemo: (patch) => set((s) => (s.demo ? { demo: { ...s.demo, ...patch } } : {})),
  stopDemo: () => set({ demo: null, telemetry: NEUTRAL_TELEMETRY, overlays: {}, highlightIds: [] }),
}));
