import { Link, useSearchParams } from 'react-router'
import { layerByCode, layers, milestoneByNum } from '../content'
import styles from './ArchitectureView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

/** Six layers of a production AI system. Selecting one marks its milestones in the Index rail. */
export function ArchitectureView() {
  useTitle('Architecture')
  const [params, setParams] = useSearchParams()
  const active = layerByCode(params.get('layer') ?? '')
  const stack = [...layers].reverse()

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
          {stack.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                aria-pressed={l.code === active?.code}
                className={styles.layer}
                onClick={() => setParams(l.code === active?.code ? {} : { layer: l.code }, { replace: true })}
              >
                <span className={styles.code}>{l.code}</span>
                <span className={styles.name}>{l.title}</span>
                <span className={styles.ms}>
                  {l.milestones.map((n) => milestoneByNum(n)?.code).join(' ')}
                </span>
              </button>
            </li>
          ))}
        </ol>

        <p role="status" className="visually-hidden">
          {active ? `Showing ${active.code} ${active.title}, ${active.milestones.length} entries.` : ''}
        </p>

        {active ? (
          <article className={styles.detail} aria-labelledby="layer-title">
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
            <h3 className={styles.label}>Guardrail</h3>
            <p className={styles.caveat}>{active.caveat}</p>
            <h3 className={styles.label}>Entries in this layer</h3>
            <ul className={styles.entries}>
              {active.milestones.map((n) => {
                const m = milestoneByNum(n)
                return m ? (
                  <li key={n}>
                    <Link to={`/m/${m.code.slice(1)}`}>
                      <span className={styles.code}>{m.code}</span> {m.title}
                    </Link>
                  </li>
                ) : null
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
