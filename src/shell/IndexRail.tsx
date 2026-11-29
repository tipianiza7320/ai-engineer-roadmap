import { useEffect, useRef } from 'react'
import { NavLink, useLocation, useSearchParams } from 'react-router'
import { gates, layerByCode, milestones } from '../content'
import type { Gate, Milestone, Stage } from '../content/types'
import { milestoneKey } from '../progress/store'
import {
  GATE_STATUS_LABEL,
  gateStatus,
  hasActiveFilters,
  matchMilestone,
  selectCurrentEntry,
  type IndexFilters,
} from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import styles from './IndexRail.module.css'

const STAGES = ['foundations', 'prompt-safety', 'rag-oss', 'agents-multi']

/** Which rows the current page marks: a selected architecture layer, or Index filter matches. */
function useMarked(): { marked: Set<number>; note: string | null } {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  if (pathname === '/architecture') {
    const layer = layerByCode(params.get('layer') ?? '')
    if (layer) return { marked: new Set(layer.milestones), note: `Marked: milestones in ${layer.code} ${layer.title}` }
  }
  if (pathname === '/index') {
    const stage = params.get('stage') ?? ''
    const f: IndexFilters = {
      q: params.get('q') ?? '',
      stage: STAGES.includes(stage) ? (stage as Stage) : 'all',
      cert: params.get('cert') === '1',
    }
    if (hasActiveFilters(f)) {
      const hits = milestones.filter((m) => matchMilestone(m, f)).map((m) => m.num)
      return {
        marked: new Set(hits),
        note: hits.length ? `Marked: ${hits.length} matching ${hits.length === 1 ? 'entry' : 'entries'}` : 'No entries match',
      }
    }
  }
  return { marked: new Set(), note: null }
}

/** The notebook index: M01–M14 under G1–G4, fixed order, restyles in place. */
export function IndexRail({ onNavigate }: { onNavigate?: () => void }) {
  const p = useProgress()
  const navRef = useRef<HTMLElement>(null)
  const current = selectCurrentEntry(milestones, gates, p)
  const currentNum = current.kind === 'milestone' ? current.milestone.num : null
  const { marked, note } = useMarked()
  const markedKey = [...marked].join(',')

  // Bring the first marked row into view inside the rail, only when it is out of
  // view (so the "Marked:" note stays visible), and never scroll the page.
  useEffect(() => {
    const nav = navRef.current
    const scroller = nav?.parentElement
    const first = nav?.querySelector<HTMLElement>('[data-marked="true"]')
    if (!nav || !scroller || !first) return
    const rowTop = first.offsetTop - scroller.offsetTop
    const visible = rowTop >= scroller.scrollTop && rowTop + first.offsetHeight <= scroller.scrollTop + scroller.clientHeight
    if (visible) return
    scroller.scrollTo?.({ top: Math.max(0, rowTop - scroller.clientHeight / 3), behavior: 'smooth' })
  }, [markedKey])

  const row = (m: Milestone) => {
    const done = p.milestones.includes(m.num)
    const key = milestoneKey(m.num)
    const isMarked = marked.has(m.num)
    return (
      <li key={m.code}>
        <NavLink
          to={`/m/${m.code.slice(1)}`}
          onClick={onNavigate}
          title={m.title}
          data-marked={isMarked}
          className={({ isActive }) =>
            [
              styles.row,
              done ? styles.done : '',
              m.num === currentNum ? styles.now : '',
              isMarked ? styles.marked : '',
              isActive ? styles.active : '',
            ].join(' ')
          }
        >
          <span className={styles.code}>{m.code}</span>
          <span className={styles.title}>{m.short}</span>
          {done ? (
            <span
              className={`${styles.signedStamp} ${p.lastSigned === key ? styles.fresh : ''}`}
              title={p.signoffs[key] ? `Signed off ${p.signoffs[key]}` : 'Signed off, date not recorded'}
            >
              <span className="visually-hidden">Signed off </span>
              {p.signoffs[key] ? p.signoffs[key].slice(5) : 'done'}
            </span>
          ) : m.num === currentNum ? (
            <span className={styles.nowLabel}>Now</span>
          ) : null}
        </NavLink>
      </li>
    )
  }

  const group = (g: Gate) => {
    const status = gateStatus(g, p)
    return (
      <li key={g.code} className={styles.group}>
        <NavLink to={`/g/${g.code.slice(1)}`} onClick={onNavigate} className={styles.gate} title={g.title}>
          <span className={styles.gateName}>
            <span className={styles.code}>{g.code}</span> {g.short}
          </span>
          <span className={`${styles.gateStatus} ${styles[status]}`}>{GATE_STATUS_LABEL[status]}</span>
        </NavLink>
        <ol>{milestones.filter((m) => m.gate === g.code).map(row)}</ol>
      </li>
    )
  }

  const appendix = milestones.filter((m) => m.gate === null)

  return (
    <nav ref={navRef} aria-label="Notebook index" className={styles.rail}>
      <h2 className={styles.heading}>Index</h2>
      {note && <p className={styles.layerNote}>{note}</p>}
      <ol>
        {gates.map(group)}
        {appendix.length > 0 && (
          <li className={styles.group}>
            <span className={styles.gate}>
              <span className={styles.gateName}>Appendix</span>
            </span>
            <ol>{appendix.map(row)}</ol>
          </li>
        )}
      </ol>
    </nav>
  )
}
