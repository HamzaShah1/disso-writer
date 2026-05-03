import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'DissoWriter — Write Your Dissertation in Under 5 Minutes',
  description:
    'Generate a fully formatted dissertation, thesis, lab report or final year project using AI. 10,000+ students worldwide. 100+ subjects. PDF & LaTeX output.',
}

const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const body = (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-[#01050f] text-white`}>
        {children}
      </body>
    </html>
  )

  if (clerkEnabled) {
    return <ClerkProvider>{body}</ClerkProvider>
  }

  return body
}
