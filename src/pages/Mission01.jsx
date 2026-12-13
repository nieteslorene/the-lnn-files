import SafeImage from '../components/SafeImage.jsx'
import { about, interests } from '../data/portfolioData.js'

export default function Mission01() {
  return (
    <div className="grid items-start gap-10 md:grid-cols-[5fr_7fr]">
      <figure className="mx-auto w-full max-w-sm -rotate-1 bg-white p-3 pb-4 shadow-lg">
        <SafeImage src="/images/profile/lorene.jpg" alt="Portrait of Lorene Nietes" className="w-full" />
        <figcaption className="mt-2 font-mono text-sm">Lorene Nietes</figcaption>
      </figure>
      <div>
        <h2 className="text-3xl">About Me</h2>
        <div className="mt-4 max-w-prose space-y-4 leading-relaxed">{about.map((p) => <p key={p}>{p}</p>)}</div>
        <h2 className="mt-10 text-xl">Education</h2>
        <p className="mt-2">Bachelor of Science in Computer Science<br />STI College Novaliches</p>
        <h2 className="mt-8 text-xl">Career Interests</h2>
        <ul className="mt-2 grid gap-x-8 gap-y-1 sm:grid-cols-2">{interests.map((i) => <li key={i}>{i}</li>)}</ul>
      </div>
    </div>
  )
}
