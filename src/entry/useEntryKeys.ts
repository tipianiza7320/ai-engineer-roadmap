import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import { shortcutsOn } from '../prefs'

/** True when a key press belongs to a text field or a modified shortcut, not to the page. */
export function isTypingTarget(e: KeyboardEvent): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return true
  const t = e.target as HTMLElement | null
  if (!t) return false
  return t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)
}

/**
 * Entry-page keys: j / k open the next / previous entry, s signs off (or ships) the open one.
 * `prev` and `next` are route paths; `onSign` is omitted when there is nothing to sign.
 */
export function useEntryKeys({ prev, next, onSign }: { prev?: string; next?: string; onSign?: () => void }) {
  const navigate = useNavigate()
  const latest = useRef({ prev, next, onSign })
  useEffect(() => {
    latest.current = { prev, next, onSign }
  })
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!shortcutsOn() || isTypingTarget(e) || e.shiftKey) return
      const { prev: p, next: n, onSign: s } = latest.current
      if (e.key === 'j' && n) navigate(n)
      else if (e.key === 'k' && p) navigate(p)
      else if (e.key === 's' && s) s()
      else return
      e.preventDefault()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [navigate])
}
