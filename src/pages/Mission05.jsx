import { contact, gmail } from '../data/portfolioData.js'

export default function Mission05() {
  const details = [
    ['Email', contact.email],
    ['Phone', contact.phone],
    ['Location', contact.location],
    ['LinkedIn', contact.linkedin.replace('https://www.', '')],
  ]
  return (
    <div className="grid gap-12 md:grid-cols-2">
      <div>
        <h2 className="font-mono text-3xl sm:text-4xl">CASE FILE COMPLETE.</h2>
        <p className="mt-5">Thank you for taking the time to review THE LNN FILES.</p>
        <p className="mt-3 font-semibold">Every Skill Leaves a Clue. Every Project Tells a Story.</p>
        <a className="btn mt-8 bg-forest text-cream" href={gmail} target="_blank" rel="noreferrer">Email Lorene</a>
      </div>
      <dl className="space-y-5">
        {details.map(([label, value]) => (
          <div key={label}><dt className="font-mono text-sm">{label}</dt><dd className="break-all">{value}</dd></div>
        ))}
      </dl>
    </div>
  )
}
