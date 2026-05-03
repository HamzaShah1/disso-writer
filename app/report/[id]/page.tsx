import Navbar from '@/components/navbar'
import Paywall from '@/components/paywall'
import { Button } from '@/components/ui/button'
import { Download, Copy } from 'lucide-react'

// TODO: Replace with real Supabase fetch + Clerk auth check once connections are live
async function getReport(id: string) {
  // Placeholder: returns a mock report
  return {
    id,
    title: 'Shell-and-Tube Heat Exchanger Design Report',
    subject: 'Mechanical Engineering',
    model_used: 'claude-sonnet-4-5',
    created_at: new Date().toISOString(),
    is_partial: true,
    content: `1. Introduction

The design and optimisation of heat exchangers constitutes a fundamental challenge in thermal engineering, with applications spanning power generation, chemical processing, and HVAC systems. This report presents a comprehensive analysis of shell-and-tube heat exchanger performance under varying flow conditions, addressing the core design parameters necessary to achieve a target heat transfer rate of 500 kW within specified pressure drop constraints.

Heat exchangers facilitate the transfer of thermal energy between two or more fluids at different temperatures, without direct mixing. Among the various configurations available, the shell-and-tube design remains the most widely employed in industrial settings due to its robustness, mechanical simplicity, and adaptability to a broad range of operating pressures and temperatures (Kern, 1950; Bell, 1988). The design process involves careful balancing of heat transfer efficiency against capital cost, pressure drop limitations, and fouling resistance.

2. Background and Theory

The fundamental governing equation for heat exchanger design is the rate equation:

Q = UA·ΔT_lm

where Q represents the heat transfer rate (W), U is the overall heat transfer coefficient (W/m²K), A is the effective heat transfer area (m²), and ΔT_lm is the log mean temperature difference (K) accounting for the temperature profiles of both fluid streams (Incropera et al., 2007).

The log mean temperature difference for a counter-flow arrangement is given by:

ΔT_lm = (ΔT₁ - ΔT₂) / ln(ΔT₁/ΔT₂)

For multi-pass exchangers, a correction factor F is applied to account for deviations from pure counter-flow behaviour. This factor is a function of the dimensionless temperature ratios R and P, as defined by the TEMA standards (TEMA, 2007).`,
  }
}

// TODO: Replace with real user plan check once Clerk + Supabase are connected
async function getUserPlan(): Promise<'free' | 'pro'> {
  return 'free'
}

export default async function ReportPage({ params }: { params: { id: string } }) {
  const [report, plan] = await Promise.all([getReport(params.id), getUserPlan()])
  const isLocked = report.is_partial && plan === 'free'

  return (
    <div className="min-h-screen bg-[#01050f]">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="px-2.5 py-1 rounded-full bg-[#0f2a5c] border border-[#2563eb]/30 text-[#93c5fd] text-xs font-medium">
                {report.subject}
              </span>
              <span className="px-2.5 py-1 rounded-full border border-[#0f2040] bg-[#050d1f] text-[#7a9cc4] text-xs font-mono">
                {report.model_used}
              </span>
              {report.is_partial && plan === 'free' && (
                <span className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-medium">
                  Preview only
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white">{report.title}</h1>
            <p className="text-sm text-[#3d5a7a] mt-1">
              Generated {new Date(report.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          {plan === 'pro' && (
            <div className="flex gap-2 shrink-0">
              <Button variant="outline" size="sm" className="gap-2 border-[#0f2040] bg-[#050d1f] text-[#7a9cc4] hover:text-white hover:border-[#2563eb]/50">
                <Copy className="h-4 w-4" /> Copy
              </Button>
              <Button variant="outline" size="sm" className="gap-2 border-[#0f2040] bg-[#050d1f] text-[#7a9cc4] hover:text-white hover:border-[#2563eb]/50">
                <Download className="h-4 w-4" /> Download .txt
              </Button>
            </div>
          )}
        </div>

        {/* Report content */}
        <div className="rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 sm:p-12">
          <div className="max-w-none">
            <pre className="whitespace-pre-wrap font-sans text-base leading-[1.9] text-[#c8d8ea]">
              {report.content}
            </pre>
          </div>

          {/* Paywall */}
          {isLocked && <Paywall />}
        </div>
      </main>
    </div>
  )
}
