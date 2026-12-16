import { Trophy } from 'lucide-react'
import { achievements } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

export function Achievements() {
  if (!achievements.length) return null
  return (
    <Section id="achievements" title="Achievements & Activities">
      <ul className="grid gap-4 sm:grid-cols-2">
        {achievements.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={index * 50} className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
