import { useSearchParams } from 'react-router'
import { facts } from '../content'
import type { FactKind } from '../content/types'
import { FactItem } from '../entry/FactsAside'
import { sortFacts } from '../progress/selectors'
import styles from './FactsView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

const KINDS: { id: FactKind; label: string; intro: string }[] = [
  {
    id: 'api',
    label: 'API retirements',
    intro: 'APIs named on the roadmap that have shut down or are scheduled to, each with its active replacement.',
  },
  {
    id: 'lab',
    label: 'Free compute',
    intro: 'Sandboxes, GPUs and API tiers the plan relies on, with exactly what is free.',
  },
  {
    id: 'course',
    label: 'Courses & certificates',
    intro: 'Which courses and certificates are still free, and where a paywall begins.',
  },
]

export function FactsView() {
  useTitle('Dated facts')
  const [params, setParams] = useSearchParams()
  const kind = (KINDS.find((k) => k.id === params.get('kind')) ?? KINDS[0]).id
  const current = KINDS.find((k) => k.id === kind)!
  const list = sortFacts(facts.filter((f) => f.kind === kind))
  const unverified = facts.filter((f) => f.checkedOn === null).length

  return (
    <section className={v.page} aria-labelledby="facts-title">
      <h1 id="facts-title" className={v.h1}>
        Dated facts
      </h1>
      <p className={v.lede}>
        Everything here changes over time, so every fact carries the month it was last checked against its source.{' '}
        {unverified > 0 && (
          <>
            <strong>
              {unverified} of {facts.length}
            </strong>{' '}
            have not been re-checked since they were migrated and are stamped unverified.
          </>
        )}
      </p>

      <div className={styles.tabs}>
        <div className={v.seg} role="tablist" aria-label="Kind of fact">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              role="tab"
              id={`tab-${k.id}`}
              aria-selected={k.id === kind}
              aria-controls="facts-panel"
              onClick={() => setParams({ kind: k.id }, { replace: true })}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      <div id="facts-panel" role="tabpanel" aria-labelledby={`tab-${kind}`} className={styles.panel}>
        <p className={v.note}>{current.intro}</p>
        <ul className={styles.list}>
          {list.map((f) => (
            <li key={f.code}>
              <FactItem fact={f} headingLevel={2} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
