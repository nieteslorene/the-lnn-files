import { useEffect, useState } from 'react'

const read = () => Number(window.location.hash.match(/^#mission-([1-5])$/)?.[1] ?? 0)

// 0 is the dashboard, 1 to 5 are missions. The browser Back button works.
export function useHashRoute() {
  const [page, setPage] = useState(read)
  useEffect(() => {
    const onChange = () => { setPage(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const go = (id) => { window.location.hash = id ? `mission-${id}` : 'dashboard' }
  return [page, go]
}
