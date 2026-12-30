import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Component, useRef, useState, useTransition, type ReactNode } from 'react';
import { assetUrl } from '../../assets/assets';
import type { LodLevel } from './assemblies';

/** Loads a GLB from public/. None of the project's models use Draco or Meshopt. */
export function useModel(path: string) {
  return useGLTF(assetUrl(path), false, false);
}

/** Renders `fallback` when a model cannot be loaded, e.g. offline before it was cached. */
export class ModelBoundary extends Component<
  { fallback: ReactNode; children: ReactNode; resetKey: string; onFail?: () => void },
  { failedKey: string | null }
> {
  state = { failedKey: null as string | null };

  static getDerivedStateFromError() {
    return { failedKey: '' };
  }

  componentDidCatch() {
    this.setState({ failedKey: this.props.resetKey });
    this.props.onFail?.();
  }

  componentDidUpdate(prev: { resetKey: string }) {
    if (prev.resetKey !== this.props.resetKey && this.state.failedKey !== null) {
      this.setState({ failedKey: null });
    }
  }

  render() {
    return this.state.failedKey !== null ? this.props.fallback : this.props.children;
  }
}

const LOD_DISTANCE = [9, 11, Infinity];
const HYSTERESIS = 0.4;

/** LOD level from camera distance. The switch is a transition, so the old mesh stays up while loading. */
export function useCameraLod(): LodLevel {
  const [lod, setLod] = useState<LodLevel>(0);
  const [, startTransition] = useTransition();
  const current = useRef<LodLevel>(0);

  useFrame(({ camera }) => {
    const d = camera.position.length();
    let next = current.current;
    if (d > LOD_DISTANCE[next] + HYSTERESIS) next = (next + 1) as LodLevel;
    else if (next > 0 && d < LOD_DISTANCE[next - 1] - HYSTERESIS) next = (next - 1) as LodLevel;
    if (next !== current.current) {
      current.current = next;
      startTransition(() => setLod(next));
    }
  });

  return lod;
}
