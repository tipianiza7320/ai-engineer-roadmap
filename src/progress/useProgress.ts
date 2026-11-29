import { useSyncExternalStore } from 'react'
import { getSnapshot, subscribe, type Progress } from './store'

/** Subscribe to the progress store. `subscribe` is module-level, so React never re-subscribes. */
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
