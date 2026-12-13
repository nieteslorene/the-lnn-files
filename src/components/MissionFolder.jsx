const tone = {
  available: { back: 'bg-[#a98a52]', front: 'bg-[#d9bf87] text-charcoal' },
  completed: { back: 'bg-[#bfb193]', front: 'bg-cream text-charcoal' },
  locked: { back: 'bg-[#35433a]', front: 'bg-[#46554a] text-beige' },
}

export default function MissionFolder({ mission, status, onOpen }) {
  const t = tone[status]
  return (
    <button onClick={onOpen} disabled={status === 'locked'}
      className="group relative block h-56 w-full max-w-80 text-left drop-shadow-[0_14px_14px_rgba(0,0,0,0.5)] enabled:cursor-pointer disabled:cursor-not-allowed">
      <span className={`absolute left-0 top-0 h-8 w-32 rounded-t-lg pl-4 pt-1.5 font-mono text-sm font-bold ${t.back} ${status === 'locked' ? 'text-beige' : 'text-charcoal'}`}>Mission 0{mission.id}</span>
      <span className={`absolute inset-x-0 bottom-0 top-7 rounded-md rounded-tl-none ${t.back}`} />
      <span className="absolute inset-x-3 top-9 h-12 -rotate-1 bg-[#f8f4e8] transition-transform group-enabled:group-hover:-translate-y-2" />
      <span className={`folder-front absolute inset-x-0 bottom-0 top-12 flex flex-col rounded-md p-5 ${t.front}`}>
        <span className="text-xl font-extrabold leading-tight">{mission.title}</span>
        <span className="mt-2 text-sm">{mission.card}</span>
        <span className="mt-auto self-end font-mono text-sm font-bold">{status.toUpperCase()}</span>
      </span>
    </button>
  )
}
