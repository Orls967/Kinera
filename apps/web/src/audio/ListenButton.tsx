import { Square, Volume2 } from 'lucide-react';

export function ListenButton({ label, active = false, onClick, testId }: { label: string; active?: boolean; onClick: () => void; testId?: string }) {
  return (
    <button type="button" className={`kin-btn kin-btn-sm ${active ? 'kin-btn-primary' : ''}`} aria-pressed={active} onClick={onClick} data-testid={testId}>
      {active ? <Square size={12} /> : <Volume2 size={13} />}
      {label}
    </button>
  );
}
