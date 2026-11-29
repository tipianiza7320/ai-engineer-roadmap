import { createHashRouter } from 'react-router'
import { Shell } from './shell/Shell'
import { ArchitectureView } from './views/ArchitectureView'
import { BenchmarksView } from './views/BenchmarksView'
import { EntryView, GateView, NotFound, RouteError } from './views/EntryViews'
import { FactsView } from './views/FactsView'
import { GatesView } from './views/GatesView'
import { IndexView } from './views/IndexView'
import { TodayView } from './views/TodayView'

// Created once, outside React (React Router data-mode rule). Hash history so the
// build works from any static path, from `vite preview`, and offline.
export const routes = [
  {
    path: '/',
    Component: Shell,
    ErrorBoundary: RouteError,
    children: [
      { index: true, Component: TodayView },
      { path: 'm/:code', Component: EntryView },
      { path: 'g/:n', Component: GateView },
      { path: 'gates', Component: GatesView },
      { path: 'index', Component: IndexView },
      { path: 'architecture', Component: ArchitectureView },
      { path: 'facts', Component: FactsView },
      { path: 'benchmarks', Component: BenchmarksView },
      { path: '*', Component: NotFound },
    ],
  },
]

export const router = createHashRouter(routes)
