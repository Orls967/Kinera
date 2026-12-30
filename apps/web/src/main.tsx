import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';
import { useKineraStore } from './store/useKineraStore';
import { useLookStore } from './store/useLookStore';
import { useStudioStore } from './store/useStudioStore';

registerSW({
  immediate: true,
  onNeedRefresh() {
    useKineraStore.getState().setSwUpdateAvailable(true);
  },
});

if (import.meta.env.DEV) {
  // Lets the render and screenshot scripts in scripts/ drive the scene.
  Object.assign(window, { __kinera: useKineraStore, __studio: useStudioStore, __look: useLookStore });
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
