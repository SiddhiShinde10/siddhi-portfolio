import Image from 'next/image'
import { ExternalLink, FileText, RadioTower, ShoppingCart, Stethoscope } from 'lucide-react'
import { projects, type Project } from '@/lib/content'
import { GithubIcon } from './icons'
import { Reveal } from './reveal'
import { Section } from './section'

const icons = {
  stethoscope: Stethoscope,
  'shopping-cart': ShoppingCart,
  'radio-tower': RadioTower,
}

const linkClass =
  'inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = icons[project.icon]
  const hasLinks = project.githubUrl || project.liveUrl || project.detailsUrl

  return (
    <Reveal delay={index * 100} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <div className="relative aspect-video overflow-hidden rounded-t-xl">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(min-width: 1024px) 320px, (min-width: 768px) 45vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent"
          />
          {project.featured && (
            <span className="absolute top-3 left-3 rounded-full border border-primary/40 bg-background/70 px-2.5 py-1 text-xs font-medium text-primary backdrop-blur-sm">
              Featured
            </span>
          )}
          <span className="absolute bottom-3 left-3 inline-flex size-9 items-center justify-center rounded-lg border border-primary/30 bg-background/70 text-primary backdrop-blur-sm">
            <Icon className="size-4" aria-hidden="true" />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="mb-2 text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {project.tag}
          </p>
          <h3 className="text-lg font-semibold tracking-tight text-balance">{project.title}</h3>
          <p className="mt-1 text-sm font-medium text-primary">{project.subtitle}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground text-pretty">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-col gap-1.5" aria-label={`${project.title} key features`}>
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <span aria-hidden="true" className="bg-brand mt-2 size-1.5 shrink-0 rounded-full" />
                {feature}
              </li>
            ))}
          </ul>

          {project.contribution && (
            <div className="mt-4 rounded-lg border border-border bg-secondary/60 p-3">
              <h4 className="mb-1 text-xs font-medium tracking-widest text-muted-foreground uppercase">
                My contribution
              </h4>
              <p className="text-sm leading-relaxed text-foreground/85">{project.contribution}</p>
            </div>
          )}

          <ul
            className="mt-auto flex flex-wrap gap-2 pt-5"
            aria-label={`${project.title} technologies`}
          >
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-primary/25 bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
              >
                {tech}
              </li>
            ))}
          </ul>

          {hasLinks && (
            <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-4">
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <GithubIcon className="size-4" />
                  View Code
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Live Demo
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {project.detailsUrl && (
                <a href={project.detailsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  <FileText className="size-4" aria-hidden="true" />
                  Project details
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      description="A selection of projects I've built and contributed to, combining software engineering, artificial intelligence and real-world problem-solving."
    >
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.title} className="h-full">
            <ProjectCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </Section>
  )
}
