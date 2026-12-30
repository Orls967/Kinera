import { useEffect, useState } from 'react';
import { assetUrl } from './assets';

const cache = new Map<string, Promise<unknown>>();

export function loadAssetJson<T>(path: string): Promise<T> {
  let pending = cache.get(path);
  if (!pending) {
    pending = fetch(assetUrl(path)).then((r) => {
      if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
      return r.json();
    });
    pending.catch(() => cache.delete(path));
    cache.set(path, pending);
  }
  return pending as Promise<T>;
}

/** JSON file from public/, or null while loading, when absent, or when `path` is null. */
export function useAssetJson<T>(path: string | null): T | null {
  const [state, setState] = useState<{ path: string; data: T } | null>(null);
  useEffect(() => {
    if (!path) return;
    let live = true;
    loadAssetJson<T>(path)
      .then((data) => live && setState({ path, data }))
      .catch(() => undefined);
    return () => {
      live = false;
    };
  }, [path]);
  return state && state.path === path ? state.data : null;
}
