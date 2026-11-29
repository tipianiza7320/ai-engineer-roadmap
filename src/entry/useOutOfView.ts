import { useEffect, useRef, useState } from 'react'

/**
 * True while the referenced element is mounted and outside the viewport. The sheets put
 * the ref beside the unsigned sign-off button, so the sticky action bar pins only while
 * that button cannot be seen, and never once the entry is signed (the ref is then unmounted).
 * `dep` re-attaches the observer when the element is swapped.
 */
export function useOutOfView<T extends Element>(dep: unknown) {
  const ref = useRef<T>(null)
  const [out, setOut] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setOut(false)
      return
    }
    // The sentinel sits on the button row's midline: the negative bottom margin means
    // "in view" only once the whole 40px button clears the window's bottom edge.
    const io = new IntersectionObserver(([entry]) => setOut(!entry.isIntersecting), {
      rootMargin: '0px 0px -28px 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [dep])
  return [ref, out] as const
}
