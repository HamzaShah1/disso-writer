import Link from 'next/link'
import Navbar from '@/components/navbar'
import { CheckCircle, X } from 'lucide-react'

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#01050f]">
      <Navbar />

      <main className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold text-white tracking-tight">Pricing</h1>
            <p className="mt-4 text-xl text-[#7a9cc4] max-w-xl mx-auto">
              Try DissoWriter free. Upgrade to Pro when you need the complete dissertation.
            </p>
            <p className="mt-2 text-sm text-[#3d5a7a] italic">
              90% of our customers only need it for a month and then they cancel — and that&apos;s completely fine with us 😊
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Free */}
            <div className="rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 flex flex-col gap-6">
              <div>
                <p className="text-xs font-semibold text-[#3d5a7a] uppercase tracking-widest mb-2">Free</p>
                <p className="text-4xl font-black text-white mt-1">
                  £0 <span className="text-lg font-normal text-[#3d5a7a]">/ month</span>
                </p>
                <p className="mt-2 text-sm text-[#7a9cc4]">No card needed. Start immediately.</p>
              </div>

              <ul className="space-y-3 flex-1">
                {[
                  { text: 'Access to all 10 AI models', included: true },
                  { text: 'Preview first ~800 words of report', included: true },
                  { text: 'Multi-step intake form', included: true },
                  { text: 'Full report (all sections)', included: false },
                  { text: 'Report history', included: false },
                  { text: '.txt download', included: false },
                  { text: 'Unlimited reports', included: false },
                ].map(({ text, included }) => (
                  <li key={text} className="flex items-center gap-3 text-sm">
                    {included ? (
                      <CheckCircle className="h-4 w-4 text-[#2563eb] shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-[#3d5a7a] shrink-0" />
                    )}
                    <span className={included ? 'text-[#7a9cc4]' : 'text-[#3d5a7a]'}>{text}</span>
                  </li>
                ))}
              </ul>

              <Link href="/sign-up">
                <button className="w-full py-3 rounded-xl border border-[#0f2040] text-[#7a9cc4] font-medium text-sm hover:border-[#2563eb]/50 hover:text-white transition-all duration-200">
                  Get started free
                </button>
              </Link>
            </div>

            {/* Pro */}
            <div className="rounded-2xl border border-white/20 bg-[#050d1f] p-8 flex flex-col gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-[#2563eb]/50 to-transparent" />
              <div className="absolute top-5 right-5">
                <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold">
                  Most popular
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-widest mb-2">Pro</p>
                <p className="text-4xl font-black text-white mt-1">
                  £150 <span className="text-lg font-normal text-[#3d5a7a]">/ month</span>
                </p>
                <p className="mt-2 text-sm text-[#7a9cc4]">Cancel any time. Most users only need one month.</p>
              </div>

              <ul className="space-y-3 flex-1">
                {[
                  'Access to all 10 AI models',
                  'Full report — no token cutoff',
                  'Unlimited report generations',
                  'Report history dashboard',
                  '.txt download for every report',
                  'Priority generation queue',
                  'Cancel anytime — no lock-in',
                ].map((text) => (
                  <li key={text} className="flex items-center gap-3 text-sm">
                    <CheckCircle className="h-4 w-4 text-[#2563eb] shrink-0" />
                    <span className="text-[#7a9cc4]">{text}</span>
                  </li>
                ))}
              </ul>

              <form action="/api/checkout" method="POST">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200"
                >
                  Subscribe to Pro — £150/month
                </button>
              </form>
              <p className="text-center text-xs text-[#3d5a7a]">
                Billed monthly · Cancel any time via your account
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="mt-20 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-8 text-center">Frequently asked questions</h2>
            <div className="divide-y divide-[#091830]">
              {[
                {
                  q: 'Is this plagiarism?',
                  a: "DissoWriter generates example dissertations and reports for reference and learning. How you use the output is your responsibility. We recommend using outputs as a structural and analytical guide, not submitting them verbatim.",
                },
                {
                  q: 'Can I cancel my subscription?',
                  a: "Yes, any time. Log in, go to your account, and click \"Manage subscription.\" You won't be charged again after cancellation.",
                },
                {
                  q: 'What AI models are available?',
                  a: 'We support 10 models including Claude Sonnet 4, GPT-4.1, Gemini 2.5 Pro, DeepSeek R1, Grok 3, and Mistral Large. All are available on both free and pro tiers.',
                },
                {
                  q: 'How long does generation take?',
                  a: 'Most reports stream to completion in 30–90 seconds depending on word length and model. You see the text appear in real time.',
                },
                {
                  q: "What's the maximum word count?",
                  a: "There's no hard limit. We've successfully generated reports up to 10,000 words. Longer reports take proportionally more time.",
                },
              ].map(({ q, a }) => (
                <div key={q} className="py-6">
                  <p className="font-semibold text-white mb-2">{q}</p>
                  <p className="text-[#7a9cc4] text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
