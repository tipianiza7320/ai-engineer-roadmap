import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { factsForMilestone, gateByCode, milestoneByNum } from '../content'
import type { Milestone } from '../content/types'
import { milestoneKey, signOff, undoSignOff } from '../progress/store'
import { gateStatus, sortFacts } from '../progress/selectors'
import { useShortcutsOn } from '../prefs'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import { FactAlerts, FactsAside } from './FactsAside'
import { GateMeter } from './GateMeter'
import { ProofField } from './ProofField'
import { UndoSignOff } from './UndoSignOff'
import { useEntryKeys } from './useEntryKeys'
import { useOutOfView } from './useOutOfView'
import { useSignFeedback } from './useSignFeedback'
import styles from './Sheet.module.css'

const entryPath = (m: Milestone) => `/m/${m.code.slice(1)}`
const gatePath = (code: string) => `/g/${code.slice(1)}`

/** Link text whose last word and external glyph never separate when the title wraps. */
function ExternalText({ text }: { text: string }) {
  const cut = text.lastIndexOf(' ')
  return (
    <>
      {cut > 0 ? text.slice(0, cut + 1) : ''}
      <span className={styles.nowrap}>
        {cut > 0 ? text.slice(cut + 1) : text}
        <Icon name="external" size={14} label="opens in a new tab" />
      </span>
    </>
  )
}

