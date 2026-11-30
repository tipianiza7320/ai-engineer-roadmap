import { useEffect, useId, useRef } from 'react'
import { Link, useSearchParams } from 'react-router'
import { milestones, vectorDbPicks } from '../content'
import { milestoneKey } from '../progress/store'
import {
  GATE_FILTERS,
  hasActiveFilters,
  matchMilestone,
  matchReason,
  parseIndexFilters,
  type GateFilter,
  type IndexFilters,
} from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import { Button } from '../ui/Button'
import { Icon } from '../ui/Icon'
import { Segmented } from '../ui/Segmented'
import styles from './IndexView.module.css'
import v from './Views.module.css'
import { useTitle } from './useTitle'

const GATE_LABEL: Record<GateFilter, string> = {
  all: 'All',
  G1: 'G1',
  G2: 'G2',
  G3: 'G3',
  G4: 'G4',
  appendix: 'Appendix',
}

export function IndexView() {
  useTitle('Index')
  const p = useProgress()
  const [params, setParams] = useSearchParams()
  const filters = parseIndexFilters(params)
  const dbId = params.get('db') ?? ''
  const focus = params.get('focus')
  const set = (patch: Partial<IndexFilters>) => {
    const next = { ...filters, ...patch }
    const sp = new URLSearchParams()
    if (next.q) sp.set('q', next.q)
    if (next.gate !== 'all') sp.set('gate', next.gate)
    if (next.cert) sp.set('cert', '1')
    if (dbId) sp.set('db', dbId)
    setParams(sp, { replace: true })
  }
  const matches = new Set(milestones.filter((m) => matchMilestone(m, filters)).map((m) => m.num))
  const active = hasActiveFilters(filters)
  const searchId = useId()
  const searchRef = useRef<HTMLInputElement>(null)
  const vdbRef = useRef<HTMLSelectElement>(null)

  // ?focus=search (the "/" key) and ?focus=vdb (the link from M09) land on their control, once.
  useEffect(() => {
    if (focus !== 'search' && focus !== 'vdb') return
    const el = focus === 'search' ? searchRef.current : vdbRef.current
    el?.focus({ preventScroll: focus === 'search' })
    if (focus === 'vdb') el?.scrollIntoView({ block: 'center' })
    const sp = new URLSearchParams(params)
    sp.delete('focus')
    setParams(sp, { replace: true })
  }, [focus, params, setParams])

  const pick = vectorDbPicks.find((d) => d.id === dbId)

  // A match can sit below the fold: bring its row to the middle of the screen and focus its link.
  const jumpTo = (code: string) => {
    const row = document.getElementById(`row-${code}`)
    row?.scrollIntoView({ block: 'center' })
    row?.querySelector('a')?.focus({ preventScroll: true })
  }

  return (
    <section className={`${v.page} ${v.split}`} aria-labelledby="index-title">
      <div className={v.main}>
      <h1 id="index-title" className={v.h1}>
        Index
      </h1>
      <p className={v.lede}>
        All fourteen entries in order, grouped by the gate each one counts toward. Search and filters mark what
        matches; nothing moves, so each entry keeps its place.
      </p>

      <div className={styles.controls} role="search">
        <label htmlFor={searchId} className={styles.searchLabel}>
          <Icon name="search" />
          <span className="visually-hidden">Search entries</span>
        </label>
        <input
          id={searchId}
          ref={searchRef}
          type="search"
          className={styles.search}
          placeholder="Search topics, tools, courses"
          value={filters.q}
          onChange={(e) => set({ q: e.target.value })}
        />
        <Segmented
          label="Gate"
          options={GATE_FILTERS.map((g) => ({ value: g, label: GATE_LABEL[g] }))}
          value={filters.gate}
          onChange={(gate) => set({ gate })}
        />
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
            : `${matches.size} of ${milestones.length} entries match:`}
        {matches.size > 0 && matches.size < milestones.length && (
          <span className={styles.jumps}>
            {milestones
              .filter((m) => matches.has(m.num))
              .map((m) => (
                <button key={m.code} type="button" className={styles.jump} onClick={() => jumpTo(m.code)}>
                  {m.code}
                  <span className="visually-hidden">: go to its row</span>
                </button>
              ))}
          </span>
        )}
        {active && (
          <Button
            variant="quiet"
            className={styles.clear}
            onClick={() => setParams(dbId ? { db: dbId } : {}, { replace: true })}
          >
            Clear filters
          </Button>
        )}
      </p>

      <table className={styles.table} role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th scope="col" role="columnheader">Code</th>
            <th scope="col" role="columnheader">Entry</th>
            <th scope="col" role="columnheader">Gate</th>
            <th scope="col" role="columnheader">Signed off</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {milestones.map((m) => {
            const match = matches.has(m.num)
            const signed = p.milestones.includes(m.num)
            const reason = active && match ? matchReason(m, filters.q) : null
            return (
              <tr role="row" key={m.code} id={`row-${m.code}`} data-match={match} data-hit={active && match}>
                <td role="cell" className={styles.code}>{m.code}</td>
                <td role="cell">
                  <Link to={`/m/${m.code.slice(1)}`} className={styles.title}>
                    {m.title}
                  </Link>
                  <span className={styles.sub}>
                    {m.resources.length} free resources{m.hasCert ? ' · free certificate' : ''}
                    {reason ? ` · matches ${reason}` : ''}
                  </span>
                </td>
                <td role="cell" className={styles.code}>{m.gate ?? 'Appendix'}</td>
                <td role="cell" className={styles.signed}>
                  {signed ? (p.signoffs[milestoneKey(m.num)] ?? 'Yes') : <span className={styles.no}>Open</span>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      </div>

      <section className={v.side} aria-labelledby="vdb-title">
        <h2 id="vdb-title" className={v.sideTitle}>
          Vector database picker <Link to="/m/09">for M09</Link>
        </h2>
        <div className={styles.vdb}>
          <label className={styles.vdbLabel}>
            What matters most for your stack?
            <select
              ref={vdbRef}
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
