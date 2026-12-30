import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';
import { useKineraStore } from './store/useKineraStore';
import { useLookStore } from './store/useLookStore';
import { useStudioStore } from './store/useStudioStore';
import { useUiStore } from './store/useUiStore';

registerSW({
  immediate: true,
  onNeedRefresh() {
    useKineraStore.getState().setSwUpdateAvailable(true);
    useUiStore.getState().toast('sw-new-version');
  },
  onOfflineReady() {
    useUiStore.getState().toast('pwa-offline-cached');
  },
});

if (import.meta.env.DEV) {
  // Lets the render and screenshot scripts in scripts/ drive the scene.
  Object.assign(window, { __kinera: useKineraStore, __studio: useStudioStore, __look: useLookStore, __ui: useUiStore });
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
