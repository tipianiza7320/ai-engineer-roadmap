import { useEffect, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import { facts, layerByCode, layers, milestoneByNum } from '../content'
import { milestoneKey } from '../progress/store'
import { useProgress } from '../progress/useProgress'
import { Stamp } from '../ui/Stamp'
import styles from './ArchitectureView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

/** A caveat is a dated claim too: point at the facts it restates and say whether it has been re-checked. */
function CaveatFooter({ codes }: { codes: string[] }) {
  const linked = facts.filter((f) => codes.includes(f.code))
  const checked = linked.length > 0 && linked.every((f) => f.checkedOn)
  return (
    <p className={styles.caveatFoot}>
      {checked ? (
        <Stamp variant="checked">Checked</Stamp>
      ) : (
        <Stamp variant="unverified" title="Not yet re-checked against a source in 2026">
          Unverified
        </Stamp>
      )}
      {linked.length > 0 && (
        <span>
          Dated facts:{' '}
          {linked.map((f, i) => (
            <span key={f.code}>
              {i > 0 && ', '}
              <Link to={`/facts?kind=${f.kind}`} className={styles.code}>
                {f.code}
              </Link>
            </span>
          ))}
        </span>
      )}
    </p>
  )
}

/** Six layers of a production AI system. Selecting one marks its milestones in the Index rail. */
export function ArchitectureView() {
  useTitle('Architecture')
  const p = useProgress()
  const [params, setParams] = useSearchParams()
  const active = layerByCode(params.get('layer') ?? '')
  const stack = [...layers].reverse()
  const detailRef = useRef<HTMLElement>(null)
  const picked = useRef(false)

  // On stacked layouts (and zoomed desktops) the detail sits below all six layers.
  // After a choice, bring it into view and move focus there; leave it alone when it is already visible.
  useEffect(() => {
    if (!picked.current) return
    picked.current = false
    const el = detailRef.current
    if (!el) return
    if (el.getBoundingClientRect().top < window.innerHeight - 120) return
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'start' })
  }, [active?.code])

  return (
    <section className={v.page} aria-labelledby="arch-title">
      <h1 id="arch-title" className={v.h1}>
        How the milestones stack into a real system
      </h1>
      <p className={v.lede}>
        Six layers, foundation at the bottom. Choose a layer to read how it works and which entries build it; on wide
        screens those entries are also highlighted in the index.
      </p>

      <div className={styles.grid}>
        <ol className={styles.stack} aria-label="Layers, top to bottom">
          {stack.map((l) => {
            const signed = l.milestones.filter((n) => p.milestones.includes(n)).length
            return (
              <li key={l.code}>
                <button
                  type="button"
                  aria-pressed={l.code === active?.code}
                  className={styles.layer}
                  onClick={() => {
                    picked.current = l.code !== active?.code
                    setParams(l.code === active?.code ? {} : { layer: l.code }, { replace: true })
                  }}
                >
                  <span className={styles.code}>{l.code}</span>
                  <span className={styles.name}>{l.title}</span>
                  <span className={styles.ms}>
                    {l.milestones.map((n) => milestoneByNum(n)?.code).join(' ')} · {signed}/{l.milestones.length}{' '}
                    signed off
                  </span>
                </button>
              </li>
            )
          })}
        </ol>

        <p role="status" className="visually-hidden">
          {active ? `Showing ${active.code} ${active.title}, ${active.milestones.length} entries.` : ''}
        </p>

        {active ? (
          <article className={styles.detail} aria-labelledby="layer-title" ref={detailRef} tabIndex={-1}>
            <h2 id="layer-title" className={styles.detailTitle}>
              <span className={styles.code}>{active.code}</span> {active.title}
            </h2>
            <p className={styles.summary}>{active.summary}</p>
            <h3 className={styles.label}>Core stack</h3>
            <ul className={styles.components}>
              {active.components.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h3 className={styles.label}>Keep in mind</h3>
            <div className={styles.caveat}>
              <p>{active.caveat}</p>
              <CaveatFooter codes={active.facts ?? []} />
            </div>
            <h3 className={styles.label}>Entries in this layer</h3>
            <ul className={styles.entries}>
              {active.milestones.map((n) => {
                const m = milestoneByNum(n)
                if (!m) return null
                const done = p.milestones.includes(n)
                return (
                  <li key={n}>
                    <Link to={`/m/${m.code.slice(1)}`}>
                      <span className={styles.code}>{m.code}</span> {m.title}
                    </Link>
                    <span className={styles.entryStatus} data-done={done}>
                      {done ? `Signed off ${p.signoffs[milestoneKey(n)]?.slice(5) ?? ''}`.trim() : 'Open'}
                    </span>
                  </li>
                )
              })}
            </ul>
          </article>
        ) : (
          <div className={styles.detail}>
            <p className={styles.summary}>
              No layer chosen. Start with <b>L1</b> at the bottom of the stack: everything above it depends on it.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
