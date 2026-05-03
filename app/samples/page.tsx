'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import { Download } from 'lucide-react'
import Link from 'next/link'

const SAMPLES = [
  { faculty: 'Arts & Humanities', subject: 'English Literature', degree: 'BA', filename: 'english-literature-ba.txt' },
  { faculty: 'Arts & Humanities', subject: 'History of Art', degree: 'BA', filename: 'history-of-art-ba.txt' },
  { faculty: 'Mathematical & Physical Sciences', subject: 'Mathematics', degree: 'BSc', filename: 'mathematics-bsc.txt' },
  { faculty: 'Mathematical & Physical Sciences', subject: 'Physics & Astronomy', degree: 'MSci', filename: 'physics-astronomy-msci.txt' },
  { faculty: 'Engineering Sciences', subject: 'Mechanical Engineering', degree: 'MEng', filename: 'mechanical-engineering-meng.txt' },
  { faculty: 'Engineering Sciences', subject: 'Electronic & Electrical Engineering', degree: 'BEng', filename: 'electronic-electrical-engineering-beng.txt' },
  { faculty: 'Social & Historical Sciences', subject: 'Ancient History', degree: 'BA', filename: 'ancient-history-ba.txt' },
  { faculty: 'Social & Historical Sciences', subject: 'Anthropology', degree: 'BSc', filename: 'anthropology-bsc.txt' },
  { faculty: 'Life Sciences', subject: 'Biochemistry', degree: 'BSc', filename: 'biochemistry-bsc.txt' },
  { faculty: 'Life Sciences', subject: 'Biological Sciences', degree: 'BSc', filename: 'biological-sciences-bsc.txt' },
  { faculty: 'Built Environment', subject: 'Architecture', degree: 'BSc', filename: 'architecture-bsc.txt' },
  { faculty: 'Built Environment', subject: 'Urban Planning', degree: 'BSc', filename: 'urban-planning-bsc.txt' },
  { faculty: 'Brain Sciences', subject: 'Neuroscience', degree: 'BSc', filename: 'neuroscience-bsc.txt' },
  { faculty: 'Brain Sciences', subject: 'Psychology', degree: 'BSc', filename: 'psychology-bsc.txt' },
  { faculty: 'Medical Sciences', subject: 'Applied Medical Sciences', degree: 'BSc', filename: 'applied-medical-sciences-bsc.txt' },
  { faculty: 'Population Health Sciences', subject: 'Nutrition & Dietetics', degree: 'BSc', filename: 'nutrition-dietetics-bsc.txt' },
  { faculty: 'Laws', subject: 'Law', degree: 'LLB', filename: 'law-llb.txt' },
  { faculty: 'Institute of Education', subject: 'Education Studies', degree: 'BA', filename: 'education-studies-ba.txt' },
]

const FACULTIES = ['All', ...Array.from(new Set(SAMPLES.map((s) => s.faculty)))]

export default function SamplesPage() {
  const [selected, setSelected] = useState('All')

  const filtered = selected === 'All' ? SAMPLES : SAMPLES.filter((s) => s.faculty === selected)

  return (
    <div className="min-h-screen bg-[#01050f]">
      <Navbar />

      <main className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold text-white">Sample Reports Across 100+ Subjects</h1>
            <p className="mt-3 text-[#7a9cc4] max-w-xl mx-auto">
              Browse real DissoWriter outputs — free to view and download. No account needed.
            </p>
          </div>

          {/* Faculty filter pills */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {FACULTIES.map((f) => (
              <button
                key={f}
                onClick={() => setSelected(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                  selected === f
                    ? 'border-[#2563eb] bg-[#0f2a5c] text-white'
                    : 'border-[#0f2040] bg-[#050d1f] text-[#7a9cc4] hover:border-[#2563eb]/50 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((sample) => (
              <div
                key={sample.filename}
                className="rounded-xl border border-[#0f2040] bg-[#050d1f] p-5 flex flex-col gap-4 hover:border-[#2563eb]/30 transition-colors duration-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-white">{sample.subject}</p>
                    <p className="text-sm text-[#3d5a7a] mt-0.5">{sample.faculty}</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full border border-[#0f2040] bg-[#0a1628] text-[#3d5a7a] text-xs font-medium">
                    Sample
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-[#0f2040] bg-[#0a1628] text-[#7a9cc4]">
                    {sample.faculty}
                  </span>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-[#0f2040] bg-[#0a1628] text-[#7a9cc4]">
                    {sample.degree}
                  </span>
                </div>

                <a href={`/samples/${sample.filename}`} download>
                  <button className="w-full py-2 rounded-lg border border-[#0f2040] bg-[#0a1628] text-[#7a9cc4] text-sm font-medium hover:border-[#2563eb]/50 hover:text-white transition-all duration-200 flex items-center justify-center gap-2">
                    <Download className="h-3.5 w-3.5" />
                    Download sample
                  </button>
                </a>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-[#3d5a7a] py-16">No samples found for this faculty.</p>
          )}

          {/* CTA */}
          <div className="mt-16 text-center rounded-2xl border border-[#0f2040] bg-[#050d1f] p-12"
            style={{ background: 'linear-gradient(135deg, #050d1f 0%, #0a1628 100%)' }}
          >
            <h2 className="text-2xl font-bold text-white">Ready to write your own?</h2>
            <p className="mt-2 text-[#7a9cc4]">These samples show what DissoWriter can produce. Generate yours in minutes.</p>
            <Link href="/sign-up">
              <button className="mt-6 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all duration-200">
                Generate my report
              </button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
