import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import IntroScreen from './components/IntroScreen.jsx'
import Backdrop from './components/Backdrop.jsx'
import Dashboard from './components/Dashboard.jsx'
import Mission01 from './pages/Mission01.jsx'
import Mission02 from './pages/Mission02.jsx'
import Mission03 from './pages/Mission03.jsx'
import Mission04 from './pages/Mission04.jsx'
import Mission05 from './pages/Mission05.jsx'
import { useMissionProgress } from './hooks/useMissionProgress.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { missions } from './data/portfolioData.js'

const pages = [Mission01, Mission02, Mission03, Mission04, Mission05]
const INTRO = 'lnn-intro-seen'
const seen = () => { try { return localStorage.getItem(INTRO) === '1' } catch { return false } }

export default function App() {
  const progress = useMissionProgress()
  const [page, go] = useHashRoute()
  const [entered, setEntered] = useState(seen)
  const locked = page > 0 && progress.status(page) === 'locked'

  useEffect(() => { if (locked) go(0) }, [locked])

  const enter = () => {
    try { localStorage.setItem(INTRO, '1') } catch { /* ignore */ }
    setEntered(true)
    go(0)
  }
  const reset = () => {
    try { localStorage.removeItem(INTRO) } catch { /* ignore */ }
    progress.reset()
    setEntered(false)
    go(0)
  }

  if (!entered) return <IntroScreen onEnter={enter} />

  const mission = !locked && missions[page - 1]
  const Page = mission && pages[page - 1]
  const reviewed = mission && progress.status(page) === 'completed'

  if (!mission) return <Dashboard progress={progress} go={go} onReset={reset} />

  return (
    <div key={page} className="min-h-dvh">
      <Backdrop />
      <header className="border-b border-gold/30 bg-charcoal/80 px-5 py-4 font-mono font-bold text-gold">THE LNN FILES</header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <h1 className=" text-3xl sm:text-4xl">Mission 0{page}: {mission.title}</h1>
        <p className="mb-8 mt-2 text-beige">{mission.subtitle}</p>
        <div className="paper !px-5 !py-8 sm:!p-12"><Page /></div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <button className="btn-line" onClick={() => go(0)}><ArrowLeft size={18} aria-hidden />Back to Dashboard</button>
          {!reviewed && <button className="btn-gold" onClick={() => progress.complete(page)}><Check size={18} aria-hidden />MARK AS REVIEWED</button>}
          {reviewed && <p role="status" className="font-mono text-gold">Mission completed</p>}
          {reviewed && page < 5 && <button className="btn-gold" onClick={() => go(page + 1)}>MISSION 0{page + 1}<ArrowRight size={18} aria-hidden /></button>}
        </div>
      </main>
    </div>
  )
}
