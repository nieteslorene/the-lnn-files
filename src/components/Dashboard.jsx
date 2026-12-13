import { useState } from 'react'
import Backdrop from './Backdrop.jsx'
import MissionFolder from './MissionFolder.jsx'
import ResetDialog from './ResetDialog.jsx'
import { missions } from '../data/portfolioData.js'

export default function Dashboard({ progress, go, onReset }) {
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="relative min-h-dvh">
      <Backdrop />
      <div className="mx-auto max-w-5xl px-5 py-10 sm:py-14">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="font-mono text-4xl sm:text-6xl">THE LNN FILES</h1>
            <p className="mt-3 text-beige">Every Skill Leaves a Clue. Every Project Tells a Story.</p>
          </div>
          <p className="font-mono text-sm leading-7">Case #LN-001, Lorene Nietes<br />{progress.done === 5 ? 'Case file complete' : 'Active investigation'}<br />{progress.done} of 5 missions completed</p>
        </header>
        <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-10">
          {missions.map((m) => (
            <li key={m.id} className="flex w-full justify-center sm:w-72"><MissionFolder mission={m} status={progress.status(m.id)} onOpen={() => go(m.id)} /></li>
          ))}
        </ul>
        <div className="mt-14 text-center">
          <button className="btn text-beige underline underline-offset-4" onClick={() => setConfirm(true)}>Reset investigation</button>
        </div>
      </div>
      {confirm && <ResetDialog onClose={() => setConfirm(false)} onConfirm={onReset} />}
    </div>
  )
}
