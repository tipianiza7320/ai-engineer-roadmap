import { useEffect, useRef, useState } from 'react'

/**
 * After a sign-off (or ship) and its undo, the button the owner pressed unmounts.
 * This keeps the moment legible: focus lands on the new state, and a live region
 * says what happened. On phones the sticky bar is the target, since the Result
 * section is usually scrolled out of view.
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
    const sticky = stickyRef.current
    const phone = !!sticky && getComputedStyle(sticky).display !== 'none'
    if (i === 'sign' && done) {
      setMessage({ code, text: `${code} ${doneVerb}${date ? ` ${date}` : ''}.` })
      ;(phone ? sticky : stampRef.current)?.focus({ preventScroll: phone })
    } else if (i === 'undo' && !done) {
      setMessage({ code, text: `${code} ${undoneText}.` })
      ;(phone ? sticky?.querySelector('button') : actionRef.current)?.focus({ preventScroll: phone })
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
