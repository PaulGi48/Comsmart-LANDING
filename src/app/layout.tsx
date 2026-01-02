import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/providers/theme-provider'
import { QueryProvider } from '@/providers/query-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'COMS MART LIMITED - Smart Technology Solutions in Lagos, Nigeria',
    template: '%s | COMS MART LIMITED'
  },
  description: 'Professional smart home automation, fire safety systems, and telecommunications infrastructure solutions in Lagos, Nigeria. Expert installation and maintenance services.',
  keywords: ['smart home automation', 'fire safety systems', 'telecommunications', 'Lagos Nigeria', 'security systems', 'CCTV installation'],
  authors: [{ name: 'COMS MART LIMITED' }],
  creator: 'COMS MART LIMITED',
  publisher: 'COMS MART LIMITED',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://comsmart.ng'),
  openGraph: {
    title: 'COMS MART LIMITED - Smart Technology Solutions',
    description: 'Professional smart home automation, fire safety systems, and telecommunications infrastructure solutions in Lagos, Nigeria.',
    url: 'https://comsmart.ng',
    siteName: 'COMS MART LIMITED',
    locale: 'en_NG',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'COMS MART LIMITED - Smart Technology Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'COMS MART LIMITED - Smart Technology Solutions',
    description: 'Professional smart home automation, fire safety systems, and telecommunications infrastructure solutions in Lagos, Nigeria.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <QueryProvider>
            {children}
            <Toaster />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}