import * as THREE from 'three';
import { ASSET_INVENTORY, assetUrl } from '../../assets/assets';

const loader = new THREE.TextureLoader();
const cache = new Map<string, Promise<THREE.Texture>>();

/** Loads a texture from public/ once. Colour maps are sRGB, data maps stay linear. */
export function loadTexture(path: string, { color = false, repeat = true } = {}): Promise<THREE.Texture> {
  const key = `${path}|${color}|${repeat}`;
  let pending = cache.get(key);
  if (!pending) {
    pending = loader.loadAsync(assetUrl(path)).then((t) => {
      t.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      return t;
    });
    pending.catch(() => cache.delete(key));
    cache.set(key, pending);
  }
  return pending;
}

export interface TexturePack {
  albedo: THREE.Texture;
  normal: THREE.Texture;
  orm: THREE.Texture;
  emissive?: THREE.Texture;
  alpha?: THREE.Texture;
}

const packs = new Map<string, Promise<TexturePack>>();

/** Albedo, normal and packed occlusion/roughness/metalness of a folder below textures/. */
export function loadPack(id: string): Promise<TexturePack> {
  let pending = packs.get(id);
  if (!pending) {
    const dir = `assets/textures/${id}`;
    const has = (f: string) => ASSET_INVENTORY[dir]?.includes(f);
    pending = Promise.all([
      loadTexture(`${dir}/albedo.webp`, { color: true }),
      loadTexture(`${dir}/normal.webp`),
      loadTexture(`${dir}/orm.webp`),
      has('emissive.webp') ? loadTexture(`${dir}/emissive.webp`, { color: true }) : undefined,
      has('alpha.webp') ? loadTexture(`${dir}/alpha.webp`) : undefined,
    ]).then(([albedo, normal, orm, emissive, alpha]) => ({ albedo, normal, orm, emissive, alpha }));
    pending.catch(() => packs.delete(id));
    packs.set(id, pending);
  }
  return pending;
}

function tilePack(pack: TexturePack, repeat: number): TexturePack {
  const tiled = (t: THREE.Texture) => {
    const c = t.clone();
    c.repeat.set(repeat, repeat);
    return c;
  };
  return { ...pack, albedo: tiled(pack.albedo), normal: tiled(pack.normal), orm: tiled(pack.orm) };
}

export function applyPack(
  mat: THREE.MeshStandardMaterial,
  pack: TexturePack,
  { keepColor = false, lite = false, repeat = 1 } = {},
) {
  if (repeat !== 1) pack = tilePack(pack, repeat);
  if (!keepColor) {
    mat.map = pack.albedo;
    mat.color.set('#ffffff');
  }
  mat.normalMap = pack.normal;
  mat.normalScale.set(0.6, 0.6);
  mat.roughnessMap = pack.orm;
  mat.roughness = 1;
  if (!lite) {
    mat.aoMap = pack.orm;
    mat.aoMapIntensity = 0.7;
    mat.metalnessMap = pack.orm;
    mat.metalness = 1;
  }
  if (pack.emissive) {
    mat.emissiveMap = pack.emissive;
    mat.emissive.set('#ffffff');
    mat.emissiveIntensity = 0.5;
  }
  if (pack.alpha) {
    mat.alphaMap = pack.alpha;
    mat.transparent = true;
  }
  mat.needsUpdate = true;
}
