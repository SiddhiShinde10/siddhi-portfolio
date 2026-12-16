import { existsSync } from 'node:fs'
import path from 'node:path'
import Image from 'next/image'
import { ArrowUpRight, Award } from 'lucide-react'
import { certifications } from '@/lib/content'
import { Reveal } from './reveal'
import { Section } from './section'

const linkClass =
  'inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

function hasLocalFile(publicPath?: string) {
  if (!publicPath) return false
  return existsSync(path.join(process.cwd(), 'public', publicPath))
}

export function Certifications() {
  if (certifications.length === 0) return null

  return (
    <Section id="certifications" title="Certifications & Training">
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map((cert, index) => (
          <li key={cert.title}>
            <Reveal
              delay={(index % 2) * 80}
              className="h-full rounded-xl border border-border bg-card p-6 transition-colors duration-200 hover:border-primary/40"
            >
              <article className="flex h-full flex-col gap-4">
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-primary/30 bg-primary/10 text-primary">
                    {cert.logo ? (
                      <Image
                        src={cert.logo}
                        alt={`${cert.issuer ?? cert.platform} logo`}
                        width={44}
                        height={44}
                        className="size-full object-contain p-1.5"
                      />
                    ) : (
                      <Award className="size-5" aria-hidden="true" />
                    )}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-lg leading-snug font-semibold text-balance">{cert.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {[cert.issuer, cert.platform].filter(Boolean).join(' \u00b7 ')}
                    </p>
                    {cert.type && <p className="text-sm text-foreground/80">{cert.type}</p>}
                    {cert.instructor && (
                      <p className="text-sm text-foreground/80">Instructor: {cert.instructor}</p>
                    )}
                    {cert.duration && (
                      <p className="text-sm text-muted-foreground">Duration: {cert.duration}</p>
                    )}
                    {cert.completed && (
                      <p className="text-sm text-muted-foreground">
                        {/^\d{4}$/.test(cert.completed) ? 'Year' : 'Completed'}: {cert.completed}
                      </p>
                    )}
                  </div>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={`${cert.title} skills`}>
                  {cert.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/80"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                {(cert.credentialUrl || hasLocalFile(cert.previewUrl)) && (
                  <div className="mt-auto flex flex-wrap gap-4 border-t border-border pt-4">
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        View Credential
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">for {cert.title} (opens in a new tab)</span>
                      </a>
                    )}
                    {hasLocalFile(cert.previewUrl) && (
                      <a
                        href={cert.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        View Certificate PDF
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only">for {cert.title} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
