import { Link } from 'react-router'
import { factsForMilestone, gateByCode, milestoneByNum } from '../content'
import type { Milestone } from '../content/types'
import { milestoneKey, signOff, undoSignOff } from '../progress/store'
import { sortFacts } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import { FactsAside } from './FactsAside'
import styles from './Sheet.module.css'

/** A milestone as a lab entry: Objective, Topics, Materials, Procedure, Result. */
export function EntrySheet({ milestone: m, onSignedOff }: { milestone: Milestone; onSignedOff?: (num: number) => void }) {
  const p = useProgress()
  const key = milestoneKey(m.num)
  const done = p.milestones.includes(m.num)
  const signedOn = p.signoffs[key]
  const gate = m.gate ? gateByCode(m.gate) : undefined
  const next = milestoneByNum(m.num + 1)
  const ownFacts = sortFacts(factsForMilestone(m.num))
  const sign = () => {
    signOff(m.num)
    onSignedOff?.(m.num)
  }

  return (
    <div className={styles.layout}>
      <article className={styles.sheet} aria-labelledby={`title-${m.code}`}>
        <header className={styles.head}>
          <h1 id={`title-${m.code}`} className={styles.h1}>
            <Stamp variant={done ? "signoff" : "code"}>{m.code}</Stamp>
            <span>{m.title}</span>
          </h1>
          <p className={styles.meta}>
            {gate ? (
              <>
                Feeds <Link to={`/g/${gate.code.slice(1)}`}>{gate.code} {gate.title}</Link>
              </>
            ) : (
              'Appendix: continued learning, not part of a gate'
            )}
            {m.hasCert && <> · Free certificate available</>}
          </p>
          <p className={styles.lede}>{m.summary}</p>
        </header>

        <section className={styles.sec} aria-labelledby={`topics-${m.code}`}>
          <h2 id={`topics-${m.code}`} className={styles.secTitle}>
            Topics
          </h2>
          <p className={styles.topics}>{m.subtopics.join(' · ')}</p>
        </section>

        <section className={styles.sec} aria-labelledby={`materials-${m.code}`}>
          <h2 id={`materials-${m.code}`} className={styles.secTitle}>
            Materials
          </h2>
          <ul className={styles.materials}>
            {m.resources.map((r) => (
              <li key={r.url + r.name}>
                <a href={r.url} target="_blank" rel="noreferrer">
                  {r.name}
                  <Icon name="external" size={14} label="opens in a new tab" />
                </a>
                <span className={styles.tag}>{r.tag}</span>
                {r.cost && <span className={styles.cost}>{r.cost}</span>}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.sec} aria-labelledby={`procedure-${m.code}`}>
          <h2 id={`procedure-${m.code}`} className={styles.secTitle}>
            Procedure
          </h2>
          <p className={styles.procedure}>{m.action}</p>
        </section>

        <FactsAside facts={ownFacts} title="Dated facts for this entry" placement="inline" />

        <section className={styles.sec} aria-labelledby={`result-${m.code}`}>
          <h2 id={`result-${m.code}`} className={styles.secTitle}>
            Result
          </h2>
          <div>
            {done ? (
              <>
                <p className={styles.signed}>
                  <Stamp variant="signoff" fresh={p.lastSigned === key}>
                    <Icon name="check" size={14} /> Signed off {signedOn ?? '· date not recorded'}
                  </Stamp>
                </p>
                <div className={styles.actions}>
                  {next && (
                    <Link to={`/m/${next.code.slice(1)}`} className={styles.nextLink}>
                      Next: {next.code} {next.title} <Icon name="arrowRight" size={14} />
                    </Link>
                  )}
                  <Button variant="quiet" onClick={() => undoSignOff(m.num)}>
                    Undo sign-off
                  </Button>
                </div>
              </>
            ) : (
              <>
                <p className={styles.resultNote}>Sign off when the procedure's output is committed or written up.</p>
                <div className={`${styles.actions} ${styles.resultAction}`}>
                  <Button onClick={sign}>
                    <Icon name="check" /> Sign off {m.code}
                  </Button>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Phones: the same action, kept in reach while reading the entry.
            Only one of the two buttons is displayed at any width. */}
        {!done && (
          <div className={styles.stickyAction}>
            <span className={styles.stickyNote}>
              {m.code} · {m.resources.length} free resources
            </span>
            <Button onClick={sign}>
              <Icon name="check" /> Sign off {m.code}
            </Button>
          </div>
        )}
      </article>
      <FactsAside facts={ownFacts} title="Dated facts for this entry" />
    </div>
  )
}
