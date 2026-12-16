import Image from 'next/image'
import { BookOpenCheck, FlaskConical, Puzzle, Users } from 'lucide-react'
import { profile } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

const strengths = [
  {
    title: 'Problem Solving',
    description: 'Strong interest in algorithms, logical thinking and efficient solutions.',
    Icon: Puzzle,
  },
  {
    title: 'Research & Innovation',
    description: 'Developing intelligent solutions for real-world challenges.',
    Icon: FlaskConical,
  },
  {
    title: 'Continuous Learning',
    description: 'Exploring emerging technologies and modern development practices.',
    Icon: BookOpenCheck,
  },
  {
    title: 'Team Collaboration',
    description: 'Working effectively in multidisciplinary engineering projects.',
    Icon: Users,
  },
]

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,340px)_1fr] md:gap-14">
        <Reveal className="mx-auto w-full max-w-xs  md:max-w-none">
          <div className="relative rounded-3xl bg-gradient-to-br from-primary/60 via-primary/10 to-accent/60 p-px shadow-[0_0_48px_-10px_rgba(29,161,255,0.55)]">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[calc(1.5rem-1px)] bg-card">
              {profile.photo ? (
                <Image
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  fill
                  priority
                  sizes="(min-width: 768px) 320px, 80vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex size-full items-center justify-center" aria-hidden="true">
                  <span className="font-display text-7xl font-bold text-gradient">
                    {profile.initials}
                  </span>
                </div>
              )}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6">
          <Reveal delay={120} className="flex flex-col gap-4">
            <h3 className="text-2xl font-semibold text-balance">Building Intelligent Solutions Through Software and AI</h3>
            {profile.about.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {strengths.map(({ title, description, Icon }, index) => (
              <li key={title}>
                <Reveal
                  delay={180 + index * 80}
                  className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-5"
                >
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="text-base font-semibold text-foreground">{title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
