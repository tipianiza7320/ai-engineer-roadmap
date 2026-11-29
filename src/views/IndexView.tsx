import { useId } from 'react'
import { Link, useSearchParams } from 'react-router'
import { milestones, vectorDbPicks } from '../content'
import type { Stage } from '../content/types'
import { milestoneKey } from '../progress/store'
import { STAGE_LABEL, hasActiveFilters, matchMilestone, type IndexFilters } from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import styles from './IndexView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

const STAGES: (Stage | 'all')[] = ['all', 'foundations', 'prompt-safety', 'rag-oss', 'agents-multi']
const isStage = (s: string | null): s is Stage => !!s && (STAGES as string[]).includes(s) && s !== 'all'

export function IndexView() {
  useTitle('Index')
  const p = useProgress()
  const [params, setParams] = useSearchParams()
  const filters: IndexFilters = {
    q: params.get('q') ?? '',
    stage: isStage(params.get('stage')) ? (params.get('stage') as Stage) : 'all',
    cert: params.get('cert') === '1',
  }
  const set = (patch: Partial<IndexFilters>) => {
    const next = { ...filters, ...patch }
    const sp = new URLSearchParams()
    if (next.q) sp.set('q', next.q)
    if (next.stage !== 'all') sp.set('stage', next.stage)
    if (next.cert) sp.set('cert', '1')
    const db = params.get('db')
    if (db) sp.set('db', db)
    setParams(sp, { replace: true })
  }
  const matches = new Set(milestones.filter((m) => matchMilestone(m, filters)).map((m) => m.num))
  const active = hasActiveFilters(filters)
  const searchId = useId()

  const dbId = params.get('db') ?? ''
  const pick = vectorDbPicks.find((d) => d.id === dbId)

  return (
    <section className={v.page} aria-labelledby="index-title">
      <h1 id="index-title" className={v.h1}>
        Index
      </h1>
      <p className={v.lede}>
        All fourteen entries in order. Search and filters mark what matches; nothing moves, so each entry keeps its
        place.
      </p>

      <div className={styles.controls} role="search">
        <label htmlFor={searchId} className={styles.searchLabel}>
          <Icon name="search" />
          <span className="visually-hidden">Search entries</span>
        </label>
        <input
          id={searchId}
          type="search"
          className={styles.search}
          placeholder="Search topics, tools, models, courses"
          value={filters.q}
          onChange={(e) => set({ q: e.target.value })}
        />
        <div className={v.seg} role="radiogroup" aria-label="Stage">
          {STAGES.map((s) => (
            <button
              key={s}
              type="button"
              role="radio"
              aria-checked={filters.stage === s}
              onClick={() => set({ stage: s })}
            >
              {s === 'all' ? 'All' : STAGE_LABEL[s].split(' ')[0]}
            </button>
          ))}
        </div>
        <label className={styles.check}>
          <input type="checkbox" checked={filters.cert} onChange={(e) => set({ cert: e.target.checked })} />
          Free certificate only
        </label>
      </div>

      <p className={styles.count} role="status" aria-live="polite">
        {matches.size === milestones.length
          ? `${milestones.length} entries · ${p.milestones.length} signed off`
          : matches.size === 0
            ? 'No entries match.'
            : `${matches.size} of ${milestones.length} entries match${matches.size <= 4 ? `: ${milestones.filter((m) => matches.has(m.num)).map((m) => m.code).join(", ")}` : ""}`}
        {active && (
          <Button variant="quiet" className={styles.clear} onClick={() => setParams(dbId ? { db: dbId } : {}, { replace: true })}>
            Clear filters
          </Button>
        )}
      </p>

      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Code</th>
            <th scope="col">Entry</th>
            <th scope="col">Stage</th>
            <th scope="col">Gate</th>
            <th scope="col">Signed off</th>
          </tr>
        </thead>
        <tbody>
          {milestones.map((m) => {
            const match = matches.has(m.num)
            const signed = p.milestones.includes(m.num)
            return (
              <tr key={m.code} data-match={match} data-hit={active && match}>
                <td className={styles.code}>{m.code}</td>
                <td>
                  <Link to={`/m/${m.code.slice(1)}`} className={styles.title}>
                    {m.title}
                  </Link>
                  <span className={styles.sub}>
                    {m.resources.length} free resources{m.hasCert ? ' · free certificate' : ''}
                    {active && !match ? ' · not matching' : ''}
                  </span>
                </td>
                <td className={styles.stage}>{STAGE_LABEL[m.stage].split(' ').slice(1).join(' ')}</td>
                <td className={styles.code}>{m.gate ?? 'Appendix'}</td>
                <td className={styles.signed}>
                  {signed ? (p.signoffs[milestoneKey(m.num)] ?? 'Yes') : <span className={styles.no}>Open</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>

      <section className={v.section} aria-labelledby="vdb-title">
        <div className={v.sectionHead}>
          <h2 id="vdb-title" className={v.h2}>
            Vector database picker <span className={styles.forCode}>for M09</span>
          </h2>
        </div>
        <div className={styles.vdb}>
          <label className={styles.vdbLabel}>
            What matters most for your stack?
            <select
              value={dbId}
              onChange={(e) => {
                const sp = new URLSearchParams(params)
                if (e.target.value) sp.set('db', e.target.value)
                else sp.delete('db')
                setParams(sp, { replace: true })
              }}
            >
              <option value="">Choose a constraint</option>
              {vectorDbPicks.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.constraint}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.vdbResult} aria-live="polite">
            {pick ? (
              <>
                <p className={styles.vdbName}>{pick.name}</p>
                <p>{pick.why}</p>
                <a href={pick.url} target="_blank" rel="noreferrer" className={styles.vdbLink}>
                  Open {pick.name} docs <Icon name="external" size={14} />
                </a>
              </>
            ) : (
              <p className={styles.no}>Pick a constraint to see which of the eight databases fits it.</p>
            )}
          </div>
        </div>
      </section>
    </section>
  )
}
