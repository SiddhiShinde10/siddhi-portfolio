import { profile } from '@/lib/content'
import { GithubIcon, LeetcodeIcon, LinkedinIcon } from './icons'

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'LeetCode', href: profile.leetcode, Icon: LeetcodeIcon },
].filter((social) => social.href)

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                className="inline-flex size-9 items-center justify-center rounded-lg transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Icon className="size-5" />
              </a>
            </li>
          ))}
        </ul>
        <a href="#home" className="transition-colors hover:text-foreground">
          Back to top
        </a>
      </div>
    </footer>
  )
}
