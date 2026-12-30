import { Maximize2, X, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import { assetBaseName, assetTitle, assetUrl } from '../assets/assets';

export interface LightboxItem {
  path: string;
  title: string;
}

interface LightboxState {
  items: LightboxItem[];
  index: number;
  open: (items: LightboxItem[], index?: number) => void;
  close: () => void;
  step: (delta: number) => void;
}

export const useLightbox = create<LightboxState>((set) => ({
  items: [],
  index: 0,
  open: (items, index = 0) => set({ items, index }),
  close: () => set({ items: [], index: 0 }),
  step: (delta) =>
    set((s) => ({ index: (s.index + delta + s.items.length) % Math.max(1, s.items.length) })),
}));

/** Full-size view of any asset image. Mounted once in AppShell. */
export function Lightbox() {
  const { items, index, close, step } = useLightbox();
  const ref = useRef<HTMLDialogElement>(null);
  const item = items[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (item && !dialog.open) dialog.showModal?.();
    if (!item && dialog.open) dialog.close?.();
  }, [item]);

  return (
    <dialog
      ref={ref}
      className="kin-lightbox"
      aria-label={item?.title ?? 'Image viewer'}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
    >
      {item && (
        <>
          <div className="kin-lightbox-bar">
            <strong>{item.title}</strong>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              {items.length > 1 && (
                <>
                  <button type="button" className="kin-btn kin-btn-sm" onClick={() => step(-1)} aria-label="Previous image">
                    <ChevronLeft size={15} />
                  </button>
                  <span className="mono" style={{ fontSize: '0.75rem', alignSelf: 'center' }}>
                    {index + 1} / {items.length}
                  </span>
                  <button type="button" className="kin-btn kin-btn-sm" onClick={() => step(1)} aria-label="Next image">
                    <ChevronRight size={15} />
                  </button>
                </>
              )}
              <a className="kin-btn kin-btn-sm" href={assetUrl(item.path)} download aria-label="Download image">
                <Download size={15} />
              </a>
              <button type="button" className="kin-btn kin-btn-sm" onClick={close} aria-label="Close image viewer">
                <X size={15} />
              </button>
            </div>
          </div>
          <div className="kin-lightbox-stage">
            <img src={assetUrl(item.path)} alt={item.title} />
          </div>
        </>
      )}
    </dialog>
  );
}

interface AssetImageProps {
  path: string;
  /** Defaults to a title derived from the file name. */
  title?: string;
  /** Opens the lightbox on click. Pass `group` to allow stepping through siblings. */
  zoom?: boolean;
  group?: LightboxItem[];
  caption?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function AssetImage({
  path,
  title = assetTitle(path),
  zoom = true,
  group,
  caption = false,
  className = '',
  style,
}: AssetImageProps) {
  const [failed, setFailed] = useState(false);
  const open = useLightbox((s) => s.open);

  useEffect(() => setFailed(false), [path]);

  if (failed) {
    return (
      <div className={`kin-asset-missing ${className}`} style={style} role="note">
        {title} is not available offline yet.
      </div>
    );
  }

  const img = (
    <img
      src={assetUrl(path)}
      alt={title}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      data-asset={assetBaseName(path)}
    />
  );

  if (!zoom) {
    return (
      <div className={`kin-asset ${className}`} style={style}>
        {img}
      </div>
    );
  }

  return (
    <figure className={`kin-asset ${className}`} style={style}>
      <button
        type="button"
        className="kin-asset-zoom"
        aria-label={`Enlarge: ${title}`}
        onClick={() => {
          const items = group ?? [{ path, title }];
          open(items, Math.max(0, items.findIndex((i) => i.path === path)));
        }}
      >
        {img}
        <span className="kin-asset-zoom-hint" aria-hidden="true">
          <Maximize2 size={13} />
        </span>
      </button>
      {caption && <figcaption>{title}</figcaption>}
    </figure>
  );
}

/** Grid of zoomable images that share one lightbox sequence. */
export function AssetGallery({
  paths,
  titleOf = (p) => assetTitle(p),
  minWidth = 220,
}: {
  paths: string[];
  titleOf?: (path: string) => string;
  minWidth?: number;
}) {
  const group = paths.map((path) => ({ path, title: titleOf(path) }));
  return (
    <div
      className="kin-asset-grid"
      style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${minWidth}px), 1fr))` }}
    >
      {group.map((g) => (
        <AssetImage key={g.path} path={g.path} title={g.title} group={group} caption />
      ))}
    </div>
  );
}
