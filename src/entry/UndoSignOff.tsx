import { useEffect, useRef, useState } from 'react'
import { Button } from '../ui/Button'
import styles from './Sheet.module.css'

const COPY = {
  'sign-off': {
    undo: 'Undo sign-off',
    remove: 'Remove sign-off…',
    confirm: 'Remove sign-off',
    ask: (date?: string) =>
      `Remove the sign-off${date ? ` from ${date}` : ''}? Signing off again later records that day's date instead.`,
  },
  shipped: {
    undo: 'Undo shipped',
    remove: 'Mark not shipped…',
    confirm: 'Mark not shipped',
    ask: (date?: string) =>
      `Mark this gate as not shipped${date ? ` (it was shipped ${date})` : ''}? Shipping it again later records that day's date instead.`,
  },
} as const

/**
 * Taking back a sign-off or a shipped gate. Right after the action it is a one-click
 * undo (a slip costs nothing); once it is part of the record, removing it asks first.
 */
export function UndoSignOff({
  kind,
  fresh,
  date,
  onUndo,
}: {
  kind: keyof typeof COPY
  fresh: boolean
  date?: string
  onUndo: () => void
}) {
  const [confirming, setConfirming] = useState(false)
  const copy = COPY[kind]
  const box = useRef<HTMLDivElement>(null)
  // The confirmation can open below the fold or under the sticky bar: bring it into view.
  useEffect(() => {
    if (confirming) box.current?.scrollIntoView?.({ block: 'nearest' })
  }, [confirming])

  if (fresh)
    return (
      <Button variant="quiet" onClick={onUndo}>
        {copy.undo}
      </Button>
    )

  if (!confirming)
    return (
      <Button variant="quiet" className={styles.small} onClick={() => setConfirming(true)}>
        {copy.remove}
      </Button>
    )

  return (
    <div ref={box} className={styles.confirmRemove} role="group" aria-label={copy.confirm}>
      <p>{copy.ask(date)}</p>
      <div className={styles.actions}>
        <Button variant="quiet" className={styles.danger} onClick={onUndo}>
          {copy.confirm}
        </Button>
        <Button variant="quiet" onClick={() => setConfirming(false)} autoFocus>
          Keep it
        </Button>
      </div>
    </div>
  )
}
