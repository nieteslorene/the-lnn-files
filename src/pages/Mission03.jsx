import { useState } from 'react'
import Lightbox from '../components/Lightbox.jsx'
import SafeImage from '../components/SafeImage.jsx'
import { projects } from '../data/projectsData.js'

function Gallery({ images, onZoom, className, frame }) {
  return (
    <ul className={`mx-auto grid max-w-xl grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 sm:gap-x-10 ${className}`}>
      {images.map((img) => (
        <li key={img.src}>
          <button className="w-full cursor-zoom-in" onClick={() => onZoom(img)}>
            <SafeImage {...img} className={`w-full object-contain ${frame}`} />
            <span className="mt-2 block font-mono text-sm">{img.caption.replace(/^(HAIN|Prototype:) /, '')}</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

function Intro({ p }) {
  return (
    <div>
      <h2 className="text-4xl">{p.name}</h2>
      <p className="mt-1 font-mono">{p.category}</p>
      {!p.logo && <p className="mt-4 text-lg font-semibold leading-snug">{p.title}</p>}
      <p className="mt-4 max-w-prose leading-relaxed">{p.description}</p>
      {p.more && <p className="mt-3 max-w-prose leading-relaxed">{p.more}</p>}
      <p className="mt-4"><strong>My role:</strong> {p.role}</p>
      {p.note && <p className="mt-2 italic">{p.note}</p>}
    </div>
  )
}

export default function Mission03() {
  const [zoom, setZoom] = useState(null)
  const [hain, affotako, binhi] = projects
  return (
    <div className="divide-y divide-gold/60">
      <article className="pb-14">
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr]">
          <Intro p={hain} />
          <div className="space-y-5">
            {[['Additional contributions', hain.extra], ['Achievements', hain.awards]].map(([title, list]) => (
              <div key={title}><h3>{title}</h3><ul className="mt-1">{list.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </div>
        <Gallery images={hain.images} onZoom={setZoom} className="mt-10" frame="aspect-[720/1540] drop-shadow-lg" />
      </article>
      <article className="grid items-center gap-10 py-14 md:grid-cols-[5fr_7fr]">
        <SafeImage {...affotako.images[0]} className="mx-auto w-full max-w-80" />
        <Intro p={affotako} />
      </article>
      <article className="pt-14">
        <Intro p={binhi} />
        <Gallery images={binhi.images} onZoom={setZoom} className="mt-10" frame="aspect-[420/860]" />
      </article>
      {zoom && <Lightbox image={zoom} onClose={() => setZoom(null)} />}
    </div>
  )
}