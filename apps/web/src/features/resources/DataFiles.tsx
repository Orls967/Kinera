import { Download } from 'lucide-react';
import { useState } from 'react';
import { assetBaseName, assetUrl, listAssets, listAssetTree } from '../../assets/assets';
import { useAssetJson } from '../../assets/useAssetJson';
import { useT } from '../../i18n/useT';

const ABOUT: Record<string, string> = {
  'assets-manifest': 'Main 3D models with path, size, triangles and SHA-256',
  'asset-master-manifest-v5': 'Asset totals up to production wave 5',
  'asset-master-manifest-v6': 'Asset totals up to production wave 6',
  'curriculum-learning-tracks': 'The three learning tracks and who they are for',
  'i18n-en-ui-strings': 'Interface text in English',
  'i18n-id-ui-strings': 'Interface text in Indonesian',
  'i18n-id-glossary-37': 'Glossary terms with Indonesian definitions',
  'pwa-precache-tiers': 'What is stored at install, on first use, and on request',
  'registry-audio-catalog': 'All sound files',
  'registry-camera-presets-7': 'Camera views and vehicle layouts',
  'registry-i18n-id-pack-71': 'Indonesian study cards',
  'registry-lod-map': 'Reduced-detail versions of the 3D models',
  'registry-pbr-materials-42': 'Extended surface materials',
  'registry-pbr-materials-54': 'All surface materials',
  'registry-qa-testcases-43': 'Test cards and diagnostic guides',
  'registry-renders-all-363': 'Still renders',
  'registry-shaders-19': 'Shader pairs',
  'registry-subparts-138': 'Internal sub-parts by production wave',
  'registry-subparts-lod1-188': 'Reduced-detail sub-parts',
  'tokens-colors-dark': 'Colors of the dark theme',
  'tokens-colors-light-print': 'Colors for printed pages',
  'tokens-colors-okabe-a11y': 'Chart colors that stay distinct with color blindness',
  'tokens-motion-easings': 'Animation timing',
  'tokens-spacing-layout': 'Spacing, corner radius and breakpoints',
  'tokens-typography-scale': 'Typefaces and text sizes',
};

/** Fetches the optional files once, so the service worker keeps them. */
function OfflineCopy() {
  const t = useT();
  const tiers = useAssetJson<{ tier2OptionalDownload: string[] }>('assets/tokens/pwa-precache-tiers.json');
  const files = tiers?.tier2OptionalDownload.flatMap((dir) => listAssetTree(dir)) ?? [];
  const [done, setDone] = useState<number | null>(null);
  const [failed, setFailed] = useState(0);
  const ready = typeof navigator !== 'undefined' && !!navigator.serviceWorker?.controller;
  const busy = done !== null && done < files.length;

  const save = async () => {
    setDone(0);
    setFailed(0);
    const queue = [...files];
    const worker = async () => {
      for (let f = queue.shift(); f; f = queue.shift()) {
        const ok = await fetch(assetUrl(f)).then((r) => r.ok && r.blob().then(() => true)).catch(() => false);
        if (!ok) setFailed((n) => n + 1);
        setDone((n) => (n ?? 0) + 1);
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
  };

  return (
    <section className="kin-panel kin-resource">
      <header>
        <div>
          <h2>{t('Copy for use without internet')}</h2>
          <p>{t('Stores the teaching material, planned models and sounds on this device. Pages you have opened are stored already.')}</p>
        </div>
        <button type="button" className="kin-btn kin-btn-sm" disabled={!ready || busy || files.length === 0} onClick={() => void save()} data-testid="save-offline">
          <Download size={13} />
          {t('Store files')} ({files.length})
        </button>
      </header>
      {!ready && <p>{t('Available after the app has been installed or reloaded once.')}</p>}
      {done !== null && (
        <p role="status">
          <progress value={done} max={files.length} /> {done} / {files.length}
          {failed > 0 && ` · ${failed} ${t('files failed. Check the connection and try again.')}`}
        </p>
      )}
    </section>
  );
}

export function DataFiles() {
  const t = useT();
  const files = ['assets/assets-manifest.json', ...listAssets('assets/tokens', '.json')];
  return (
    <>
      <OfflineCopy />
      <section className="kin-panel kin-resource">
        <header>
          <div>
            <h2>{t('Data files for developers')}</h2>
          </div>
        </header>
        <div style={{ overflowX: 'auto' }}>
          <table className="kin-table">
            <thead>
              <tr>
                <th>{t('File')}</th>
                <th>{t('Contents')}</th>
                <th>{t('Download')}</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr key={f}>
                  <td className="mono">{assetBaseName(f)}.json</td>
                  <td>{ABOUT[assetBaseName(f)]}</td>
                  <td>
                    <a className="kin-btn kin-btn-sm" href={assetUrl(f)} download aria-label={`${t('Download')}: ${assetBaseName(f)}`}>
                      <Download size={13} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
