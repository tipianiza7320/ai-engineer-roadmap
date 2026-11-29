import { facts } from '../content'
import { Link } from 'react-router'
import type { Fact } from '../content/types'
import { Icon } from '../ui/Icon'
import { Stamp } from '../ui/Stamp'
import styles from './FactsAside.module.css'

const STATUS_WORD: Record<Fact['status'], string> = {
  retired: 'Retired',
  upcoming: 'Retiring',
  free: 'Free',
  freemium: 'Free tier',
  paywalled: 'Paywalled',
}

function factStampVariant(f: Fact) {
  return f.status === 'retired' ? 'retired' : f.status === 'upcoming' || f.status === 'paywalled' ? 'upcoming' : 'plain'
}

/** One dated fact: code beside its name, the successor, then status date, verification stamp and source. */
export function FactItem({ fact, headingLevel = 3 }: { fact: Fact; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <article className={styles.fact}>
      <H className={styles.name}>
        <span className={styles.code}>{fact.code}</span> {fact.name}
      </H>
      {fact.successor ? (
        <p className={styles.body}>
          <span className={styles.lead}>Use instead:</span> {fact.successor}
        </p>
      ) : (
        <p className={styles.body}>{fact.detail}</p>
      )}
      <p className={styles.check}>
        <Stamp variant={factStampVariant(fact)}>
          {STATUS_WORD[fact.status]}
          {fact.date ? ` ${fact.date}` : ''}
        </Stamp>
        {fact.checkedOn ? (
          <Stamp variant="checked">Checked {fact.checkedOn}</Stamp>
        ) : (
          <Stamp variant="unverified" title="Not yet re-checked against a source in 2026">
            Unverified
          </Stamp>
        )}
        {fact.source && (
          <a href={fact.source} target="_blank" rel="noreferrer" className={styles.source}>
            Source <Icon name="external" size={14} />
          </a>
        )}
      </p>
    </article>
  )
}

/** Free-compute facts: they apply to every entry, so every entry shows them. */
const everyEntry = facts.filter((f) => f.kind === 'lab')

/**
 * The dated-facts column: this entry's own facts first, then the free-compute
 * facts that apply to every entry. `placement` renders it as the desktop side
 * column or inline in the sheet (narrow screens, below Procedure).
 */
export function FactsAside({
  facts: own,
  title,
  placement = 'side',
}: {
  facts: Fact[]
  title: string
  placement?: 'side' | 'inline'
}) {
  const id = `facts-${placement}`
  return (
    <aside className={`${styles.aside} ${styles[placement]}`} aria-labelledby={id}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {own.length === 0 ? (
        <p className={styles.empty}>No retirements or paywall changes affect this one.</p>
      ) : (
        <ul>
          {own.map((f) => (
            <li key={f.code}>
              <FactItem fact={f} />
            </li>
          ))}
        </ul>
      )}
      {placement === 'side' ? (
        <>
          <h3 className={styles.subTitle}>Free compute, for every entry</h3>
          <ul>
            {everyEntry.map((f) => (
              <li key={f.code}>
                <FactItem fact={f} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        // Narrow screens: one line, so the entry keeps its Objective → Result flow.
        <p className={styles.computeLine}>
          Free compute for every entry: {everyEntry.map((f) => f.name.split(' (')[0]).join(', ')}.{' '}
          <Link to="/facts?kind=lab">See limits</Link>
        </p>
      )}
      <Link to="/facts" className={styles.all}>
        All dated facts <Icon name="arrowRight" size={14} />
      </Link>
    </aside>
  )
}
