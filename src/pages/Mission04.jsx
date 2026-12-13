import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import SafeImage from '../components/SafeImage.jsx'
import { award } from '../data/portfolioData.js'
import { projects } from '../data/projectsData.js'

export default function Mission04() {
  const [zoom, setZoom] = useState(false)
  return (
    <>
      <h2 className="text-3xl">Best Quality Assurance Award</h2>
      <p className="mt-2">BSCS, 2026 ICT-CpE Project Symposium and Exhibit<br />STI College Novaliches, December 2, 2026</p>
      <button className="mx-auto mt-8 block w-full max-w-3xl cursor-zoom-in bg-white p-3 shadow-xl" onClick={() => setZoom(true)} aria-label="Enlarge certificate">
        <SafeImage {...award} className="w-full" />
      </button>
      <h2 className="mt-14 text-2xl">Academic project experience</h2>
      <dl className="mt-4 divide-y divide-gold/60">
        {projects.map((p) => (
          <div key={p.name} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr]">
            <dt className="font-extrabold">{p.name}<span className="block font-mono text-sm font-normal">{p.role}</span></dt>
            <dd>{p.title}{p.extra && <span className="mt-1 block">Also: {p.extra.join(', ')}</span>}</dd>
          </div>
        ))}
      </dl>
      {zoom && <Lightbox image={award} onClose={() => setZoom(false)} />}
    </>
  )
}
