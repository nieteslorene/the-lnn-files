import { useState } from 'react'

const KEY = 'lnn-progress'

// Progress is the number of missions completed in order (0 to 5).
function load() {
  try {
    const n = Number(localStorage.getItem(KEY))
    return Number.isInteger(n) && n >= 0 && n <= 5 ? n : 0
  } catch {
    return 0
  }
}

function save(n) {
  try { localStorage.setItem(KEY, String(n)) } catch { /* storage blocked: keep in memory */ }
}

export function useMissionProgress() {
  const [done, setDone] = useState(load)
  const update = (n) => { setDone(n); save(n) }
  return {
    done,
    status: (id) => (id <= done ? 'completed' : id === done + 1 ? 'available' : 'locked'),
    complete: (id) => { if (id === done + 1) update(id) },
    reset: () => update(0),
  }
}
