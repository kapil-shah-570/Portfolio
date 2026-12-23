import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { InlineScript } from '@/components/InlineScript'
import './globals.css'

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const themeBootstrap = `(() => {
  try {
    const savedTheme = window.localStorage.getItem('portfolio-theme')
    const theme = savedTheme === 'light' || savedTheme === 'dark'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
  } catch {
    document.documentElement.dataset.theme = 'dark'
  }
})();`

export const metadata: Metadata = {
  title: {
    default: 'Kapil Kumar Mahato — Full-Stack Developer',
    template: '%s | Kapil Kumar Mahato',
  },
  description:
    'Portfolio of Kapil Kumar Mahato, a full-stack web and mobile developer in Kathmandu building fast, reliable products with React, Next.js, Node.js, and the cloud.',
  icons: {
    icon: '/profile-picture.png',
    shortcut: '/profile-picture.png',
    apple: '/profile-picture.png',
  },
  // Google Search Console verification
  verification: {
    google: '2gixHu8XRq5o_GWv8UKFHBYxvi151fznErZINhuahL4',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <InlineScript html={themeBootstrap} />
      </head>
      <body>
        {children}
              </body>
    </html>
  )
}
