import { assetTitle, COMPONENT_ASSETS, idToDashes } from '../../assets/assets';
import { hardwareFor } from '../../scene3d/studio/catalog';
import { AssetGallery, AssetImage } from '../../shared/AssetImage';

const D = 'assets/diagrams';
const R = 'assets/renders';

type Tab = 'overview' | 'anatomy' | 'physics' | 'limits';

/** Drawings of one component, grouped by the inspector tab they explain. */
export function componentDiagrams(id: string, tab: Tab): { path: string; title: string }[] {
  const slug = idToDashes(id);
  const entry = COMPONENT_ASSETS[id];
  switch (tab) {
    case 'overview':
      return [{ path: `${D}/component-principles/principle-${slug}.svg`, title: 'Working principle, step by step' }];
    case 'anatomy':
      return entry ? [{ path: `${D}/components/comp-${entry.short}.svg`, title: 'Labelled cutaway' }] : [];
    case 'physics':
      return [{ path: `${D}/component-specs/spec-${slug}.svg`, title: 'Specification card' }];
    case 'limits':
      return [
        ...(entry ? [{ path: `${D}/component-flows/flow-comp-${entry.short}.svg`, title: 'Upstream and downstream' }] : []),
        { path: `${D}/component-ports/ports-${slug}.svg`, title: 'Inputs, outputs and configurations' },
        { path: `${D}/component-fmea/fmea-${slug}.svg`, title: 'Failure modes' },
        { path: `${D}/component-limits/limit-${slug}.svg`, title: 'Model scope' },
      ];
  }
}

export function ComponentDiagrams({ componentId, tab }: { componentId: string; tab: Tab }) {
  const items = componentDiagrams(componentId, tab);
  return (
    <div className="kin-stack">
      {items.map((item) => (
        <AssetImage key={item.path} path={item.path} title={item.title} group={items} caption />
      ))}
    </div>
  );
}

export const componentThumb = (id: string) => `${R}/components-3d/render3d-${idToDashes(id)}.webp`;

const base = (file: string) => file.slice(file.lastIndexOf('/') + 1).replace(/\.glb$/, '');

/** Still pictures of every sub-part, cutaway and fastener that belongs to the component. */
export function ComponentStills({ componentId }: { componentId: string }) {
  const entry = COMPONENT_ASSETS[componentId];
  if (!entry) return null;
  const names = new Map<string, string>();
  for (const c of entry.cutaways) names.set(`${R}/cutaways-3d/render3d-${base(c)}.webp`, `${assetTitle(base(c), /^cutaway-/)} cutaway`);
  for (const s of entry.subparts) names.set(`${R}/subparts-3d/render3d-${base(s.file)}.webp`, s.name);
  for (const h of hardwareFor(componentId)) names.set(`${R}/detail-kit-3d/render3d-${base(h.file)}.webp`, h.name);
  if (names.size === 0) return null;
  return (
    <details className="kin-details">
      <summary>Pictures of {names.size} related parts</summary>
      <AssetGallery paths={[...names.keys()]} titleOf={(p) => names.get(p) ?? p} minWidth={110} />
    </details>
  );
}
