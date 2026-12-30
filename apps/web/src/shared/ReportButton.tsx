import { FileText, Image as ImageIcon, Printer, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { renderReport, reportDocument, type ReportData } from './report';
import { printHtml, saveBlob, svgToPng } from './saveFile';

export interface ReportSource {
  name: string;
  data: ReportData;
  appendix?: { rows: [string, string][]; config: string; mode: string };
}

/** Opens a filled A4 page to print or save. `source` runs when the button is pressed. */
export function ReportButton({
  source,
  label = 'Report',
  disabled = false,
  testId = 'open-report',
}: {
  source: () => ReportSource;
  label?: string;
  disabled?: boolean;
  testId?: string;
}) {
  const [page, setPage] = useState<{ svg: string; src: ReportSource } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = page !== null || error !== null;

  useEffect(() => {
    if (isOpen && ref.current && !ref.current.open) ref.current.showModal?.();
  }, [isOpen]);

  const close = () => {
    setPage(null);
    setError(null);
  };
  const fail = (e: unknown) => setError(e instanceof Error ? e.message : 'The report could not be made');

  return (
    <>
      <button
        type="button"
        className="kin-btn kin-btn-sm"
        disabled={disabled}
        data-testid={testId}
        onClick={() => {
          const src = source();
          renderReport(src.data).then((svg) => setPage({ svg, src })).catch(fail);
        }}
      >
        <FileText size={13} />
        {label}
      </button>
      {isOpen &&
        createPortal(
          <dialog ref={ref} className="kin-lightbox" aria-label="Report" onClose={close}>
            <div className="kin-lightbox-bar">
              <strong>{page ? 'A4 report' : 'Report not available'}</strong>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                {page && (
                  <>
                    <button
                      type="button"
                      className="kin-btn kin-btn-sm kin-btn-primary"
                      onClick={() =>
                        reportDocument([page.svg], page.src.appendix ?? null).then(printHtml).catch(fail)
                      }
                    >
                      <Printer size={14} />
                      Print or PDF
                    </button>
                    <button
                      type="button"
                      className="kin-btn kin-btn-sm"
                      onClick={() =>
                        svgToPng(page.svg, 2246, 1588)
                          .then((b) => saveBlob(b, `${page.src.name}.png`))
                          .catch(fail)
                      }
                    >
                      <ImageIcon size={14} />
                      Save PNG
                    </button>
                  </>
                )}
                <button type="button" className="kin-btn kin-btn-sm" onClick={close} aria-label="Close report">
                  <X size={15} />
                </button>
              </div>
            </div>
            <div className="kin-lightbox-stage">
              {error && <p role="alert">{error}</p>}
              {page && !error && (
                <img src={`data:image/svg+xml,${encodeURIComponent(page.svg)}`} alt="Filled report page" />
              )}
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
