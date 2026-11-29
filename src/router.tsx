import { createHashRouter } from 'react-router'
import { Shell } from './shell/Shell'
import { EntryView, GateView, NotFound, RouteError } from './views/EntryViews'
import { TodayView } from './views/TodayView'

// Created once, outside React (React Router data-mode rule). Hash history so the
// build works from any static path, from `vite preview`, and offline.
// Today and the entry and gate sheets load up front (the return-visit path); the
// reference pages load on first visit, and the service worker keeps them offline.
export const routes = [
  {
    path: '/',
    Component: Shell,
    ErrorBoundary: RouteError,
    HydrateFallback: () => null,
    children: [
      { index: true, Component: TodayView },
      { path: 'm/:code', Component: EntryView },
      { path: 'g/:n', Component: GateView },
      { path: 'gates', lazy: async () => ({ Component: (await import('./views/GatesView')).GatesView }) },
      { path: 'index', lazy: async () => ({ Component: (await import('./views/IndexView')).IndexView }) },
      {
        path: 'architecture',
        lazy: async () => ({ Component: (await import('./views/ArchitectureView')).ArchitectureView }),
      },
      { path: 'facts', lazy: async () => ({ Component: (await import('./views/FactsView')).FactsView }) },
      {
        path: 'benchmarks',
        lazy: async () => ({ Component: (await import('./views/BenchmarksView')).BenchmarksView }),
      },
      { path: '*', Component: NotFound },
    ],
  },
]

export const router = createHashRouter(routes)
