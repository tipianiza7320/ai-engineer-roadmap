import { Link } from 'react-router'
import type { Gate } from '../content/types'
import { milestoneByNum } from '../content'
import { GATE_STATUS_LABEL, gateStatus } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import styles from './GateMeter.module.css'

/** Which gate an entry is proof for, and how far that gate has got. */
export function GateMeter({ gate: g, current }: { gate: Gate; current?: number }) {
  const p = useProgress()
  const done = g.milestones.filter((n) => p.milestones.includes(n)).length
  const status = gateStatus(g, p)
  return (
    <p className={styles.meter}>
      <span>
        Counts toward gate <Link to={`/g/${g.code.slice(1)}`}>{g.code} {g.title}</Link>
      </span>
      <span className={styles.progress}>
        <span className={styles.cells} aria-hidden="true">
          {g.milestones.map((n) => (
            <i
              key={n}
              title={milestoneByNum(n)?.code}
              data-on={p.milestones.includes(n)}
              data-current={n === current}
            />
          ))}
        </span>
        <span className={styles.count}>
          {status === 'shipped' || status === 'ready'
            ? GATE_STATUS_LABEL[status]
            : `${done} of ${g.milestones.length} signed off`}
        </span>
      </span>
    </p>
  )
}
