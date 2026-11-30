import { useEffect, useRef } from 'react'
import { NavLink, useLocation, useSearchParams } from 'react-router'
import { gates, layerByCode, milestones } from '../content'
import type { Gate, Milestone } from '../content/types'
import { milestoneKey } from '../progress/store'
import {
  GATE_STATUS_LABEL,
  gateStatus,
  hasActiveFilters,
  matchMilestone,
  parseIndexFilters,
  selectCurrentEntry,
} from '../progress/selectors'
import { useProgress } from '../progress/useProgress'
import styles from './IndexRail.module.css'

/** Which rows the current page marks: a selected architecture layer, or Index filter matches. */
/** `short` sits on the heading line (so rows never shift); `full` is the same thing as a sentence. */
type MarkNote = { short: string; full: string }

function useMarked(): { marked: Set<number>; note: MarkNote | null } {
  const { pathname } = useLocation()
  const [params] = useSearchParams()
  if (pathname === '/architecture') {
    const layer = layerByCode(params.get('layer') ?? '')
    if (layer)
      return {
        marked: new Set(layer.milestones),
        note: {
          short: `${layer.code} · ${layer.milestones.length} marked`,
          full: `Marked: the ${layer.milestones.length} entries in ${layer.code} ${layer.title}`,
        },
      }
  }
  if (pathname === '/index') {
    const f = parseIndexFilters(params)
    if (hasActiveFilters(f)) {
      const hits = milestones.filter((m) => matchMilestone(m, f)).map((m) => m.num)
      return {
        marked: new Set(hits),
        note: hits.length
          ? {
              short: `${hits.length} marked`,
              full: `Marked: ${hits.length} matching ${hits.length === 1 ? 'entry' : 'entries'}`,
            }
          : { short: 'No matches', full: 'No entries match the Index filters' },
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
  // view, and never scroll the page.
  useEffect(() => {
    const nav = navRef.current
    const scroller = nav?.parentElement
    const first = nav?.querySelector<HTMLElement>('[data-marked="true"]')
    if (!nav || !scroller || !first) return
    const rowTop = first.offsetTop - scroller.offsetTop
    const visible = rowTop >= scroller.scrollTop && rowTop + first.offsetHeight <= scroller.scrollTop + scroller.clientHeight
    if (visible) return
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    scroller.scrollTo?.({ top: Math.max(0, rowTop - scroller.clientHeight / 3), behavior: calm ? 'auto' : 'smooth' })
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
          {isMarked && <span className="visually-hidden">, marked</span>}
          {done ? (
            <span
              className={`${styles.signedStamp} ${p.lastSigned === key ? styles.fresh : ''}`}
              title={p.signoffs[key] ? `Signed off ${p.signoffs[key]}` : 'Signed off, date not recorded'}
            >
              <span className="visually-hidden">Signed off </span>
              {p.signoffs[key] ? p.signoffs[key].slice(5) : 'SIGNED'}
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
        <NavLink
          to={`/g/${g.code.slice(1)}`}
          onClick={onNavigate}
          title={g.title}
          className={({ isActive }) => `${styles.gate} ${isActive ? styles.active : ''}`}
        >
          <span className={styles.gateName}>
            <span className={styles.code}>{g.code}</span> {g.short}
          </span>
          <span className={`${styles.gateStatus} ${styles[status] ?? ''}`}>{GATE_STATUS_LABEL[status]}</span>
        </NavLink>
        <ol>{milestones.filter((m) => m.gate === g.code).map(row)}</ol>
      </li>
    )
  }

  const appendix = milestones.filter((m) => m.gate === null)

  return (
    <nav ref={navRef} aria-label="Notebook index" className={styles.rail}>
      <div className={styles.head}>
        <h2 className={styles.heading}>Index</h2>
        {note && (
          <p className={styles.markNote} title={note.full}>
            <span className="visually-hidden">{note.full}</span>
            <span aria-hidden="true">{note.short}</span>
          </p>
        )}
      </div>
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
