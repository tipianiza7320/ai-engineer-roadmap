import { useEffect, useRef, useState } from 'react'

/**
 * True while the referenced element is outside the viewport. The sheets use it to pin
 * the sticky action bar only when the Result section's own button cannot be seen.
 */
export function useOutOfView<T extends Element>() {
  const ref = useRef<T>(null)
  const [out, setOut] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([entry]) => setOut(!entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, out] as const
}
