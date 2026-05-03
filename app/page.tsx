import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, FileText, Zap, Award } from 'lucide-react'
import Navbar from '@/components/navbar'

const UNIS = [
  'Oxford', 'Cambridge', 'UCL', 'Imperial', 'LSE', 'Edinburgh', 'Manchester',
  "King's College", 'Warwick', 'Durham', 'Bristol', 'Nottingham', 'Birmingham', 'Sheffield',
]

const BENEFITS = [
  {
    icon: '⚡',
    title: 'Under 5 Minutes',
    description: 'A full 10,000-word dissertation, complete with references, figures, and analysis — generated while you wait.',
  },
  {
    icon: '📄',
    title: 'Every Document Type',
    description: 'Dissertations, theses, final year projects, lab reports, literature reviews, research papers — all covered.',
  },
  {
    icon: '🎓',
    title: 'Bachelors & Masters',
    description: 'Calibrated to undergraduate and postgraduate marking standards across every faculty and subject.',
  },
  {
    icon: '📐',
    title: 'PDF & LaTeX Output',
    description: 'Download a beautifully formatted PDF or a publication-ready LaTeX file, ready to submit.',
  },
  {
    icon: '🌍',
    title: '100+ Subjects',
    description: 'From Law and History to Mechanical Engineering and Neuroscience — every discipline is supported.',
  },
  {
    icon: '🤖',
    title: 'Best AI Models',
    description: 'Choose from Claude, GPT-4, Gemini, DeepSeek and more — all using the same expert academic system.',
  },
]