/** A milestone as a lab entry: Objective, Topics, Materials, Procedure, Result. */
export function EntrySheet({
  milestone: m,
  onSignedOff,
  note,
}: {
  milestone: Milestone
  onSignedOff?: (num: number) => void
  /** Extra context line under the meta, e.g. Today's "last sign-off". */
  note?: ReactNode
}) {
  const p = useProgress()
  const keysOn = useShortcutsOn()
  const key = milestoneKey(m.num)
  const done = p.milestones.includes(m.num)
  const [actionEnd, actionHidden] = useOutOfView<HTMLSpanElement>(`${key}:${done}`)
  const signedOn = p.signoffs[key]
  const fresh = p.lastSigned === key
  const gate = m.gate ? gateByCode(m.gate) : undefined
  const next = milestoneByNum(m.num + 1)
  const prev = milestoneByNum(m.num - 1)
  // The reading order runs M01..M05, G1, M06..: a gate sits after its last milestone.
  const lastOfGate = !!gate && gate.milestones[gate.milestones.length - 1] === m.num
  const prevGate = prev?.gate && prev.gate !== m.gate ? gateByCode(prev.gate) : undefined
  // This sign-off completed the gate: the payoff comes before the next milestone.
  const gateReady = !!gate && done && gateStatus(gate, p) === 'ready'
  const ownFacts = sortFacts(factsForMilestone(m.num))
  const fb = useSignFeedback(key, done, signedOn, 'signed off', 'sign-off undone')

  const sign = () => {
    fb.willSign()
    signOff(m.num)
    onSignedOff?.(m.num)
  }
  const undo = () => {
    fb.willUndo()
    undoSignOff(m.num)
  }
  useEntryKeys({
    prev: prevGate ? gatePath(prevGate.code) : prev && entryPath(prev),
    next: lastOfGate && gate ? gatePath(gate.code) : next && entryPath(next),
    onSign: done ? undefined : sign,
  })

  return (
    <div className={styles.layout}>
      <article className={styles.sheet} aria-labelledby={`title-${m.code}`}>
        <div className={styles.page} data-pinned={actionHidden}>
        <header className={styles.head}>
          <h1 id={`title-${m.code}`} className={styles.h1}>
            <Stamp variant={done ? 'signoff' : 'code'} title={done ? `Signed off ${signedOn ?? ''}`.trim() : undefined}>
              {m.code}
            </Stamp>
            <span>{m.title}</span>
          </h1>
          {gate ? (
            <GateMeter gate={gate} current={m.num} />
          ) : (
            <p className={styles.meta}>Appendix: continued learning after the four gates, not part of one.</p>
          )}
          {m.hasCert && <p className={styles.meta}>Free certificate available.</p>}
          {note && <p className={styles.meta}>{note}</p>}
          <p className={styles.lede}>{m.summary}</p>
          <FactAlerts facts={ownFacts} />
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
          <div>
            <ul className={styles.materials}>
              {m.resources.map((r, i) => (
                <li key={r.url + r.name}>
                  <a href={r.url} target="_blank" rel="noreferrer">
                    <ExternalText text={r.name} />
                  </a>
                  <span className={styles.tag}>{r.tag}</span>
                  {i === 0 && m.resources.length > 1 && <span className={styles.startHere}>Start here</span>}
                  {r.cost && <span className={styles.cost}>{r.cost}</span>}
                </li>
              ))}
            </ul>
            {m.num === 9 && (
              <p className={styles.toolLink}>
                Choosing a database for the procedure?{' '}
                <Link to="/index?focus=vdb">
                  Use the vector database picker <Icon name="arrowRight" size={14} />
                </Link>
              </p>
            )}
          </div>
        </section>

        <section className={styles.sec} aria-labelledby={`procedure-${m.code}`}>
          <h2 id={`procedure-${m.code}`} className={styles.secTitle}>
            Procedure
          </h2>
          <p className={styles.procedure}>{m.action}</p>
        </section>

        <section className={styles.sec} aria-labelledby={`result-${m.code}`}>
          <h2 id={`result-${m.code}`} className={styles.secTitle}>
            Result
          </h2>
          <div>
            {done ? (
              <>
                <div className={styles.signedRow}>
                  <p className={styles.signed} ref={fb.stampRef} tabIndex={-1}>
                  <Stamp variant="signoff" fresh={fresh}>
                    <Icon name="check" size={14} /> Signed off {signedOn ?? '· date not recorded'}
                  </Stamp>
                  </p>
                  {fresh && <UndoSignOff kind="sign-off" fresh date={signedOn} onUndo={undo} />}
                </div>
                <ProofField code={key} what="A commit, repository, or write-up that shows the procedure's output." />
                <div className={styles.actions}>
                  {gateReady && gate ? (
                    <Link to={gatePath(gate.code)} className={styles.nextLink}>
                      Next: ship {gate.code} {gate.title} <Icon name="arrowRight" size={14} />
                    </Link>
                  ) : (
                    next && (
                      <Link to={entryPath(next)} className={styles.nextLink}>
                        Next: {next.code} {next.title} <Icon name="arrowRight" size={14} />
                      </Link>
                    )
                  )}
                  {!fresh && <UndoSignOff key={key} kind="sign-off" fresh={false} date={signedOn} onUndo={undo} />}
                </div>
              </>
            ) : (
              <>
                <p className={styles.resultNote}>Sign off when the procedure's output is committed or written up.</p>
                <div className={`${styles.actions} ${styles.resultAction}`}>
                  <Button onClick={sign} ref={fb.actionRef} aria-keyshortcuts={keysOn ? 's' : undefined}>
                    <Icon name="check" /> Sign off {m.code}
                  </Button>
                  {keysOn && (
                    <span className={styles.keyHint}>
                      or press <kbd>s</kbd>
                    </span>
                  )}
                  <span ref={actionEnd} aria-hidden="true" />
                </div>
              </>
            )}
            <p role="status" className="visually-hidden">
              {fb.message}
            </p>
          </div>
        </section>

        <FactsAside facts={ownFacts} title="Dated facts for this entry" placement="inline" />

        {/* Phones: the action, and then its confirmation, kept in reach while reading.
            Only one of the Result button and this bar is displayed at any width. */}
        <div
          className={styles.stickyAction}
          ref={fb.stickyRef}
          tabIndex={-1}
          role="group"
          aria-label={done ? `${m.code} signed off` : `Sign off ${m.code}`}
        >
          {done ? (
            <>
              <span className={styles.stickyDone}>
                <Stamp variant="signoff" fresh={fresh}>
                  <Icon name="check" size={14} /> {signedOn ? signedOn.slice(5) : 'Signed'}
                </Stamp>
                {gateReady && gate ? (
                  <Link to={gatePath(gate.code)} className={styles.nextLink}>
                    Next: ship {gate.code} <Icon name="arrowRight" size={14} />
                  </Link>
                ) : (
                  next && (
                    <Link to={entryPath(next)} className={styles.nextLink}>
                      Next: {next.code} <Icon name="arrowRight" size={14} />
                    </Link>
                  )
                )}
              </span>
              {fresh && (
                <Button variant="quiet" onClick={undo}>
                  Undo
                </Button>
              )}
            </>
          ) : (
            <>
              <span className={styles.stickyNote}>
                {m.code} · {m.resources.length} free resources
              </span>
              <Button onClick={sign}>
                <Icon name="check" /> Sign off {m.code}
              </Button>
            </>
          )}
        </div>
        </div>
      </article>
      <FactsAside facts={ownFacts} title="Dated facts for this entry" />
    </div>
  )
}
