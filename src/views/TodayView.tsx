import { useState } from 'react'
import { Link } from 'react-router'
import { gates, milestoneByNum, milestones } from '../content'
import { EntrySheet } from '../entry/EntrySheet'
import { GateSheet } from '../entry/GateSheet'
import { selectCurrentEntry } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { useTitle } from './useTitle'
import styles from './Views.module.css'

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

  if (held?.kind === 'milestone') {
    const m = milestoneByNum(held.num)
    if (m && p.milestones.includes(m.num)) return <EntrySheet milestone={m} />
  }
  if (held?.kind === 'gate') {
    const g = gates.find((x) => x.code === held.code)
    if (g && p.gates.includes(g.legacyId)) return <GateSheet gate={g} />
  }

  if (current.kind === 'gate')
    return <GateSheet gate={current.gate} onShipped={() => setHeld({ kind: 'gate', code: current.gate.code })} />
  if (current.kind === 'milestone')
    return (
      <EntrySheet milestone={current.milestone} onSignedOff={(num) => setHeld({ kind: 'milestone', num })} />
    )

  return (
    <section className={styles.page}>
      <h1 className={styles.h1}>Every entry is signed off and every gate is shipped.</h1>
      <p className={styles.lede}>
        The notebook is complete. Keep it current: re-check the <Link to="/facts">dated facts</Link>, and keep
        going with the appendix reading in <Link to="/m/14">M14</Link>.
      </p>
    </section>
  )
}
