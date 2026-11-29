import { useId, useRef, useState } from 'react'
import { gates, milestones } from '../content'
import {
  applyImport,
  describeProgress,
  exportJSON,
  parseImport,
  reset,
  undoBulkChange,
  type Persisted,
} from '../progress/store'
import { setShortcutsOn, useShortcutsOn } from '../prefs'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import styles from './Tally.module.css'

type Pending = { value: Persisted; exportedOn: string | null; fileName: string }

/** Milestone + gate tally, with the progress menu (export, import, reset). */
export function Tally() {
  const p = useProgress()
  const menuId = useId()
  const fileRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<string | null>(null)
  const [confirmReset, setConfirmReset] = useState(false)
  const [pending, setPending] = useState<Pending | null>(null)
  const keysOn = useShortcutsOn()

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

  // Step 1: read and validate the file, then show what it would replace. Nothing changes yet.
  const onFile = async (file: File | undefined) => {
    if (fileRef.current) fileRef.current.value = ''
    if (!file) return
    const parsed = parseImport(await file.text())
    if (!parsed.ok) {
      setPending(null)
      setMessage(`Import failed: ${parsed.reason} Nothing was changed.`)
      return
    }
    setMessage(null)
    setConfirmReset(false)
    setPending({ value: parsed.value, exportedOn: parsed.exportedOn, fileName: file.name })
  }

  const hasProgress = p.milestones.length > 0 || p.gates.length > 0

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
        <span className={styles.label}>
          Gates<span className={styles.long}> shipped</span>
        </span>{' '}
        <b>
          {p.gates.length}/{gates.length}
        </b>
      </p>
      {!p.saved && (
        <button type="button" className={styles.notSaved} data-notsaved="" popoverTarget={menuId}>
          Not saved<span className="visually-hidden">: open progress options to export a copy</span>
        </button>
      )}
      <button
        type="button"
        className={styles.menuBtn}
        popoverTarget={menuId}
        aria-label="Progress options"
        onClick={() => {
          if (!p.undo) setMessage(null)
          setConfirmReset(false)
          setPending(null)
        }}
      >
        <Icon name="more" size={20} />
      </button>
      <div id={menuId} popover="auto" className={styles.menu}>
        <h2 className={styles.menuTitle}>Your progress</h2>
        <p className={styles.menuNote}>
          {p.saved ? (
            'Saved in this browser only. Export a copy to keep a backup.'
          ) : (
            <strong className={styles.warn}>
              This browser is not saving your progress (private window or full storage). Export a copy now, or it
              will be lost when you close the tab.
            </strong>
          )}
        </p>
        <div className={styles.menuActions}>
          <Button variant={p.saved ? 'ghost' : 'primary'} onClick={download}>
            <Icon name="download" /> Export progress
          </Button>
          <Button variant="ghost" onClick={() => fileRef.current?.click()}>
            <Icon name="upload" /> Import progress…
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

        {pending && (
          <div className={styles.confirm} role="group" aria-label="Confirm import">
            <p>
              <b>{pending.fileName}</b>
              {pending.exportedOn ? `, exported ${pending.exportedOn},` : ''} has {describeProgress(pending.value)}.
            </p>
            <p className={styles.menuNote}>
              {hasProgress
                ? `It replaces your current ${describeProgress(p)}. You can undo this until your next change.`
                : 'You have no progress here yet, so nothing is lost.'}
            </p>
            <div className={styles.menuActions}>
              <Button
                variant="ghost"
                onClick={() => {
                  applyImport(pending.value)
                  setPending(null)
                  setMessage(`Imported ${describeProgress(pending.value)}.`)
                }}
              >
                Replace with file
              </Button>
              <Button variant="quiet" onClick={() => setPending(null)} autoFocus>
                Keep mine
              </Button>
            </div>
          </div>
        )}

        <div className={styles.reset}>
          {confirmReset ? (
            <>
              <p>Clear all sign-offs and shipped gates? You can undo this until your next change.</p>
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
                <Button variant="quiet" onClick={() => setConfirmReset(false)} autoFocus>
                  Keep it
                </Button>
              </div>
            </>
          ) : (
            <Button variant="quiet" onClick={() => setConfirmReset(true)} disabled={!hasProgress}>
              Reset progress…
            </Button>
          )}
        </div>
        <div className={styles.statusRow}>
          <p role="status" className={styles.status}>
            {message}
          </p>
          {p.undo && (
            <Button
              variant="quiet"
              onClick={() => {
                undoBulkChange()
                setMessage(p.undo === 'import' ? 'Import undone. Your progress is back.' : 'Reset undone. Your progress is back.')
              }}
            >
              Undo {p.undo}
            </Button>
          )}
        </div>
        <div className={styles.keys}>
          <label className={styles.keysToggle}>
            <input type="checkbox" checked={keysOn} onChange={(e) => setShortcutsOn(e.target.checked)} />
            Keyboard shortcuts
          </label>
          {keysOn && (
            <p className={styles.keyList}>
          <span>
            <kbd>/</kbd> search
          </span>
          <span>
            <kbd>j</kbd> <kbd>k</kbd> next and previous entry
          </span>
          <span>
            <kbd>s</kbd> sign off, or ship a ready gate
          </span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
