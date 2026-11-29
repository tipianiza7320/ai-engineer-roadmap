import { useId, useRef, useState } from 'react'
import { gates, milestones } from '../content'
import { applyImport, exportJSON, parseImport, reset } from '../progress/store'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import styles from './Tally.module.css'

/** Milestone + gate tally, with the progress menu (export, import, reset). */
export function Tally() {
  const p = useProgress()
  const menuId = useId()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)

  const download = () => {
    const blob = new Blob([exportJSON()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ai-roadmap-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage('Progress exported.')
  }

  const onFile = async (file: File | undefined) => {
    if (!file) return
    const parsed = parseImport(await file.text())
    if (!parsed.ok) {
      setMessage(`Import failed: ${parsed.reason} Nothing was changed.`)
      return
    }
    const r = applyImport(parsed.value)
    setMessage(`Imported ${r.milestones} milestones and ${r.gates} gates.`)
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className={styles.tally}>
      <p className={styles.count}>
        <span className={styles.label}>Milestones</span>{' '}
        <b>
          {p.milestones.length}/{milestones.length}
        </b>
        <span className={styles.cells} aria-hidden="true">
          {milestones.map((m) => (
            <i key={m.code} className={p.milestones.includes(m.num) ? styles.on : ''} />
          ))}
        </span>
      </p>
      <p className={styles.count}>
        <span className={styles.label}>Gates shipped</span>{' '}
        <b>
          {p.gates.length}/{gates.length}
        </b>
      </p>
      <button
        type="button"
        className={styles.menuBtn}
        popoverTarget={menuId}
        aria-label="Progress options"
        onClick={() => {
          setMessage(null)
          setConfirmReset(false)
        }}
      >
        <Icon name="more" size={20} />
      </button>
      <div id={menuId} popover="auto" className={styles.menu}>
        <h2 className={styles.menuTitle}>Your progress</h2>
        <p className={styles.menuNote}>
          Saved in this browser only.{' '}
          {p.saved ? 'Export a copy to keep a backup.' : 'The last change could not be saved here; export a copy now.'}
        </p>
        <div className={styles.menuActions}>
          <Button variant="ghost" onClick={download}>
            <Icon name="download" /> Export progress
          </Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            <Icon name="upload" /> Import progress
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="visually-hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
        </div>
        <div className={styles.reset}>
          {confirmReset ? (
            <>
              <p>Clear all sign-offs and shipped gates? Export first if you might want them back.</p>
              <div className={styles.menuActions}>
                <Button
                  variant="quiet"
                  className={styles.danger}
                  onClick={() => {
                    reset()
                    setConfirmReset(false)
                    setMessage('Progress cleared.')
                  }}
                >
                  Clear progress
                </Button>
                <Button variant="quiet" onClick={() => setConfirmReset(false)}>
                  Keep it
                </Button>
              </div>
            </>
          ) : (
            <Button variant="quiet" onClick={() => setConfirmReset(true)}>
              Reset progress…
            </Button>
          )}
        </div>
        <p role="status" className={styles.status}>
          {message}
        </p>
      </div>
    </div>
  )
}
