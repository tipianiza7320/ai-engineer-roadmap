import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import v from '../views/Views.module.css'

type Option<T extends string> = { value: T; label: ReactNode; id?: string }

/**
 * Square ink segmented control with roving focus: one tab stop, arrow keys,
 * Home and End move the selection (selection follows focus), as in the ARIA
 * radio group and tabs patterns.
 */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  kind = 'radio',
  controls,
}: {
  label: string
  options: readonly Option<T>[]
  value: T
  onChange: (value: T) => void
  kind?: 'radio' | 'tab'
  /** id of the tab panel, when kind is "tab". */
  controls?: string
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const index = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  )

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = options.length - 1
    const step: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
    let next: number
    if (e.key in step) next = (index + step[e.key] + options.length) % options.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    else return
    e.preventDefault()
    onChange(options[next].value)
    refs.current[next]?.focus()
  }

  return (
    <div
      className={v.seg}
      role={kind === 'radio' ? 'radiogroup' : 'tablist'}
      aria-label={label}
      onKeyDown={onKeyDown}
    >
      {options.map((o, i) => {
        const on = i === index
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            id={o.id}
            role={kind}
            tabIndex={on ? 0 : -1}
            {...(kind === 'radio' ? { 'aria-checked': on } : { 'aria-selected': on, 'aria-controls': controls })}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
