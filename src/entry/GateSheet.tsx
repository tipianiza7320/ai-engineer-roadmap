import { Link } from 'react-router'
import { facts, milestoneByNum } from '../content'
import type { Gate } from '../content/types'
import { gateKey, shipGate, unshipGate } from '../progress/store'
import { GATE_STATUS_LABEL, gateStatus, sortFacts } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import { FactsAside } from './FactsAside'
import styles from './Sheet.module.css'

/** A portfolio gate as an entry: its milestones, stack, deliverable, and the ship action. */
export function GateSheet({ gate: g, onShipped }: { gate: Gate; onShipped?: () => void }) {
  const p = useProgress()
  const status = gateStatus(g, p)
  const key = gateKey(g.legacyId)
  const open = g.milestones.filter((n) => !p.milestones.includes(n))
  const related = sortFacts(facts.filter((f) => f.affects.some((n) => g.milestones.includes(n))))
  // Word joiners keep "M06–M08" on one line.
  const range = `${milestoneByNum(g.milestones[0])?.code}⁠–⁠${milestoneByNum(g.milestones[g.milestones.length - 1])?.code}`

  return (
    <div className={styles.layout}>
      <article className={styles.sheet} aria-labelledby={`title-${g.code}`}>
        <header className={styles.head}>
          <h1 id={`title-${g.code}`} className={styles.h1}>
            <Stamp variant={status === "shipped" ? "signoff" : "code"}>{g.code}</Stamp>
            <span>{g.title}</span>
          </h1>
          <p className={styles.meta}>
            Portfolio gate for {range} · {GATE_STATUS_LABEL[status]}
          </p>
          <p className={styles.lede}>
            Gates are the measure of progress: a shipped, public repository that proves {range}.
          </p>
        </header>

        <section className={styles.sec} aria-labelledby={`ms-${g.code}`}>
          <h2 id={`ms-${g.code}`} className={styles.secTitle}>
            Milestones
          </h2>
          <ul className={styles.list}>
            {g.milestones.map((n) => {
              const m = milestoneByNum(n)
              if (!m) return null
              const done = p.milestones.includes(n)
              return (
                <li key={n}>
                  <Link to={`/m/${m.code.slice(1)}`}>
                    {m.code} {m.title}
                  </Link>
                  <span className={styles.inlineStatus} data-done={done}>
                    {done ? 'Signed off' : 'Open'}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>

        <section className={styles.sec} aria-labelledby={`stack-${g.code}`}>
          <h2 id={`stack-${g.code}`} className={styles.secTitle}>
            Stack
          </h2>
          <p className={styles.topics}>{g.stack.join(' · ')}</p>
        </section>

        <section className={styles.sec} aria-labelledby={`proc-${g.code}`}>
          <h2 id={`proc-${g.code}`} className={styles.secTitle}>
            Deliverable
          </h2>
          <p className={styles.procedure}>{g.deliverable}</p>
        </section>

        <FactsAside facts={related} title="Dated facts for this gate" placement="inline" />

        <section className={styles.sec} aria-labelledby={`res-${g.code}`}>
          <h2 id={`res-${g.code}`} className={styles.secTitle}>
            Result
          </h2>
          <div>
            {status === 'shipped' ? (
              <>
                <p className={styles.signed}>
                  <Stamp variant="signoff" fresh={p.lastSigned === key}>
                    <Icon name="check" size={14} /> Shipped {p.signoffs[key] ?? '· date not recorded'}
                  </Stamp>
                </p>
                <div className={styles.actions}>
                  <Button variant="quiet" onClick={() => unshipGate(g.legacyId)}>
                    Undo shipped
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className={styles.resultNote}>
                  {open.length === 0
                    ? 'Every milestone is signed off. Publish the repository, then mark the gate shipped.'
                    : `Still open: ${open.map((n) => milestoneByNum(n)?.code).join(', ')}. You can still ship early if the repository proves them.`}
                </p>
                <div className={styles.actions}>
                  <Button
                    variant={open.length === 0 ? 'primary' : 'ghost'}
                    onClick={() => {
                      shipGate(g.legacyId)
                      onShipped?.()
                    }}
                  >
                    <Icon name="check" /> Mark {g.code} shipped
                  </Button>
                </div>
              </>
            )}
          </div>
        </section>
      </article>
      <FactsAside facts={related} title="Dated facts for this gate" />
    </div>
  )
}
