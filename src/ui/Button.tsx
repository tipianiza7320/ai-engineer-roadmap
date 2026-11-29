import type { ComponentProps } from 'react'
import styles from './Button.module.css'

type Props = ComponentProps<'button'> & { variant?: 'primary' | 'ghost' | 'quiet' }

export function Button({ variant = 'primary', className = '', type = 'button', ...rest }: Props) {
  return <button type={type} className={`${styles.btn} ${styles[variant]} ${className}`} {...rest} />
}
