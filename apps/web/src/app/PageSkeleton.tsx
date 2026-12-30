import { useLocation } from 'react-router-dom';
import { assetUrl } from '../assets/assets';

const PAGES = ['anatomy', 'journey', 'simulator', 'insights', 'library'];

/** Outline of the page that is still loading. */
export function PageSkeleton() {
  const { pathname } = useLocation();
  const page = pathname.startsWith('/resources') ? 'library' : (PAGES.find((p) => pathname.startsWith(`/${p}`)) ?? 'overview');
  return (
    <div className="kin-skeleton" role="status" aria-label="Loading page">
      <img src={assetUrl(`assets/ui/skeletons/skeleton-page-${page}.svg`)} alt="" />
    </div>
  );
}
