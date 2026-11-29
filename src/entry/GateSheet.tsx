import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { facts, milestoneByNum } from '../content'
import type { Gate } from '../content/types'
import { gateKey, shipGate, unshipGate } from '../progress/store'
import { GATE_STATUS_LABEL, gateStatus, sortFacts } from '../progress/selectors'
import { useShortcutsOn } from '../prefs'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import { FactAlerts, FactsAside } from './FactsAside'
import { ProofField } from './ProofField'
import { UndoSignOff } from './UndoSignOff'
import { useEntryKeys } from './useEntryKeys'
import { useOutOfView } from './useOutOfView'
import { useSignFeedback } from './useSignFeedback'
import styles from './Sheet.module.css'


/** A portfolio gate as an entry: its milestones, stack, deliverable, and the ship action. */
export function GateSheet({ gate: g, onShipped, note }: { gate: Gate; onShipped?: () => void; note?: ReactNode }) {
  const p = useProgress()
  const keysOn = useShortcutsOn()
  const status = gateStatus(g, p)
  const shipped = status === 'shipped'
  const [actionEnd, actionHidden] = useOutOfView<HTMLSpanElement>(`${g.code}:${shipped}`)
  const key = gateKey(g.legacyId)
  const fresh = p.lastSigned === key
  const open = g.milestones.filter((n) => !p.milestones.includes(n))
  const related = sortFacts(facts.filter((f) => f.affects.some((n) => g.milestones.includes(n))))
  // Reading order: a gate sits between its last milestone and the next gate's first.
  const lastNum = g.milestones[g.milestones.length - 1]
  const prevM = milestoneByNum(lastNum)
  const nextM = milestoneByNum(lastNum + 1)
  const entryPath = (code: string) => `/m/${code.slice(1)}`
  // Word joiners keep "M06–M08" on one line.
  const range = `${milestoneByNum(g.milestones[0])?.code}⁠–⁠${milestoneByNum(g.milestones[g.milestones.length - 1])?.code}`
  const fb = useSignFeedback(key, shipped, p.signoffs[key], 'shipped', 'marked not shipped')

  const ship = () => {
    fb.willSign()
    shipGate(g.legacyId)
    onShipped?.()
  }
  const unship = () => {
    fb.willUndo()
    unshipGate(g.legacyId)
  }
  // The "s" key only ships a gate whose milestones are all signed off; shipping early stays a deliberate click.
  useEntryKeys({
    prev: prevM && entryPath(prevM.code),
    next: nextM && entryPath(nextM.code),
    onSign: !shipped && open.length === 0 ? ship : undefined,
  })

  return (
    <div className={styles.layout}>
      <article className={styles.sheet} aria-labelledby={`title-${g.code}`}>
        <div className={styles.page} data-pinned={actionHidden}>
        <header className={styles.head}>
          <h1 id={`title-${g.code}`} className={styles.h1}>
            <Stamp variant={shipped ? 'signoff' : 'code'}>{g.code}</Stamp>
            <span>{g.title}</span>
          </h1>
          <p className={styles.meta}>
            Portfolio gate for {range} · {GATE_STATUS_LABEL[status]}
          </p>
          {note && <p className={styles.meta}>{note}</p>}
          <p className={styles.lede}>
            A gate is a shipped, public repository that proves what {range} taught. Gates, not courses, measure
            progress.
          </p>
          <FactAlerts facts={related} />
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

        <section className={styles.sec} aria-labelledby={`res-${g.code}`}>
          <h2 id={`res-${g.code}`} className={styles.secTitle}>
            Result
          </h2>
          <div>
            {shipped ? (
              <>
                <div className={styles.signedRow}>
                  <p className={styles.signed} ref={fb.stampRef} tabIndex={-1}>
                  <Stamp variant="signoff" fresh={fresh}>
                    <Icon name="check" size={14} /> Shipped {p.signoffs[key] ?? '· date not recorded'}
                  </Stamp>
                  </p>
                  {fresh && <UndoSignOff kind="shipped" fresh date={p.signoffs[key]} onUndo={unship} />}
                </div>
                <ProofField code={key} what="The public repository for this gate." />
                {!fresh && (
                  <div className={styles.actions}>
                    <UndoSignOff key={key} kind="shipped" fresh={false} date={p.signoffs[key]} onUndo={unship} />
                  </div>
                )}
              </>
            ) : (
              <>
                <p className={styles.resultNote}>
                  {open.length === 0
                    ? 'Every milestone is signed off. Publish the repository, then ship the gate.'
                    : `Still open: ${open.map((n) => milestoneByNum(n)?.code).join(', ')}. You can still ship early if the repository proves them.`}
                </p>
                <div className={`${styles.actions} ${styles.resultAction}`}>
                  <Button
                    variant={open.length === 0 ? 'primary' : 'ghost'}
                    onClick={ship}
                    ref={fb.actionRef}
                    aria-keyshortcuts={keysOn ? 's' : undefined}
                  >
                    <Icon name="check" /> Ship {g.code}
                  </Button>
                  <span ref={actionEnd} aria-hidden="true" />
                  {keysOn && open.length === 0 && (
                    <span className={styles.keyHint}>
                      or press <kbd>s</kbd>
                    </span>
                  )}
                </div>
              </>
            )}
            <p role="status" className="visually-hidden">
              {fb.message}
            </p>
          </div>
        </section>

        <FactsAside facts={related} title="Dated facts for this gate" subject={range} placement="inline" />

        <div
          className={styles.stickyAction}
          ref={fb.stickyRef}
          tabIndex={-1}
          role="group"
          aria-label={shipped ? `${g.code} shipped` : `Ship ${g.code}`}
        >
          {shipped ? (
            <>
              <span className={styles.stickyDone}>
                <Stamp variant="signoff" fresh={fresh}>
                  <Icon name="check" size={14} /> Shipped {p.signoffs[key]?.slice(5) ?? ''}
                </Stamp>
              </span>
              {fresh && (
                <Button variant="quiet" onClick={unship}>
                  Undo
                </Button>
              )}
            </>
          ) : (
            <>
              <span className={styles.stickyNote}>
                {g.code} · {g.milestones.length - open.length} of {g.milestones.length} signed off
              </span>
              <Button variant={open.length === 0 ? 'primary' : 'ghost'} onClick={ship}>
                <Icon name="check" /> Ship {g.code}
              </Button>
            </>
          )}
        </div>
        </div>
      </article>
      <FactsAside facts={related} title="Dated facts for this gate" subject={range} />
    </div>
  )
}