const STATS = [
  { value: '10,000+', label: 'Students worldwide' },
  { value: '100+', label: 'Subjects covered' },
  { value: '10,000', label: 'Max words generated' },
  { value: '< 5 mins', label: 'Average generation time' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#01050f]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-20 px-4">
        {/* Radial glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at top, rgba(30,58,138,0.18) 0%, transparent 70%)' }}
        />

        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#0f2040] bg-[#050d1f] text-xs font-medium text-[#7a9cc4] mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-[#2563eb] animate-pulse" />
            AI-Powered Academic Writing
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] text-balance text-white">
            Write Your Dissertation
            <br />
            <span className="text-[#2563eb]">in Under 5 Minutes</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-[#7a9cc4] max-w-2xl mx-auto text-balance leading-relaxed">
            Generate a fully formatted, first-class dissertation, thesis, lab report or final year project — powered by the world&apos;s best AI models. Trusted by 10,000+ students worldwide.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sign-up">
              <button className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-base hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-200 flex items-center gap-2">
                Generate My Dissertation Free <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link href="/samples">
              <button className="px-8 py-3.5 rounded-full border border-[#0f2040] text-[#7a9cc4] font-medium text-base hover:border-[#2563eb] hover:text-white transition-all duration-200">
                View 100+ Sample Reports
              </button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#3d5a7a]">
            {[
              '10,000+ students worldwide',
              '100+ subjects covered',
              'Bachelors & Masters',
              'PDF & LaTeX output',
              'Up to 10,000 words in under 5 mins',
            ].map((badge) => (
              <span key={badge} className="flex items-center gap-1.5">
                <span className="text-[#2563eb]">✦</span> {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* University marquee */}
      <section className="border-y border-[#091830] py-5 overflow-hidden">
        <div className="flex">
          <div className="flex gap-12 items-center whitespace-nowrap animate-marquee">
            {[...UNIS, ...UNIS].map((uni, i) => (
              <span
                key={i}
                className="inline-flex items-center px-4 py-1.5 rounded-full border border-[#0f2040] bg-[#050d1f] text-xs font-semibold text-[#3d5a7a] uppercase tracking-widest shrink-0"
              >
                {uni}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-28 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Everything you need to submit with confidence</h2>
            <p className="mt-3 text-[#7a9cc4]">DissoWriter handles every part of the writing process</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {BENEFITS.map(({ icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-[#0f2040] bg-[#050d1f] p-7 hover:border-[#2563eb]/30 transition-colors duration-200"
              >
                <div className="text-2xl mb-4">{icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                <p className="text-[#7a9cc4] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot showcase */}
      <section className="py-20 px-4 border-t border-[#091830]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">See What DissoWriter Produces</h2>
            <p className="mt-3 text-[#7a9cc4] max-w-2xl mx-auto">
              Every document is beautifully formatted and submission-ready. All outputs shown are real DissoWriter generations — unedited.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Slot 1 — large left tile */}
            <div className="relative rounded-2xl overflow-hidden border border-[#0f2040] bg-[#050d1f] min-h-[480px]">
              <Image
                src="/screenshots/formatted-report.png"
                alt="Beautifully formatted DissoWriter dissertation — Law title page and abstract"
                fill
                className="object-cover object-top"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#01050f] to-transparent">
                <span className="text-sm font-medium text-white">Beautifully Formatted Complete Reports</span>
              </div>
            </div>

            {/* 2x2 right grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Slot 2 */}
              <div className="relative rounded-2xl overflow-hidden border border-[#0f2040] bg-[#050d1f] aspect-[4/3]">
                <Image
                  src="/screenshots/diagrams.png"
                  alt="Intricate system architecture diagram generated by DissoWriter"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#01050f] to-transparent">
                  <span className="text-xs font-medium text-white">Intricate Diagrams & Illustrations</span>
                </div>
              </div>

              {/* Slot 3 */}
              <div className="relative rounded-2xl overflow-hidden border border-[#0f2040] bg-[#050d1f] aspect-[4/3]">
                <Image
                  src="/screenshots/results.png"
                  alt="Complete results section with confusion matrix and performance graph"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#01050f] to-transparent">
                  <span className="text-xs font-medium text-white">Complete Results Sections</span>
                </div>
              </div>

              {/* Slot 4 */}
              <div className="relative rounded-2xl overflow-hidden border border-[#0f2040] bg-[#050d1f] aspect-[4/3]">
                <Image
                  src="/screenshots/figures.png"
                  alt="Perfectly crafted figure with error bars and linear regression"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#01050f] to-transparent">
                  <span className="text-xs font-medium text-white">Perfectly Crafted Figures</span>
                </div>
              </div>

              {/* Slot 5 */}
              <div className="relative rounded-2xl overflow-hidden border border-[#0f2040] bg-[#050d1f] aspect-[4/3]">
                <Image
                  src="/screenshots/references.png"
                  alt="Full academic references and bibliography section"
                  fill
                  className="object-cover object-top"
                />
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-[#01050f] to-transparent">
                  <span className="text-xs font-medium text-white">Full References & Bibliography</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-28 px-4 border-t border-[#091830]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">How it works</h2>
            <p className="mt-3 text-[#7a9cc4]">Three simple steps to your finished dissertation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                step: '01',
                title: 'Tell us about your work',
                description: 'Answer a few questions about your topic, subject, word limit, and marking criteria. The more detail you give, the better your dissertation.',
              },
              {
                icon: Zap,
                step: '02',
                title: 'Choose your AI model',
                description: 'Pick from the world\'s leading AI models — all powered by our expert academic writing system.',
              },
              {
                icon: Award,
                step: '03',
                title: 'Download your dissertation',
                description: 'Get a fully formatted, submission-ready document in PDF or LaTeX in under 5 minutes.',
              },
            ].map(({ icon: Icon, step, title, description }) => (
              <div key={step} className="rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 hover:border-[#2563eb]/30 transition-colors duration-200">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#0a1628] border border-[#0f2040] flex items-center justify-center">
                    <Icon className="h-5 w-5 text-[#2563eb]" />
                  </div>
                  <span className="text-4xl font-black text-[#0f2040] select-none">{step}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-[#7a9cc4] text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="py-16 px-4 bg-[#050d1f] border-y border-[#091830]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map(({ value, label }) => (
            <div key={label}>
              <p className="text-3xl sm:text-4xl font-black text-white">{value}</p>
              <p className="mt-1 text-sm text-[#7a9cc4]">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-28 px-4" id="pricing">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold text-white">Simple pricing</h2>
          <p className="mt-3 text-[#7a9cc4]">Try free, upgrade when you need the full dissertation</p>
        </div>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Free */}
          <div className="rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold text-[#3d5a7a] uppercase tracking-widest mb-2">Free</p>
              <p className="text-4xl font-black text-white">
                £0 <span className="text-base font-normal text-[#3d5a7a]">/ month</span>
              </p>
              <p className="mt-2 text-sm text-[#7a9cc4]">No card needed. Start immediately.</p>
            </div>
            <ul className="space-y-3 flex-1">
              {['All AI models available', 'Preview first ~800 words', '10 AI models to choose from', 'No credit card needed'].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-[#7a9cc4]">
                  <span className="text-[#2563eb] shrink-0">✓</span>
                  {f}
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
            <div className="absolute top-4 right-4">
              <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-semibold">
                Most Popular
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#2563eb] uppercase tracking-widest mb-2">Pro</p>
              <p className="text-4xl font-black text-white">
                £150 <span className="text-base font-normal text-[#3d5a7a]">/ month</span>
              </p>
              <p className="mt-2 text-sm text-[#7a9cc4]">Full dissertations, unlimited generations.</p>
            </div>
            <ul className="space-y-3 flex-1">
              {[
                'Full dissertation — no word limit',
                'Unlimited generations',
                'All AI models',
                'Report history & downloads',
                'Cancel any time',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-[#7a9cc4]">
                  <span className="text-[#2563eb] shrink-0">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <Link href="/pricing">
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
                Subscribe to Pro
              </button>
            </Link>
            <p className="text-center text-xs text-[#3d5a7a]">
              90% of customers only need one month 😊
            </p>
          </div>
        </div>
      </section>

      {/* Samples CTA strip */}
      <section className="py-20 px-4 border-t border-[#091830]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white">Not sure yet?</h2>
          <p className="mt-3 text-[#7a9cc4]">
            Explore reports across 100+ subjects — free to view and download.
          </p>
          <Link href="/samples">
            <button className="mt-6 px-8 py-3.5 rounded-xl border border-[#0f2040] text-[#7a9cc4] font-medium hover:border-[#2563eb] hover:text-white transition-all duration-200">
              Browse Sample Reports
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#091830] py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-white">
            <div className="w-6 h-6 rounded-md bg-[#2563eb] flex items-center justify-center">
              <FileText className="h-3.5 w-3.5 text-white" />
            </div>
            DissoWriter
          </div>
          <div className="flex gap-8 text-sm text-[#3d5a7a]">
            <Link href="/samples" className="hover:text-white transition-colors">Sample Reports</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </div>
          <p className="text-xs text-[#3d5a7a]">© 2026 DissoWriter. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
