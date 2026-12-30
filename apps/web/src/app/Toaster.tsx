import { X } from 'lucide-react';
import { assetUrl } from '../assets/assets';
import { useT } from '../i18n/useT';
import { useUiStore, type ToastKind } from '../store/useUiStore';

const MESSAGES: Record<ToastKind, string> = {
  'export-ready': 'File saved. Look in your downloads folder.',
  'pwa-offline-cached': 'Ready for offline use. The simulator works without internet.',
  'scenario-loaded': 'Scenario loaded. The controls now match the scenario.',
  'sw-new-version': 'A new version is ready. Reload the page to use it.',
};

/** Short notices in the corner, read out by screen readers. */
export function Toaster() {
  const toasts = useUiStore((s) => s.toasts);
  const dismiss = useUiStore((s) => s.dismissToast);
  const t = useT();
  return (
    <div className="kin-toasts" role="status" aria-live="polite">
      {toasts.map(({ id, kind }) => (
        <div key={id} className="kin-toast" data-testid={`toast-${kind}`}>
          <img src={assetUrl(`assets/ui/toasts/toast-${kind}.svg`)} alt={t(MESSAGES[kind])} width={300} height={60} />
          {kind === 'sw-new-version' && (
            <button type="button" className="kin-btn kin-btn-sm kin-btn-primary" onClick={() => window.location.reload()}>
              {t('Reload')}
            </button>
          )}
          <button type="button" className="kin-toast-close" onClick={() => dismiss(id)} aria-label={t('Close')}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
