import { X } from 'lucide-react';
import { useEffect } from 'react';
import { EquationCard } from './EquationCard';

interface EquationDrawerProps {
  equationIds: string[];
  onClose: () => void;
  title?: string;
}

export function EquationDrawer({ equationIds, onClose, title = 'Governing Engineering Equations' }: EquationDrawerProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A picture opened from the drawer closes first.
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 70,
        background: 'rgba(6, 8, 12, 0.72)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
      onClick={onClose}
    >
      <div
        className="kin-panel"
        style={{
          width: 'min(520px, 96vw)',
          height: '100%',
          borderRadius: 0,
          overflowY: 'auto',
          background: '#11161f',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="kin-panel-header">
          <h3 className="kin-panel-title">{title}</h3>
          <button type="button" className="kin-btn kin-btn-sm" onClick={onClose} aria-label="Close equations">
            <X size={15} />
          </button>
        </div>
        <div className="kin-panel-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {equationIds.map((id) => (
            <EquationCard key={id} id={id} showSource />
          ))}
        </div>
      </div>
    </div>
  );
}
