'use client'

import Link from 'next/link'
import { Lock } from 'lucide-react'

export default function Paywall() {
  return (
    <div className="relative mt-8">
      {/* Blurred fake pages */}
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="mb-4 rounded-xl border border-[#0f2040] bg-[#050d1f] p-8 blur-sm select-none pointer-events-none"
        >
          <div className="space-y-3">
            <div className="h-4 bg-[#0f2040] rounded w-3/4" />
            <div className="h-4 bg-[#0f2040] rounded w-full" />
            <div className="h-4 bg-[#0f2040] rounded w-5/6" />
            <div className="h-4 bg-[#0f2040] rounded w-full" />
            <div className="h-3 bg-[#091830] rounded w-2/3 mt-2" />
            <div className="h-3 bg-[#091830] rounded w-full" />
            <div className="h-3 bg-[#091830] rounded w-4/5" />
            <div className="h-4 bg-[#0f2040] rounded w-full mt-4" />
            <div className="h-4 bg-[#0f2040] rounded w-3/5" />
          </div>
        </div>
      ))}

      {/* Overlay gradient */}
      <div className="absolute inset-0 flex flex-col items-center justify-center"
        style={{ background: 'linear-gradient(to bottom, transparent 0%, #01050f 40%)' }}
      >
        <div className="text-center max-w-sm space-y-5 backdrop-blur-md bg-[#050d1f]/90 border border-[#0f2040] p-8 rounded-2xl shadow-[0_0_60px_rgba(0,0,0,0.8)] mx-4">
          <div className="flex items-center justify-center w-12 h-12 bg-[#0f2a5c] border border-[#2563eb]/30 rounded-xl mx-auto">
            <Lock className="h-5 w-5 text-[#2563eb]" />
          </div>
          <h3 className="text-xl font-bold text-white">
            Unlock your full report &mdash; £150/month
          </h3>
          <p className="text-[#7a9cc4] text-sm leading-relaxed">
            Your report is ready. Subscribe to Pro to read the full version, download it, and generate unlimited reports.
          </p>
          <Link href="/pricing">
            <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
              Subscribe to Pro
            </button>
          </Link>
          <p className="text-xs text-[#3d5a7a]">
            90% of our customers only need it for a month and then they cancel their subscription 😊
          </p>
        </div>
      </div>
    </div>
  )
}
