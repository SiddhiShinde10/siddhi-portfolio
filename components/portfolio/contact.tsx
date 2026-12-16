import { Download, Mail, MapPin } from 'lucide-react'
import type { ComponentType, SVGProps } from 'react'
import { profile } from '@/lib/content'
import { ContactForm } from './contact-form'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons'
import { Reveal } from './reveal'
import { Section } from './section'

type IconType = ComponentType<SVGProps<SVGSVGElement> & { className?: string }>

type ProfileButton = {
  label: string
  href: string
  Icon: IconType
  download?: string
}

const profileButtons: ProfileButton[] = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LeetCode', href: profile.leetcode, Icon: LeetcodeIcon },
  {
    label: 'Download Resume',
    href: profile.resumeUrl,
    Icon: Download,
    download: profile.resumeFileName,
  },
].filter((button) => button.href)

const cardClass =
  'rounded-2xl border border-accent/20 bg-card p-6 shadow-lg shadow-black/20 sm:p-8'

const iconBoxClass =
  'inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-primary'

const buttonClass =
  'inline-flex h-11 items-center gap-2 rounded-lg border border-primary/40 px-4 text-sm font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none'

export function Contact() {
  return (
    <Section
      id="contact"
      title="Get in Touch"
      description="Open to internship opportunities, professional collaborations and technical discussions."
    >
      <Reveal className="grid gap-6 lg:grid-cols-2">
        <div className={`${cardClass} flex flex-col gap-8`}>
          <div className="flex flex-col gap-3">
            <h3 className="text-center text-xl font-semibold">Let&apos;s Connect</h3>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              I am currently exploring internship opportunities in Software Engineering, Artificial
              Intelligence and Machine Learning. Feel free to connect with me for professional
              opportunities, research collaborations or technical discussions.
            </p>
          </div>

          <ul className="flex flex-col gap-5">
            {profile.email && (
              <li className="flex items-center gap-4">
                <span className={iconBoxClass}>
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-sm text-muted-foreground">Email</span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-medium break-all transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none"
                  >
                    {profile.email}
                  </a>
                </span>
              </li>
            )}
            {profile.location && (
              <li className="flex items-center gap-4">
                <span className={iconBoxClass}>
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col">
                  <span className="text-sm text-muted-foreground">Location</span>
                  <span className="font-medium">{profile.location}</span>
                </span>
              </li>
            )}
          </ul>

          <ul className="flex flex-wrap gap-3">
            {profileButtons.map(({ label, href, Icon, download }) => {
              const external = !download
              return (
                <li key={label}>
                  <a
                    href={href}
                    {...(download ? { download } : {})}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className={buttonClass}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                    {label}
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className={`${cardClass} relative flex flex-col gap-6`}>
          <h3 className="text-center text-xl font-semibold">Send a Message</h3>
          <ContactForm />
        </div>
      </Reveal>
    </Section>
  )
}
