import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { assetUrl } from '../../assets/assets';
import { ENVIRONMENTS } from './catalog';
import { loadTexture } from './textures';

const envCache = new Map<string, Promise<THREE.Texture>>();

/** Equirectangular HDR or LDR panorama by catalogue id; null when the id is unknown. */
export function loadEnvironment(id: string): Promise<THREE.Texture> | null {
  const entry = ENVIRONMENTS.find((e) => e.id === id);
  if (!entry) return null;
  let pending = envCache.get(id);
  if (!pending) {
    pending = entry.path.endsWith('.hdr')
      ? new RGBELoader().loadAsync(assetUrl(entry.path))
      : loadTexture(entry.path, { color: true, repeat: false });
    pending = pending.then((t) => {
      t.mapping = THREE.EquirectangularReflectionMapping;
      return t;
    });
    pending.catch(() => envCache.delete(id));
    envCache.set(id, pending);
  }
  return pending;
}
