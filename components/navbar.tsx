'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FileText } from 'lucide-react'

const clerkEnabled = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

function ClerkMyReportsLink({ pathname }: { pathname: string }) {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { SignedIn } = require('@clerk/nextjs')
  return (
    <SignedIn>
      <Link
        href="/dashboard"
        className={`text-sm font-medium transition-colors duration-200 ${
          pathname === '/dashboard' ? 'text-white' : 'text-[#7a9cc4] hover:text-white'
        }`}
      >
        My Reports
      </Link>
    </SignedIn>
  )
}

function ClerkActions() {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { SignedIn, SignedOut, UserButton } = require('@clerk/nextjs')
  return (
    <>
      <SignedOut>
        <Link
          href="/sign-in"
          className="text-sm font-medium text-[#7a9cc4] hover:text-white transition-colors duration-200"
        >
          Log In
        </Link>
        <Link href="/sign-up">
          <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200">
            Generate Free
          </button>
        </Link>
      </SignedOut>
      <SignedIn>
        <UserButton afterSignOutUrl="/" />
        <Link href="/generate">
          <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200">
            Generate
          </button>
        </Link>
      </SignedIn>
    </>
  )
}

function DevActions() {
  return (
    <Link href="/generate">
      <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-200">
        Generate Free
      </button>
    </Link>
  )
}

export default function Navbar() {
  const pathname = usePathname()

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-sm font-medium transition-colors duration-200 ${
        pathname === href ? 'text-white' : 'text-[#7a9cc4] hover:text-white'
      }`}
    >
      {label}
    </Link>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#0f2040] bg-[#01050f]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-white">
          <div className="w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center">
            <FileText className="h-4 w-4 text-white" />
          </div>
          DissoWriter
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLink('/', 'Home')}
          {navLink('/samples', 'Samples')}
          {navLink('/pricing', 'Pricing')}
          {clerkEnabled && <ClerkMyReportsLink pathname={pathname} />}
        </nav>

        <div className="flex items-center gap-3">
          {clerkEnabled ? <ClerkActions /> : <DevActions />}
        </div>
      </div>
    </header>
  )
}
