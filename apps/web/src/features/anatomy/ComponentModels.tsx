import { useMemo, useState } from 'react';
import { assetTitle, COMPONENT_ASSETS } from '../../assets/assets';
import { HATCHES, MATCAPS, TEXTURE_PACKS } from '../../scene3d/look/catalog';
import { PartViewer, type Finish } from '../../scene3d/PartViewer';
import { hardwareFor } from '../../scene3d/studio/catalog';
import { useKineraStore } from '../../store/useKineraStore';

interface Entry {
  group: string;
  label: string;
  /** Path below assets/models without extension. */
  file: string;
  /** Lightest LOD folder that has this model. */
  lods: 1 | 2;
}

const LOD_FOR_TIER = { high: 0, medium: 1, low: 2 } as const;

function modelsFor(id: string): Entry[] {
  const assets = COMPONENT_ASSETS[id];
  if (!assets) return [];
  const strip = (f: string) => f.replace(/\.glb$/, '');
  return [
    { group: 'Component', label: 'Complete part', file: `components/${strip(assets.glb)}`, lods: 2 },
    ...assets.cutaways.map((f) => ({
      group: 'Cutaways',
      label: assetTitle(f, /^cutaway-/),
      file: `cutaways/${strip(f)}`,
      lods: 2 as const,
    })),
    ...assets.subparts.map((s) => ({ group: 'Sub-parts', label: s.name, file: strip(s.file), lods: 1 as const })),
    ...hardwareFor(id).map((h) => ({ group: 'Fasteners and sensors', label: h.name, file: h.file, lods: 1 as const })),
  ];
}

/** 3D models belonging to one component, one at a time. */
export function ComponentModels({ componentId }: { componentId: string }) {
  const entries = useMemo(() => modelsFor(componentId), [componentId]);
  const tier = useKineraStore((s) => s.qualityTier);
  const [file, setFile] = useState(entries[0]?.file);
  const [finish, setFinish] = useState<Finish>(null);
  const active = entries.find((e) => e.file === file) ?? entries[0];
  if (!active) return null;
  const lod = Math.min(LOD_FOR_TIER[tier], active.lods);
  const groups = [...new Set(entries.map((e) => e.group))];

  return (
    <div>
      <PartViewer
        path={`assets/models/${lod > 0 ? `lod${lod}/` : ''}${active.file}.glb`}
        label={active.label}
        finish={finish}
      />
      <label className="kin-field">
        <span>Model</span>
        <select className="kin-select" value={active.file} onChange={(e) => setFile(e.target.value)}>
          {groups.map((g) => (
            <optgroup key={g} label={g}>
              {entries
                .filter((e) => e.group === g)
                .map((e) => (
                  <option key={e.file} value={e.file}>
                    {e.label}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="kin-field">
        <span>Finish</span>
        <select className="kin-select" value={finish ?? ''} onChange={(e) => setFinish(e.target.value || null)}>
          <option value="">As built</option>
          <optgroup label="Materials">
            {TEXTURE_PACKS.map((p) => (
              <option key={p.id} value={`pack:${p.id}`}>
                {p.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Clay">
            {MATCAPS.map((m) => (
              <option key={m.id} value={`matcap:${m.path}`}>
                {m.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Drawing hatches, ISO 128">
            {HATCHES.map((h) => (
              <option key={h.id} value={`hatch:${h.path}`}>
                {h.label}
              </option>
            ))}
          </optgroup>
        </select>
      </label>
    </div>
  );
}
