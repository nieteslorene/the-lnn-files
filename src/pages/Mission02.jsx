import { skills } from '../data/portfolioData.js'

const icons = import.meta.glob('../assets/icons/*.svg', { eager: true, query: '?url', import: 'default' })

export default function Mission02() {
  return (
    <div className="divide-y divide-gold/60">
      {skills.map((group) => (
        <section key={group.title} className="grid gap-5 py-8 first:pt-0 last:pb-0 md:grid-cols-[14rem_1fr]">
          <h2 className="text-xl">{group.title}</h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-6">
            {group.items.map(([name, icon]) => (
              <li key={name} className={icon ? 'flex w-24 flex-col items-center gap-3 text-center' : 'font-mono text-lg'}>
                {icon && <img src={icons[`../assets/icons/${icon}.svg`]} alt="" className="size-12" />}
                <span className={icon ? 'text-sm font-semibold' : ''}>{name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
