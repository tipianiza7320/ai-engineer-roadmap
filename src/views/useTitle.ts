import { useEffect } from 'react'

export function useTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · AI Engineer Roadmap 2026`
  }, [title])
}
