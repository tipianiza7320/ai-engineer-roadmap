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
          <Stamp
            variant="unverified"
            title={
              fact.source
                ? 'Not yet re-checked against its source in 2026'
                : 'Not yet re-checked in 2026, and no source link is recorded for it'
            }
          >
            Unverified{fact.source ? '' : ' · no source'}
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

/** Free-compute facts apply to every entry, so entries carry one linked line instead of repeating them. */
const everyEntry = facts.filter((f) => f.kind === 'lab')

/**
 * The dated-facts column: only the facts that apply to this entry (or gate), then one
 * line pointing at the free-compute limits. `placement` renders it as the desktop side
 * column or inline in the sheet (narrow screens, below Result).
 */
export function FactsAside({
  facts: own,
  title,
  subject = 'this entry',
  placement = 'side',
}: {
  facts: Fact[]
  title: string
  /** What the facts would have to name, for the empty line: "this entry" or "M06–M08". */
  subject?: string
  placement?: 'side' | 'inline'
}) {
  const id = `facts-${placement}`
  return (
    <aside className={`${styles.aside} ${styles[placement]}`} aria-labelledby={id}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {own.length === 0 ? (
        <p className={styles.empty}>
          None of the {facts.length} tracked dated facts names {subject}.
        </p>
      ) : (
        <ul>
          {own.map((f) => (
            <li key={f.code}>
              <FactItem fact={f} />
            </li>
          ))}
        </ul>
      )}
      <p className={styles.computeLine}>
        Free compute for every entry: {everyEntry.map((f) => f.name.split(' (')[0]).join(', ')}.{' '}
        <Link to="/facts?kind=lab">See limits</Link>
      </p>
      <Link to="/facts" className={styles.all}>
        All dated facts <Icon name="arrowRight" size={14} />
      </Link>
    </aside>
  )
}
