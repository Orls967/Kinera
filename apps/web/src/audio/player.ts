import { ASSET_INVENTORY, assetUrl } from '../assets/assets';
import { useUiStore } from '../store/useUiStore';
import type { Layer, PlayOptions } from './sound';

const ROOT = 'assets/audio';
const FALLBACK = `${ROOT}/fallback-mp3`;

/** Ogg and wav files by name. The mp3 copies stay out; they are only used when Ogg is not supported. */
const FILES = new Map(
  Object.entries(ASSET_INVENTORY)
    .filter(([dir]) => dir.startsWith(`${ROOT}/`) && !dir.startsWith(FALLBACK))
    .flatMap(([dir, files]) => files.map((f) => [f.replace(/\.\w+$/, ''), `${dir}/${f}`] as const)),
);

const mp3 = (path: string) => path.replace(ROOT, FALLBACK).replace(/\.ogg$/, '.mp3');
const playsOgg = () => document.createElement('audio').canPlayType('audio/ogg; codecs="opus"') !== '';

let ctx: AudioContext | null = null;
let out: { master: GainNode; dry: GainNode; rooms: Map<string, GainNode> } | null = null;

function context(): AudioContext {
  if (ctx) return ctx;
  ctx = new AudioContext();
  const master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  const dry = ctx.createGain();
  master.gain.value = useUiStore.getState().muted ? 0 : useUiStore.getState().volume;
  dry.connect(master).connect(limiter).connect(ctx.destination);
  out = { master, dry, rooms: new Map() };

  useUiStore.subscribe((s) => master.gain.setTargetAtTime(s.muted ? 0 : s.volume, ctx!.currentTime, 0.05));
  // Browsers hold sound back until the first click or key press.
  const wake = () => {
    if (ctx?.state === 'suspended' && !document.hidden) void ctx.resume();
  };
  window.addEventListener('pointerdown', wake);
  window.addEventListener('keydown', wake);
  document.addEventListener('visibilitychange', () => (document.hidden ? void ctx?.suspend() : wake()));
  return ctx;
}

interface Sound {
  buffer: AudioBuffer;
  /** Brings every file to about the same loudness; the originals differ by 20 dB. */
  level: number;
}

function measure(buffer: AudioBuffer): number {
  const data = buffer.getChannelData(0);
  let sum = 0;
  let peak = 1e-4;
  for (const v of data) {
    sum += v * v;
    peak = Math.max(peak, Math.abs(v));
  }
  return Math.min(0.12 / Math.sqrt(sum / data.length || 1), 0.8 / peak);
}

const cache = new Map<string, Promise<Sound>>();

function load(name: string): Promise<Sound> {
  let sound = cache.get(name);
  if (!sound) {
    const path = FILES.get(name);
    if (!path) return Promise.reject(new Error(`No sound called ${name}`));
    const read = async (p: string) => {
      const res = await fetch(assetUrl(p));
      if (!res.ok) throw new Error(`${p}: ${res.status}`);
      return context().decodeAudioData(await res.arrayBuffer());
    };
    const first = path.endsWith('.ogg') && !playsOgg() ? mp3(path) : path;
    sound = read(first)
      .catch((e: unknown) => {
        if (!path.endsWith('.ogg') || first !== path) throw e;
        return read(mp3(path));
      })
      .then((buffer) => ({ buffer, level: measure(buffer) }));
    cache.set(name, sound);
    // A failed download may work the next time, for example back online.
    sound.catch(() => cache.delete(name));
  }
  return sound;
}

export async function play(name: string, { gain = 1, rate = 1, delay = 0, seconds }: PlayOptions = {}) {
  const ac = context();
  const { buffer, level } = await load(name);
  if (useUiStore.getState().muted) return;
  const src = ac.createBufferSource();
  const g = ac.createGain();
  const start = ac.currentTime + delay;
  src.buffer = buffer;
  src.playbackRate.value = rate;
  g.gain.value = gain * level;
  src.connect(g).connect(out!.dry);
  src.start(start);
  if (seconds !== undefined) {
    g.gain.setTargetAtTime(0, start + seconds, 0.05);
    src.stop(start + seconds + 0.4);
  }
}

interface Running {
  src: AudioBufferSourceNode;
  gain: GainNode;
  level: number;
}

/** What each channel should be playing. Loops that load late check this before they start. */
const wanted = new Map<string, Map<string, Layer>>();
const running = new Map<string, Running>();

/** Sets the loops of one channel. Loops that are not in the list fade out. */
export function setLayers(channel: string, layers: Layer[]) {
  const next = new Map(layers.filter((l) => l.gain > 0.01).map((l) => [l.name, l]));
  wanted.set(channel, next);
  if (next.size === 0 && !ctx) return;
  const ac = context();
  const now = ac.currentTime;
  const key = (name: string) => `${channel}/${name}`;

  for (const [k, r] of running) {
    if (!k.startsWith(`${channel}/`) || next.has(k.slice(channel.length + 1))) continue;
    r.gain.gain.setTargetAtTime(0, now, 0.08);
    r.src.stop(now + 0.6);
    running.delete(k);
  }
  for (const [name, layer] of next) {
    const r = running.get(key(name));
    if (r) {
      r.gain.gain.setTargetAtTime(layer.gain * r.level, now, 0.06);
      r.src.playbackRate.setTargetAtTime(layer.rate ?? 1, now, 0.06);
      continue;
    }
    load(name)
      .then(({ buffer, level }) => {
        const latest = wanted.get(channel)?.get(name);
        if (!latest || running.has(key(name))) return;
        const src = ac.createBufferSource();
        const gain = ac.createGain();
        src.buffer = buffer;
        src.loop = true;
        // Encoders add a few silent milliseconds after the loop.
        src.loopEnd = Math.floor(buffer.duration * 10) / 10;
        src.playbackRate.value = latest.rate ?? 1;
        gain.gain.value = 0;
        gain.gain.setTargetAtTime(latest.gain * level, ac.currentTime, 0.12);
        src.connect(gain).connect(out!.dry);
        src.start();
        running.set(key(name), { src, gain, level });
      })
      .catch(() => undefined);
  }
}

/** Adds the echo of a place, given by one of the impulse responses. */
export async function setRoom(name: string) {
  const ac = context();
  const { buffer } = await load(name);
  const { rooms, dry, master } = out!;
  if (!rooms.has(name)) {
    const echo = ac.createConvolver();
    const gain = ac.createGain();
    echo.buffer = buffer;
    gain.gain.value = 0;
    dry.connect(echo).connect(gain).connect(master);
    rooms.set(name, gain);
  }
  for (const [n, g] of rooms) g.gain.setTargetAtTime(n === name ? 0.35 : 0, ac.currentTime, 0.2);
}

/** For checks in the browser console and in tests. */
export const audioState = () => ({ state: ctx?.state, loops: [...running.keys()], loaded: [...cache.keys()] });
