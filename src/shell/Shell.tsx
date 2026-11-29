import { useEffect, useRef } from 'react'
import { NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router'
import { Icon } from '../ui/Icon'
import { IndexRail } from './IndexRail'
import { Tally } from './Tally'
import styles from './Shell.module.css'

const VIEWS = [
  { to: '/', label: 'Today', end: true },
  { to: '/index', label: 'Index' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/facts', label: 'Dated facts' },
  { to: '/benchmarks', label: 'Benchmarks' },
  { to: '/gates', label: 'Gates' },
]

export function Shell() {
  const drawer = useRef<HTMLDialogElement>(null)
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)

  // Close the phone drawer on navigation, and move focus to the page.
  useEffect(() => {
    drawer.current?.close()
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className={styles.app}>
      <a className={styles.skip} href="#main" onClick={(e) => (e.preventDefault(), mainRef.current?.focus())}>
        Skip to content
      </a>
      <header className={styles.topbar}>
        <button
          type="button"
          className={styles.drawerBtn}
          onClick={() => drawer.current?.showModal()}
          aria-label="Open the notebook index"
        >
          <Icon name="menu" size={20} />
        </button>
        <NavLink to="/" className={styles.brand}>
          AI Engineer Roadmap <span>2026</span>
        </NavLink>
        <nav aria-label="Views" className={styles.views}>
          {VIEWS.map((v) => (
            <NavLink key={v.to} to={v.to} end={v.end} className={styles.view}>
              {v.label}
            </NavLink>
          ))}
        </nav>
        <Tally />
      </header>

      <div className={styles.body}>
        <aside className={styles.rail}>
          <IndexRail />
        </aside>
        <main id="main" ref={mainRef} tabIndex={-1} className={styles.main}>
          <Outlet />
        </main>
      </div>

      <dialog ref={drawer} className={styles.drawer} aria-label="Notebook index">
        <div className={styles.drawerHead}>
          <button
            type="button"
            className={styles.drawerBtn}
            onClick={() => drawer.current?.close()}
            aria-label="Close the notebook index"
          >
            <Icon name="close" size={20} />
          </button>
        </div>
        <IndexRail onNavigate={() => drawer.current?.close()} />
      </dialog>
      <ScrollRestoration />
    </div>
  )
}
