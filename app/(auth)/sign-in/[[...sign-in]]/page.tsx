import { SignIn } from '@clerk/nextjs'
import Link from 'next/link'
import { FileText } from 'lucide-react'

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#01050f] flex flex-col items-center justify-center px-4">
      <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-10">
        <div className="w-7 h-7 rounded-lg bg-[#2563eb] flex items-center justify-center">
          <FileText className="h-4 w-4 text-white" />
        </div>
        DissoWriter
      </Link>
      <SignIn
        appearance={{
          elements: {
            rootBox: 'w-full max-w-md',
            card: 'shadow-2xl border border-[#0f2040] rounded-2xl bg-[#050d1f]',
            headerTitle: 'text-white',
            headerSubtitle: 'text-[#7a9cc4]',
            socialButtonsBlockButton: 'border border-[#0f2040] bg-[#0a1628] text-white hover:bg-[#0f2040]',
            dividerLine: 'bg-[#0f2040]',
            dividerText: 'text-[#3d5a7a]',
            formFieldLabel: 'text-[#7a9cc4]',
            formFieldInput: 'bg-[#0a1628] border-[#0f2040] text-white',
            formButtonPrimary: 'bg-[#2563eb] hover:bg-[#1d4ed8]',
            footerActionLink: 'text-[#2563eb]',
          },
        }}
      />
    </div>
  )
}
