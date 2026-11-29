import { Link, useParams, useRouteError } from 'react-router'
import { gateByCode, milestoneByCode } from '../content'
import { EntrySheet } from '../entry/EntrySheet'
import { GateSheet } from '../entry/GateSheet'
import { useTitle } from './useTitle'
import styles from './Views.module.css'

export function EntryView() {
  const { code = '' } = useParams()
  const m = milestoneByCode(`M${code.padStart(2, '0')}`)
  useTitle(m ? `${m.code} ${m.title}` : 'No such entry')
  if (!m) return <Missing what={`entry M${code}`} />
  return <EntrySheet key={m.code} milestone={m} />
}

export function GateView() {
  const { n = '' } = useParams()
  const g = gateByCode(`G${n}`)
  useTitle(g ? `${g.code} ${g.title}` : 'No such gate')
  if (!g) return <Missing what={`gate G${n}`} />
  return <GateSheet key={g.code} gate={g} />
}

export function Missing({ what }: { what: string }) {
  return (
    <section className={styles.page}>
      <h1 className={styles.h1}>There is no {what} in this notebook.</h1>
      <p className={styles.lede}>
        Entries run from M01 to M14 and gates from G1 to G4. <Link to="/index">Open the index</Link> or go back to{' '}
        <Link to="/">today's entry</Link>.
      </p>
    </section>
  )
}

/** Route error boundary: a real failure, not a missing page. Progress is untouched. */
export function RouteError() {
  const error = useRouteError()
  useTitle('Something went wrong')
  return (
    <section className={styles.page}>
      <h1 className={styles.h1}>This page failed to load.</h1>
      <p className={styles.lede}>
        Your progress is saved and was not changed. <Link to="/">Go back to today's entry</Link>, or reload the page.
      </p>
      <details className={styles.details}>
        <summary>Technical details</summary>
        <code>{error instanceof Error ? error.message : String(error)}</code>
      </details>
    </section>
  )
}

export function NotFound() {
  useTitle('Page not found')
  return <Missing what="page at this address" />
}
