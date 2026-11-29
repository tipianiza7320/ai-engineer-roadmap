// Owner preferences that are not progress. One flag for now: single-key shortcuts.
// WCAG 2.1.4 asks that character-key shortcuts can be turned off (speech input can fire them).
import { useSyncExternalStore } from 'react'

const KEY = 'ai_roadmap_prefs_2026'

function read(): boolean {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return true
    const v: unknown = JSON.parse(raw)
    return !(v && typeof v === 'object' && (v as { shortcuts?: unknown }).shortcuts === false)
  } catch {
    return true
  }
}

let on = typeof window === 'undefined' ? true : read()
const listeners = new Set<() => void>()

/** Read at key-press time by the shortcut handlers. */
export const shortcutsOn = () => on

export function setShortcutsOn(next: boolean) {
  on = next
  try {
    localStorage.setItem(KEY, JSON.stringify({ shortcuts: next }))
  } catch {
    // Not saved: the choice still holds for this visit.
  }
  for (const l of listeners) l()
}

function subscribe(l: () => void) {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export function useShortcutsOn(): boolean {
  return useSyncExternalStore(subscribe, shortcutsOn, shortcutsOn)
}

/** Test-only: re-read storage. */
export function __reloadPrefsForTests() {
  on = read()
  for (const l of listeners) l()
}
