import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import { AppShell } from './app/AppShell';
import { PageSkeleton } from './app/PageSkeleton';
import { ErrorBoundary } from './shared/ErrorBoundary';
import { StateArt } from './shared/Icon';
import { simulationClient } from './simulation/SimulationClient';
import { useKineraStore } from './store/useKineraStore';

const OverviewPage = lazy(() => import('./features/overview/OverviewPage').then((m) => ({ default: m.OverviewPage })));
const VehicleAnatomyPage = lazy(() =>
  import('./features/anatomy/VehicleAnatomyPage').then((m) => ({ default: m.VehicleAnatomyPage })),
);
const PowertrainJourneyPage = lazy(() =>
  import('./features/journey/PowertrainJourneyPage').then((m) => ({ default: m.PowertrainJourneyPage })),
);
const SimulatorPage = lazy(() => import('./features/simulator/SimulatorPage').then((m) => ({ default: m.SimulatorPage })));
const InsightsPage = lazy(() => import('./features/insights/InsightsPage').then((m) => ({ default: m.InsightsPage })));
const LibraryPage = lazy(() => import('./features/library/LibraryPage').then((m) => ({ default: m.LibraryPage })));
const ResourcesPage = lazy(() => import('./features/resources/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));

function NotFound() {
  return (
    <StateArt name="state-404-redirect" alt="Page not found. The link may be old or mistyped.">
      <Link className="kin-btn kin-btn-primary" to="/">
        Go to the overview
      </Link>
    </StateArt>
  );
}

export function App() {
  const setIsOnline = useKineraStore((s) => s.setIsOnline);
  const setSimResults = useKineraStore((s) => s.setSimResults);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    simulationClient
      .init()
      .then(() => {
        setSimResults({ wasmStatus: 'ready' });
      })
      .catch(() => {
        setSimResults({ wasmStatus: 'degraded' });
      });

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [setIsOnline, setSimResults]);

  return (
    <ErrorBoundary scopeName="KINERA Application">
      <HashRouter>
        <AppShell>
          <ErrorBoundary scopeName="Section Workspace">
            <Suspense fallback={<PageSkeleton />}>
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/anatomy" element={<VehicleAnatomyPage />} />
              <Route path="/journey" element={<PowertrainJourneyPage />} />
              <Route path="/simulator/*" element={<SimulatorPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </ErrorBoundary>
        </AppShell>
      </HashRouter>
    </ErrorBoundary>
  );
}

export default App;
