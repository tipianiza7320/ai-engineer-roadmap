import type { ReactNode } from 'react'
import styles from './Stamp.module.css'

type Variant = 'code' | 'signoff' | 'retired' | 'upcoming' | 'unverified' | 'checked' | 'plain'

/**
 * Boxed mono stamp. `signoff` is the signature move: blue ink, dated, and it
 * presses in when it first appears after an action (`fresh`).
 */
export function Stamp({
  variant = 'code',
  children,
  fresh = false,
  title,
}: {
  variant?: Variant
  children: ReactNode
  fresh?: boolean
  title?: string
}) {
  return (
    <span className={`${styles.stamp} ${styles[variant]} ${fresh ? styles.fresh : ''}`} title={title}>
      {children}
    </span>
  )
}
