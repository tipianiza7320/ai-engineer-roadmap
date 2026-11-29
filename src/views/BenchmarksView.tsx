import { useState } from 'react'
import { benchmarks } from '../content'
import type { Benchmark } from '../content/types'
import { Stamp } from '../ui/Stamp'
import styles from './BenchmarksView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

const fmt = (value: number, unit: string) =>
  unit === 'USD' ? `$${value.toFixed(3)}` : unit === '%' ? `${value.toFixed(1)}%` : `${value} ${unit}`

/** A comparison as a semantic table with proportional bars. */
function Compare({ b }: { b: Benchmark }) {
  const [modeId, setModeId] = useState(b.modes[0].id)
  const mode = b.modes.find((m) => m.id === modeId) ?? b.modes[0]
  const max = Math.max(...mode.rows.map((r) => r.value))
  const title = mode.title ?? b.title

  return (
    <article className={styles.card} aria-labelledby={`b-${b.id}`}>
      <div className={v.sectionHead}>
        <h2 id={`b-${b.id}`} className={v.h2}>
          {title}
        </h2>
        {b.modes.length > 1 && (
          <div className={v.seg} role="group" aria-label="Metric">
            {b.modes.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === mode.id} onClick={() => setModeId(m.id)}>
                {m.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className={styles.caption}>{mode.caption}</p>
      <table className={styles.bars}>
        <caption className="visually-hidden">
          {title}: {mode.metric}
        </caption>
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">{mode.metric}</th>
          </tr>
        </thead>
        <tbody>
          {mode.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>
                <span className={styles.track}>
                  <span className={styles.bar} style={{ width: `${(r.value / max) * 100}%` }} />
                </span>
                <span className={styles.value}>{fmt(r.value, mode.unit)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.takeaway}>{mode.takeaway ?? b.takeaway}</p>
      <p className={styles.provenance}>
        {b.measuredOn ? (
          <Stamp variant="checked">Measured {b.measuredOn}</Stamp>
        ) : (
          <Stamp variant="unverified">Unverified · no source recorded</Stamp>
        )}
        {b.source && (
          <a href={b.source} target="_blank" rel="noreferrer">
            Source
          </a>
        )}
      </p>
    </article>
  )
}

export function BenchmarksView() {
  useTitle('Benchmarks')
  return (
    <section className={v.page} aria-labelledby="bench-title">
      <h1 id="bench-title" className={v.h1}>
        Benchmarks for engineering choices
      </h1>
      <p className={v.lede}>
        Two comparisons that change how you route models and chunk documents. The figures came with the original study
        guide and have no recorded source yet, so treat them as directional until they are re-checked.
      </p>
      <div className={styles.list}>
        {benchmarks.map((b) => (
          <Compare key={b.id} b={b} />
        ))}
      </div>
    </section>
  )
}
