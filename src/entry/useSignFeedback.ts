import { useEffect, useRef, useState } from 'react'

/** Below this width the sticky action bar always replaces the Result button (see Sheet.module.css). */
const BAR_ONLY = '(max-width: 95.5em)'

/**
 * After a sign-off (or ship) and its undo, the button the owner pressed unmounts.
 * This keeps the moment legible: focus lands on the new state, and a live region
 * says what happened.
 * - Narrow layouts: the sticky bar stays and becomes the confirmation, so it takes focus.
 * - Wide layouts: the bar (if it was pinned) goes away once signed, so the Result
 *   section is scrolled into view and its stamp takes focus; stamp, undo, proof and
 *   next arrive together.
 */
export function useSignFeedback(code: string, done: boolean, date: string | undefined, doneVerb: string, undoneText: string) {
  const stampRef = useRef<HTMLParagraphElement>(null)
  const actionRef = useRef<HTMLButtonElement>(null)
  const stickyRef = useRef<HTMLDivElement>(null)
  const intent = useRef<'sign' | 'undo' | null>(null)
  const [message, setMessage] = useState({ code, text: '' })

  useEffect(() => {
    const i = intent.current
    if (!i) return
    intent.current = null
    const barOnly = typeof matchMedia === 'function' && matchMedia(BAR_ONLY).matches
    const reveal = (el: HTMLElement | null | undefined) => {
      if (!el) return
      el.closest('section')?.scrollIntoView?.({ block: 'nearest' })
      el.focus({ preventScroll: true })
    }
    if (i === 'sign' && done) {
      setMessage({ code, text: `${code} ${doneVerb}${date ? ` ${date}` : ''}.` })
      if (barOnly) stickyRef.current?.focus({ preventScroll: true })
      else reveal(stampRef.current)
    } else if (i === 'undo' && !done) {
      setMessage({ code, text: `${code} ${undoneText}.` })
      if (barOnly) stickyRef.current?.querySelector('button')?.focus({ preventScroll: true })
      else reveal(actionRef.current)
    }
  }, [done, code, date, doneVerb, undoneText])

  return {
    stampRef,
    actionRef,
    stickyRef,
    /** Live-region text; empty once the sheet shows a different entry. */
    message: message.code === code ? message.text : '',
    willSign: () => (intent.current = 'sign'),
    willUndo: () => (intent.current = 'undo'),
  }
}
