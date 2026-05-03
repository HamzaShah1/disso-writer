import Link from 'next/link'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { FileText, Download, Plus, ExternalLink } from 'lucide-react'

// TODO: Replace with real Supabase fetch + Clerk auth once connections are live
async function getReports() {
  return [
    {
      id: 'mock-1',
      title: 'Shell-and-Tube Heat Exchanger Design',
      subject: 'Mechanical Engineering',
      model_used: 'claude-sonnet-4-5',
      created_at: '2026-04-28T10:23:00Z',
      is_partial: false,
    },
    {
      id: 'mock-2',
      title: 'The Role of Epigenetics in Cancer Development',
      subject: 'Biochemistry',
      model_used: 'gpt-4.1',
      created_at: '2026-04-25T14:05:00Z',
      is_partial: false,
    },
    {
      id: 'mock-3',
      title: 'Urban Heat Island Effects: A Case Study of Manchester',
      subject: 'Urban Planning',
      model_used: 'gemini-2.5-pro',
      created_at: '2026-04-21T09:11:00Z',
      is_partial: false,
    },
  ]
}

async function getUserPlan(): Promise<'free' | 'pro'> {
  return 'pro'
}

export default async function DashboardPage() {
  const [reports, plan] = await Promise.all([getReports(), getUserPlan()])

  if (plan !== 'pro') {
    return (
      <div className="min-h-screen bg-[#01050f]">
        <Navbar />
        <main className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#0f2a5c] border border-[#2563eb]/30 rounded-2xl">
            <FileText className="h-8 w-8 text-[#2563eb]" />
          </div>
          <h1 className="text-3xl font-bold text-white">Dashboard is a Pro feature</h1>
          <p className="text-[#7a9cc4]">
            Upgrade to Pro to save reports, view history, and download as .txt files.
          </p>
          <Link href="/pricing">
            <button className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
              Upgrade to Pro — £150/month
            </button>
          </Link>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#01050f]">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white">Your Reports</h1>
            <p className="text-[#7a9cc4] mt-1">{reports.length} report{reports.length !== 1 ? 's' : ''} generated</p>
          </div>
          <Link href="/generate">
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
              <Plus className="h-4 w-4" /> New Report
            </button>
          </Link>
        </div>

        {/* Pro badge */}
        <div className="mb-8 flex items-center gap-3 rounded-xl border border-[#2563eb]/20 bg-[#0f2a5c]/30 p-4">
          <span className="px-2.5 py-1 rounded-full bg-[#2563eb] text-white text-xs font-semibold">Pro</span>
          <p className="text-sm text-[#7a9cc4]">
            You have unlimited report generation, full downloads, and full access to all AI models.
          </p>
          <Link href="#" className="ml-auto shrink-0 text-sm text-[#2563eb] hover:text-white transition-colors">
            Manage subscription
          </Link>
        </div>

        {/* Reports list */}
        {reports.length === 0 ? (
          <div className="text-center py-24 rounded-2xl border border-[#0f2040] bg-[#050d1f]">
            <FileText className="h-12 w-12 text-[#3d5a7a] mx-auto mb-4" />
            <p className="text-white font-medium">No reports yet</p>
            <p className="text-[#7a9cc4] text-sm mt-1">Generate your first report to see it here.</p>
            <Link href="/generate">
              <button className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-sm hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
                Generate a report
              </button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((report) => (
              <div
                key={report.id}
                className="rounded-xl border border-[#0f2040] bg-[#050d1f] p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:border-[#2563eb]/30 transition-colors duration-200"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0f2a5c] border border-[#2563eb]/20 text-[#93c5fd] text-xs font-medium">
                      {report.subject}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-[#0f2040] bg-[#0a1628] text-[#3d5a7a] text-xs font-mono">
                      {report.model_used}
                    </span>
                  </div>
                  <p className="font-semibold text-white truncate">{report.title}</p>
                  <p className="text-sm text-[#3d5a7a] mt-0.5">
                    {new Date(report.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <a href={`/api/download/${report.id}`}>
                    <Button variant="outline" size="sm" className="gap-1.5 border-[#0f2040] bg-[#0a1628] text-[#7a9cc4] hover:text-white hover:border-[#2563eb]/50">
                      <Download className="h-3.5 w-3.5" /> .txt
                    </Button>
                  </a>
                  <Link href={`/report/${report.id}`}>
                    <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563eb] text-white text-sm font-medium hover:bg-[#1d4ed8] transition-colors duration-200">
                      <ExternalLink className="h-3.5 w-3.5" /> View
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
