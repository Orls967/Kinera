import { assetUrl } from '../assets/assets';

/** Picture icon from assets/ui/icons, such as `camera/ico-cam-top-plan`. The label next to it carries the meaning. */
export function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return (
    <img
      className="kin-icon"
      src={assetUrl(`assets/ui/icons/${name}.svg`)}
      alt=""
      width={size}
      height={size}
      draggable={false}
    />
  );
}

/** Picture for an empty, failed or finished state. */
export function StateArt({
  name,
  alt,
  width = 320,
  children,
}: {
  name: 'state-404-redirect' | 'state-error-boundary' | 'state-no-search-results' | 'state-offline-ready' | 'state-select-component' | 'state-webgl-fallback';
  alt: string;
  width?: number;
  children?: React.ReactNode;
}) {
  return (
    <div className="kin-state-art">
      <img src={assetUrl(`assets/ui/states/${name}.svg`)} alt={alt} style={{ maxWidth: width }} />
      {children}
    </div>
  );
}
