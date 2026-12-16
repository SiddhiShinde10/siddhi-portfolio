import { ArrowUpRight, Calendar, FileText, Mic } from 'lucide-react'
import { conferences, research } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

const buttonClass =
  'inline-flex h-9 items-center gap-1.5 rounded-md border border-primary/40 px-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function Research() {
  return (
    <Section
      id="research"
      title="Research & Conference Presentations"
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {conferences.map((item, index) => (
          <li key={item.title}>
            <Reveal
              delay={index * 100}
              className="flex h-full flex-col gap-4 rounded-xl border border-primary/30 bg-card p-6 transition-colors duration-200 hover:border-primary/60 md:p-7"
            >
              <article className="flex h-full flex-col gap-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    <Mic className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    {item.status}
                  </span>
                </div>

                <h3 className="text-xl leading-snug font-semibold text-balance">{item.title}</h3>

                <div className="flex flex-col gap-1 text-sm">
                  <p className="font-medium text-foreground">{item.conference}</p>
                  <p className="text-muted-foreground">{item.organizer}</p>
                  <p className="mt-1 inline-flex items-center gap-2 text-muted-foreground">
                    <Calendar className="size-4 text-primary" aria-hidden="true" />
                    {item.dates}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label="Research domains">
                  {item.domains.map((domain) => (
                    <li
                      key={domain}
                      className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {domain}
                    </li>
                  ))}
                </ul>

                <p className="mt-auto text-sm text-muted-foreground">
                  Related project:{' '}
                  <a href="#projects" className="text-primary hover:underline">
                    {item.relatedProject}
                  </a>
                </p>

                {(item.certificateUrl || item.paperUrl) && (
                  <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                    {item.certificateUrl && (
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClass}
                      >
                        View Presentation Certificate
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                    {item.paperUrl && (
                      <a
                        href={item.paperUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonClass}
                      >
                        View Research Paper
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-6">
        <article className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/40 md:flex-row md:gap-6 md:p-7">
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
              {research.statusLabel}
            </p>
            <h3 className="text-lg leading-snug font-semibold text-balance md:text-xl">
              {research.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              Related project:{' '}
              <a href="#projects" className="text-primary hover:underline">
                {research.relatedProject}
              </a>
            </p>
            {research.paperUrl && (
              <a
                href={research.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View Research Paper
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
          </div>
        </article>
      </Reveal>
    </Section>
  )
}
