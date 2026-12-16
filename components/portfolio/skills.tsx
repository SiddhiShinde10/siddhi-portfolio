import { featuredSkills, skillGroups } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

const palettes = [
  ['#facc15', '#60a5fa'],
  ['#fb923c', '#ef4444'],
  ['#818cf8', '#38bdf8'],
  ['#2dd4bf', '#0ea5e9'],
  ['#38bdf8', '#6366f1'],
  ['#fb7185', '#f97316'],
  ['#fbbf24', '#f97316'],
  ['#34d399', '#0d9488'],
]

export function Skills() {
  return (
    <Section id="skills" title="Skills & Technologies">
      <Reveal className="mb-12 flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5">
        {featuredSkills.map((name, index) => {
          const [from, to] = palettes[index % palettes.length]
          return (
            <div key={name}
              style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})` }}
              className="group rounded-2xl p-[2px] transition-all duration-300 hover:-translate-y-1 hover:brightness-125">
              <div className="flex aspect-square w-[84px] items-center justify-center rounded-[14px] bg-card px-2.5 text-center text-sm font-semibold text-foreground sm:w-[96px]">
                {name}
              </div>
            </div>
          )
        })}
      </Reveal>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <li key={group.title} className={group.title === 'Core CS' ? 'sm:col-span-2 lg:col-span-3' : ''}>
            <Reveal delay={(index % 3) * 60}
              className="h-full rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <span className="size-2 rounded-full" style={{ backgroundColor: palettes[index % palettes.length][0] }} aria-hidden="true" />
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const name = typeof skill === 'string' ? skill : skill.name
                  const note = typeof skill === 'string' ? null : skill.note
                  return (
                    <li key={name} className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-foreground">
                      {name}{note && <span className="text-xs text-primary">{note}</span>}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
