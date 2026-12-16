import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Outfit } from 'next/font/google'
import { profile } from '@/lib/content'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

const description =
  'Portfolio of Siddhi Shinde, a B.Tech Computer Engineering student at Vishwakarma Institute of Technology, Pune, building software and AI/ML solutions with research presented at international conferences.'

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | Aspiring Software Engineer & AI/ML Developer`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    'Siddhi Shinde',
    'portfolio',
    'software engineer',
    'AI',
    'machine learning',
    'Python',
    'PyTorch',
    'Vishwakarma Institute of Technology',
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  icons: { icon: '/icon.svg' },
  openGraph: {
    type: 'website',
    title: `${profile.name} | Aspiring Software Engineer & AI/ML Developer`,
    description,
    siteName: `${profile.name} Portfolio`,
  },
  twitter: {
    card: 'summary',
    title: `${profile.name} | Aspiring Software Engineer & AI/ML Developer`,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#08090e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
