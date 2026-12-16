import { GraduationCap } from 'lucide-react'
import { education } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

export function Education() {
  const { diploma, cgpa } = education

  return (
    <Section id="education" title="Education">
      <div className="flex flex-col gap-6">
        <Reveal>
          <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/40 sm:flex-row sm:items-center sm:justify-between md:p-7">
            <div className="flex items-start gap-5">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <GraduationCap className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-semibold md:text-2xl">{education.institution}</h3>
                <p className="mt-1 text-muted-foreground">
                  {education.degree} &middot; {education.location}
                </p>
                {cgpa && <p className="mt-1 text-sm text-muted-foreground">CGPA: {cgpa}</p>}
              </div>
            </div>
            <p className="w-fit shrink-0 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              {education.period}
            </p>
          </article>
        </Reveal>

        {diploma && (
          <Reveal>
            <article className="flex flex-col gap-2 rounded-xl border border-border bg-card p-6 md:p-7 transition-colors hover:border-primary/40">
              <h3 className="text-lg font-semibold">{diploma.institution}</h3>
              <p className="text-muted-foreground">
                {diploma.program} &middot; {diploma.period}
                {diploma.score ? ` \u00b7 ${diploma.score}` : ''}
              </p>
            </article>
          </Reveal>
        )}


      </div>
    </Section>
  )
}
