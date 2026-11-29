import { useSearchParams } from 'react-router'
import { facts } from '../content'
import type { FactKind } from '../content/types'
import { FactItem } from '../entry/FactsAside'
import { sortFacts } from '../progress/selectors'
import { Segmented } from '../ui/Segmented'
import styles from './FactsView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

type KindTab = FactKind | 'all'

const KINDS: { id: KindTab; label: string; intro: string }[] = [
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
  {
    id: 'all',
    label: 'All',
    intro: 'Every dated fact, retirements first.',
  },
]

export function FactsView() {
  useTitle('Dated facts')
  const [params, setParams] = useSearchParams()
  const current = KINDS.find((k) => k.id === params.get('kind')) ?? KINDS[0]
  const onlyUnverified = params.get('status') === 'unverified'
  const list = sortFacts(
    facts.filter((f) => (current.id === 'all' || f.kind === current.id) && (!onlyUnverified || f.checkedOn === null)),
  )
  const unverified = facts.filter((f) => f.checkedOn === null).length
  const noSource = facts.filter((f) => f.source === null).length
  const update = (kind: KindTab, unv: boolean) => {
    const sp = new URLSearchParams({ kind })
    if (unv) sp.set('status', 'unverified')
    setParams(sp, { replace: true })
  }

  return (
    <section className={v.page} aria-labelledby="facts-title">
      <h1 id="facts-title" className={v.h1}>
        Dated facts
      </h1>
      <p className={v.lede}>
        These change over time, so each fact carries the month it was last checked against its source.{' '}
        {unverified > 0 && (
          <>
            <strong>
              {unverified} of {facts.length}
            </strong>{' '}
            have not been re-checked since they were migrated
            {noSource === facts.length ? ', and none links a source yet.' : noSource > 0 ? `, and ${noSource} have no source link.` : '.'}
          </>
        )}
      </p>

      <div className={styles.tabs}>
        <Segmented
          kind="tab"
          label="Kind of fact"
          controls="facts-panel"
          options={KINDS.map((k) => ({ value: k.id, label: k.label, id: `tab-${k.id}` }))}
          value={current.id}
          onChange={(kind) => update(kind, onlyUnverified)}
        />
        {/* Only useful once some facts are checked and some are not; hidden while it would change nothing. */}
        {(onlyUnverified || (unverified > 0 && unverified < facts.length)) && (
          <label className={styles.check}>
            <input
              type="checkbox"
              checked={onlyUnverified}
              onChange={(e) => update(current.id, e.target.checked)}
            />
            Not yet re-checked only
          </label>
        )}
      </div>

      <div id="facts-panel" role="tabpanel" aria-labelledby={`tab-${current.id}`} className={styles.panel}>
        <p className={v.note}>
          {current.intro} {list.length} {list.length === 1 ? 'fact' : 'facts'}
          {onlyUnverified ? ' not yet re-checked' : ''}.
        </p>
        {list.length > 0 ? (
          <ul className={styles.list}>
            {list.map((f) => (
              <li key={f.code}>
                <FactItem fact={f} headingLevel={2} />
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>Every fact of this kind has been re-checked.</p>
        )}
      </div>
    </section>
  )
}
