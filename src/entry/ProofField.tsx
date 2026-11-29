import { useId, useState } from 'react'
import { setProof } from '../progress/store'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import styles from './ProofField.module.css'

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

/** The proof behind a sign-off: a commit, repository, or write-up link stored next to the date. */
export function ProofField({ code, what }: { code: string; what: string }) {
  const p = useProgress()
  const url = p.proofs[code]
  const inputId = useId()
  const errorId = useId()
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  const [error, setError] = useState(false)

  if (!editing) {
    return url ? (
      <p className={styles.proof}>
        <span className={styles.label}>Proof</span>
        <a href={url} target="_blank" rel="noreferrer" className={styles.link}>
          {display(url)}
          <Icon name="external" size={14} label="opens in a new tab" />
        </a>
        <Button
          variant="quiet"
          className={styles.small}
          onClick={() => {
            setDraft(url)
            setError(false)
            setEditing(true)
          }}
        >
          Edit<span className="visually-hidden"> proof link for {code}</span>
        </Button>
      </p>
    ) : (
      <p className={styles.proof}>
        <Button
          variant="quiet"
          className={styles.small}
          onClick={() => {
            setDraft('')
            setError(false)
            setEditing(true)
          }}
        >
          Add proof link<span className="visually-hidden"> for {code}</span>
        </Button>
        <span className={styles.hint}>{what}</span>
      </p>
    )
  }

  return (
    <form
      noValidate
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault()
        if (setProof(code, draft)) setEditing(false)
        else setError(true)
      }}
    >
      <label htmlFor={inputId} className={styles.label}>
        Proof link for {code}
      </label>
      <div className={styles.row}>
        <input
          id={inputId}
          type="url"
          inputMode="url"
          className={styles.input}
          placeholder="https://github.com/you/repo/commit/…"
          value={draft}
          onChange={(e) => {
            setDraft(e.target.value)
            setError(false)
          }}
          aria-invalid={error}
          aria-describedby={error ? errorId : undefined}
          autoFocus
        />
        <Button variant="ghost" type="submit">
          Save
        </Button>
        <Button variant="quiet" onClick={() => setEditing(false)}>
          Cancel
        </Button>
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          That is not a web link. Paste the address of a commit, repository, or write-up, or leave it empty to remove the proof.
        </p>
      )}
    </form>
  )
}
