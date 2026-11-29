import { Link } from 'react-router'
import { gates, milestoneByNum } from '../content'
import { gateKey } from '../progress/store'
import { GATE_STATUS_LABEL, gateStatus } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import styles from './GatesView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

export function GatesView() {
  useTitle('Gates')
  const p = useProgress()
  return (
    <section className={v.page} aria-labelledby="gates-title">
      <h1 id="gates-title" className={v.h1}>
        Four gates, four shipped repositories
      </h1>
      <p className={v.lede}>
        Certificates help with screening; shipped, evaluated code is the proof. Each gate closes a run of milestones with
        a public project.
      </p>
      <ol className={styles.list}>
        {gates.map((g) => {
          const status = gateStatus(g, p)
          const key = gateKey(g.legacyId)
          const done = g.milestones.filter((n) => p.milestones.includes(n)).length
          const proof = p.proofs[key]
          return (
            <li key={g.code} className={styles.row}>
              <Stamp variant={status === 'shipped' ? 'signoff' : 'code'}>{g.code}</Stamp>
              <div>
                <h2 className={styles.title}>
                  <Link to={`/g/${g.code.slice(1)}`}>{g.title}</Link>
                </h2>
                <p className={styles.meta}>
                  {milestoneByNum(g.milestones[0])?.code}{'⁠–⁠'}{milestoneByNum(g.milestones[g.milestones.length - 1])?.code}{' '}
                  · {done}/{g.milestones.length} signed off · {g.stack.join(' · ')}
                </p>
                {status === 'shipped' &&
                  (proof ? (
                    <a href={proof} target="_blank" rel="noreferrer" className={styles.proof}>
                      {proof.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                      <Icon name="external" size={14} label="opens in a new tab" />
                    </a>
                  ) : (
                    <p className={styles.meta}>
                      No repository link recorded. <Link to={`/g/${g.code.slice(1)}`}>Add one on the gate page</Link>.
                    </p>
                  ))}
              </div>
              <span className={`${styles.status} ${styles[status] ?? ''}`}>
                {status === 'shipped' ? `Shipped ${p.signoffs[key] ?? ''}`.trim() : GATE_STATUS_LABEL[status]}
              </span>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
