import { ArrowDown, Download } from 'lucide-react'
import { profile } from '@/lib/content'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: profile.leetcode, Icon: LeetcodeIcon },
].filter((social) => social.href)

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-6 pt-24 pb-20"
    >
      <div aria-hidden="true" className="grid-backdrop pointer-events-none absolute inset-0" />

      <div className="relative flex max-w-3xl flex-col items-center text-center">
        <p
          className="animate-fade-up mb-8 rounded-full border border-primary/30 bg-primary/5 px-4 py-1.5 text-sm text-primary"
          style={{ animationDelay: '0ms' }}
        >
          Vishwakarma Institute of Technology, Pune &middot; Class of 2028
        </p>

        <h1
          id="home-title"
          className="animate-fade-up text-5xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl md:text-7xl"
          style={{ animationDelay: '100ms' }}
        >
          Hi, I&apos;m <span className="text-gradient">{profile.name}</span>
        </h1>

        <p
          className="animate-fade-up mt-6 font-display text-xl font-medium text-foreground/90 text-balance sm:text-2xl"
          style={{ animationDelay: '200ms' }}
        >
          {profile.role}
        </p>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
          style={{ animationDelay: '300ms' }}
        >
          {profile.intro}
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: '400ms' }}
        >
          <a
            href="#projects"
            className="bg-brand inline-flex h-12 items-center rounded-lg px-7 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            View Projects
          </a>
          {profile.resumeUrl && (
            <a
              href={profile.resumeUrl}
              download={profile.resumeFileName}
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-primary/50 px-7 text-base font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <Download className="size-5" aria-hidden="true" />
              Download Resume
            </a>
          )}
        </div>

        <ul
          className="animate-fade-up mt-10 flex items-center gap-3"
          style={{ animationDelay: '500ms' }}
        >
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
                className="inline-flex size-12 items-center justify-center rounded-lg border border-border bg-card text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowDown className="animate-nudge size-6" />
      </a>
    </section>
  )
}
