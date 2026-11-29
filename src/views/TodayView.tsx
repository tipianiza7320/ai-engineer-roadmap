import { useState } from 'react'
import { Link } from 'react-router'
import { gates, milestoneByNum, milestones } from '../content'
import { EntrySheet } from '../entry/EntrySheet'
import { GateSheet } from '../entry/GateSheet'
import { gateKey, today, type Progress } from '../progress/store'
import { selectCurrentEntry } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Stamp } from '../ui/Stamp'
import { Icon } from '../ui/Icon'
import { useTitle } from './useTitle'
import styles from './Views.module.css'

const DAY = 86_400_000

/** The most recent dated sign-off or ship, for the "where was I" line. */
function lastSignOff(p: Progress): { code: string; date: string } | null {
  let best: { code: string; date: string } | null = null
  for (const [code, date] of Object.entries(p.signoffs)) {
    if (!best || date > best.date || (date === best.date && code > best.code)) best = { code, date }
  }
  return best
}

function since(date: string): string {
  const days = Math.round((Date.parse(today()) - Date.parse(date)) / DAY)
  if (days <= 0) return 'today'
  if (days === 1) return 'yesterday'
  return `${days} days ago`
}

/**
 * Next step first. After a sign-off the signed entry stays on screen (holding its
 * fresh stamp) until the owner moves on; the derived current entry takes over
 * on the next visit.
 */
export function TodayView() {
  const p = useProgress()
  const [held, setHeld] = useState<{ kind: 'milestone'; num: number } | { kind: 'gate'; code: string } | null>(null)
  const current = selectCurrentEntry(milestones, gates, p)
  useTitle('Today')

  const last = lastSignOff(p)
  // Always one line, before and after a sign-off, so the page never shifts under the stamp.
  const note = last ? (
    <>
      Your last sign-off: <b>{last.code}</b> on {last.date} ({since(last.date)}).
    </>
  ) : (
    'Nothing signed off yet. The notebook starts with this entry.'
  )

  if (held?.kind === 'milestone') {
    const m = milestoneByNum(held.num)
    if (m && p.milestones.includes(m.num)) return <EntrySheet milestone={m} note={note} />
  }
  if (held?.kind === 'gate') {
    const g = gates.find((x) => x.code === held.code)
    if (g && p.gates.includes(g.legacyId)) return <GateSheet gate={g} note={note} />
  }

  if (current.kind === 'gate')
    return (
      <GateSheet
        gate={current.gate}
        note={note}
        onShipped={() => setHeld({ kind: 'gate', code: current.gate.code })}
      />
    )
  if (current.kind === 'milestone')
    return (
      <EntrySheet
        milestone={current.milestone}
        note={note}
        onSignedOff={(num) => setHeld({ kind: 'milestone', num })}
      />
    )

  return (
    <section className={styles.page} aria-labelledby="done-title">
      <h1 id="done-title" className={styles.h1}>
        The notebook is complete.
      </h1>
      <p className={styles.lede}>
        Every entry is signed off and all four gates are shipped. This is the record of what you built.
      </p>
      <ol className={styles.record}>
        {gates.map((g) => {
          const key = gateKey(g.legacyId)
          const proof = p.proofs[key]
          return (
            <li key={g.code}>
              <Stamp variant="signoff">
                <Icon name="check" size={14} /> {g.code} · {p.signoffs[key] ?? 'shipped'}
              </Stamp>
              <Link to={`/g/${g.code.slice(1)}`} className={styles.recordTitle}>
                {g.title}
              </Link>
              {proof ? (
                <a href={proof} target="_blank" rel="noreferrer" className={styles.recordLink}>
                  {proof.replace(/^https?:\/\/(www\.)?/, '')}
                  <Icon name="external" size={14} label="opens in a new tab" />
                </a>
              ) : (
                <span className={styles.note}>No repository link recorded. Add one on the gate page.</span>
              )}
            </li>
          )
        })}
      </ol>
      <p className={styles.lede}>
        Keep it current: re-check the <Link to="/facts?kind=all">dated facts</Link>, and keep going
        with the appendix reading in <Link to="/m/14">M14</Link>.
      </p>
    </section>
  )
}
