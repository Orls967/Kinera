import { useUiStore } from '../store/useUiStore';

export interface PlayOptions {
  gain?: number;
  rate?: number;
  /** Seconds to wait before it starts. */
  delay?: number;
  /** Fade out after this many seconds instead of playing to the end. */
  seconds?: number;
}

export interface Layer {
  name: string;
  gain: number;
  rate?: number;
}

// The player loads with the first sound, so a visit with the sound off never downloads it.
const player = () => import('./player');
const quiet = () => useUiStore.getState().muted;

export function playSound(name: string, options?: PlayOptions) {
  if (quiet()) return;
  player()
    .then((p) => p.play(name, options))
    .catch(() => undefined);
}

let active = false;

export function setLoops(channel: string, layers: Layer[]) {
  if (quiet() && !active) return;
  active = true;
  player()
    .then((p) => p.setLayers(channel, quiet() ? [] : layers))
    .catch(() => undefined);
}

export function setRoom(name: string) {
  if (quiet()) return;
  player()
    .then((p) => p.setRoom(name))
    .catch(() => undefined);
}

/** A button that asks for sound also switches the sound on. */
export function unmute() {
  if (quiet()) useUiStore.getState().setPreference({ muted: false });
}
