import type { ReactNode } from 'react'
import { Reveal } from './reveal'

type SectionProps = {
  id: string
  title: string
  description?: string
  children: ReactNode
}

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal className="mb-10 flex flex-col items-center gap-3 text-center md:mb-12">
          <h2
            id={`${id}-title`}
            className="text-3xl font-bold tracking-tight text-balance text-gradient md:text-4xl"
          >
            {title}
          </h2>
          {description && (
            <p className="max-w-2xl leading-relaxed text-muted-foreground text-pretty">
              {description}
            </p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
