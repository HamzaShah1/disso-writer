'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, SkipForward, X } from 'lucide-react'
import ModelSelector from '@/components/model-selector'
import { DEFAULT_MODEL } from '@/lib/models'
import type { ReportFormData } from '@/lib/prompts'

type FormKey = keyof ReportFormData | 'fork'

interface ConvQuestion {
  key: FormKey
  question: string
  hint?: string
  type: 'text' | 'number' | 'textarea' | 'options' | 'fork' | 'rubric'
  options?: string[]
  required?: boolean
  placeholder?: string
}

const REPORT_TYPES = [
  'Dissertation', 'Thesis', 'Final Year Project', 'Lab Report',
  'Literature Review', 'Research Paper', 'Technical Report', 'Essay', 'Other',
]

const TARGET_GRADES = [
  'Highest possible (Distinction / A / HD)',
  'Strong pass (Merit / B / Credit)',
  'Satisfactory pass (Pass / C)',
  'I just need to pass',
]

const REFERENCING_STYLES = ['Harvard', 'APA', 'APA 7th', 'Vancouver', 'Chicago', 'MLA', 'IEEE', 'OSCOLA', 'Other']

const STATUS_MESSAGES = [
  'Analysing your brief…',
  'Reviewing the literature…',
  'Structuring your argument…',
  'Writing your introduction…',
  'Applying academic conventions…',
  'Running post-processing checks…',
  'Almost there…',
]

export default function GeneratePage() {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null)

  const [phase, setPhase] = useState<'questions' | 'model' | 'generating'>('questions')
  const [qIndex, setQIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [form, setForm] = useState<Partial<ReportFormData>>({
    modelId: DEFAULT_MODEL.id,
    outputFormat: 'Plain text',
    contentSource: 'own',
    reportType: 'Dissertation',
  })
  const [statusIdx, setStatusIdx] = useState(0)
  const [statusVisible, setStatusVisible] = useState(true)

  // Rubric tab state
  const [rubricTab, setRubricTab] = useState<'paste' | 'upload'>('paste')
  const [rubricFileName, setRubricFileName] = useState<string | null>(null)

  const docTypeLabel = (form.reportType ?? 'Dissertation').toLowerCase()

  const PRE_FORK: ConvQuestion[] = [
    {
      key: 'reportType',
      question: 'What type of document are you writing?',
      type: 'options',
      options: REPORT_TYPES,
      required: true,
    },
    {
      key: 'subject',
      question: `What is your ${docTypeLabel} about?`,
      type: 'text',
      placeholder: 'e.g. The impact of urbanisation on biodiversity in the UK',
      hint: `The more specific your topic, the more targeted and impressive your ${docTypeLabel} will be.`,
      required: true,
    },
    {
      key: 'wordLimit',
      question: 'What is your word limit?',
      type: 'number',
      placeholder: 'e.g. 10000',
      hint: 'Numbers only. Figures, tables, references, and appendices are usually excluded — check your brief.',
    },
    {
      key: 'targetGrade',
      question: `What grade are you targeting for your ${docTypeLabel}?`,
      type: 'options',
      options: TARGET_GRADES,
      hint: "Select the band that matches your grading system — we'll calibrate the academic standard accordingly.",
    },
    {
      key: 'referencingStyle',
      question: 'Which referencing style do you need?',
      type: 'options',
      options: REFERENCING_STYLES,
    },
    {
      key: 'markingRubric',
      question: 'What are your marking criteria?',
      type: 'rubric',
      required: true,
      placeholder: 'Paste your marking criteria here...',
      hint: 'This is the single biggest factor in hitting the top grade — be as thorough as possible.',
    },
    {
      key: 'requiredSections',
      question: `Which sections must your ${docTypeLabel} include?`,
      type: 'textarea',
      placeholder: 'e.g. Introduction, Methodology, Results, Discussion...',
      hint: 'Optional — leave blank to let the AI decide the structure.',
    },
    {
      key: 'designBrief',
      question: 'Do you have a design brief or problem statement?',
      type: 'textarea',
      placeholder: 'Paste the question or design brief...',
      hint: 'Optional — paste the exact question or brief you have been given.',
    },
  ]

  const FORK_Q: ConvQuestion = {
    key: 'fork',
    question: 'Do you have your own content to include?',
    type: 'fork',
  }

  const OWN_CONTENT_QS: ConvQuestion[] = [
    {
      key: 'resultsAndFindings',
      question: 'What are your main results or findings?',
      hint: 'Your key data, outcomes, or observations — paste in as much detail as possible.',
      type: 'textarea',
      placeholder: 'Describe your main results and findings...',
    },
    {
      key: 'experimentsAndAnalyses',
      question: 'What experiments or analyses did you perform?',
      hint: 'Methods, tools, procedures you used. The more detail, the stronger the output.',
      type: 'textarea',
      placeholder: 'Describe your methods and analyses...',
    },
    {
      key: 'existingDrafts',
      question: 'Do you have any existing drafts to include?',
      hint: 'Optional — paste any sections you have already written.',
      type: 'textarea',
      placeholder: 'Paste your draft text here...',
    },
    {
      key: 'sourcesToCite',
      question: 'Which sources should be cited?',
      hint: 'Optional — author, year, title, one per line.',
      type: 'textarea',
      placeholder: 'e.g. Smith, J. (2021). Thermal dynamics in engineering systems.',
    },
  ]

  const GENERATED_QS: ConvQuestion[] = [
    {
      key: 'topicDetail',
      question: 'Any specific angle or argument to explore?',
      hint: 'Optional — describe the specific angle, argument, or approach you want.',
      type: 'textarea',
      placeholder: 'e.g. Focus on environmental impact of concrete, argue for recycled aggregates...',
    },
    {
      key: 'desiredConclusion',
      question: `What should your ${docTypeLabel} conclude?`,
      hint: 'Optional — leave blank for the AI to decide.',
      type: 'textarea',
      placeholder: 'e.g. The report should conclude that renewable energy alone cannot meet demand...',
    },
    {
      key: 'realSources',
      question: 'Any specific sources to include?',
      hint: 'Optional — leave blank for AI-chosen references.',
      type: 'textarea',
      placeholder: 'Leave blank for AI-chosen references, or list sources here...',
    },
  ]

  const contentSource = form.contentSource ?? 'own'
  const postForkQs = contentSource === 'generated' ? GENERATED_QS : OWN_CONTENT_QS
  const allQuestions: ConvQuestion[] = [...PRE_FORK, FORK_Q, ...postForkQs]
  const totalSteps = allQuestions.length + 1 // +1 for model selection
  const progressPct =
    phase === 'generating'
      ? 100
      : phase === 'model'
      ? ((allQuestions.length + 1) / (totalSteps + 1)) * 100
      : ((qIndex + 1) / (totalSteps + 1)) * 100

  const currentQ = allQuestions[qIndex]
  const currentValue =
    currentQ && currentQ.key !== 'fork'
      ? (form[currentQ.key as keyof ReportFormData] ?? '')
      : ''

  // Cycle status messages during generation
  useEffect(() => {
    if (phase !== 'generating') return
    const interval = setInterval(() => {
      setStatusVisible(false)
      setTimeout(() => {
        setStatusIdx((i) => (i + 1) % STATUS_MESSAGES.length)
        setStatusVisible(true)
      }, 300)
    }, 2500)
    return () => clearInterval(interval)
  }, [phase])

  function set(key: keyof ReportFormData, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const goNext = useCallback(() => {
    if (qIndex < allQuestions.length - 1) {
      setDirection(1)
      setQIndex((i) => i + 1)
    } else {
      setPhase('model')
    }
  }, [qIndex, allQuestions.length])

  const goBack = useCallback(() => {
    if (phase === 'model') {
      setDirection(-1)
      setPhase('questions')
    } else if (qIndex > 0) {
      setDirection(-1)
      setQIndex((i) => i - 1)
    }
  }, [phase, qIndex])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (e.key === 'Escape') { goBack(); return }
      if (e.key === 'Enter' && phase === 'questions' && tag !== 'TEXTAREA') {
        if (currentQ?.type !== 'fork' && currentQ?.type !== 'rubric') {
          if (currentQ?.required && !currentValue) return
          goNext()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goNext, goBack, phase, currentQ, currentValue])

  async function handleGenerate() {
    setPhase('generating')
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.reportId) {
        router.push(`/report/${data.reportId}`)
      }
    } catch {
      alert('Something went wrong. Please try again.')
      setPhase('model')
    }
  }

  const variants = {
    enter: (d: number) => ({ y: d > 0 ? 24 : -24, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (d: number) => ({ y: d > 0 ? -24 : 24, opacity: 0 }),
  }

  if (phase === 'generating') {
    return <GeneratingScreen statusIdx={statusIdx} statusVisible={statusVisible} />
  }

  return (
    <div className="min-h-screen bg-[#01050f] flex flex-col">
      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-[#091830]">
        <motion.div
          className="h-full bg-[#2563eb]"
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </div>

      {/* Back button */}
      {(qIndex > 0 || phase === 'model') && (
        <button
          onClick={goBack}
          className="fixed top-6 left-6 z-40 w-9 h-9 rounded-full border border-[#0f2040] bg-[#050d1f] flex items-center justify-center text-[#7a9cc4] hover:text-white hover:border-[#2563eb]/50 transition-all duration-200"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
      )}

      <div className="flex-1 flex flex-col items-center justify-center px-4 py-20">
        {phase === 'questions' && currentQ && (
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={qIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full max-w-2xl"
            >
              {/* Step indicator */}
              <p className="text-xs text-[#3d5a7a] text-center mb-8 uppercase tracking-widest font-medium">
                {qIndex + 1} / {allQuestions.length}
              </p>

              {/* Question */}
              <h2 className="text-2xl sm:text-3xl font-semibold text-white text-center mb-2">
                {currentQ.question}
              </h2>
              {currentQ.hint && (
                <p className="text-sm text-[#3d5a7a] text-center mb-8">{currentQ.hint}</p>
              )}
              {!currentQ.hint && <div className="mb-8" />}

              {/* text input */}
              {currentQ.type === 'text' && (
                <div className="space-y-4">
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    autoFocus
                    type="text"
                    value={String(currentValue)}
                    onChange={(e) => set(currentQ.key as keyof ReportFormData, e.target.value)}
                    placeholder={currentQ.placeholder}
                    className="w-full bg-transparent border-b-2 border-[#0f2040] focus:border-[#2563eb] outline-none text-white text-xl py-3 placeholder:text-[#3d5a7a] transition-colors duration-200"
                  />
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#3d5a7a]">Press Enter to continue</p>
                    <button
                      onClick={goNext}
                      disabled={currentQ.required ? !currentValue : false}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* number input */}
              {currentQ.type === 'number' && (
                <div className="space-y-4">
                  <input
                    ref={inputRef as React.RefObject<HTMLInputElement>}
                    autoFocus
                    type="number"
                    min={500}
                    max={100000}
                    value={String(currentValue)}
                    onChange={(e) => set(currentQ.key as keyof ReportFormData, e.target.value)}
                    placeholder={currentQ.placeholder}
                    className="w-full bg-transparent border-b-2 border-[#0f2040] focus:border-[#2563eb] outline-none text-white text-xl py-3 placeholder:text-[#3d5a7a] transition-colors duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <div className="flex items-center justify-between gap-3">
                    {!currentQ.required && (
                      <button
                        onClick={goNext}
                        className="flex items-center gap-1.5 text-sm text-[#3d5a7a] hover:text-white transition-colors duration-200"
                      >
                        <SkipForward className="h-3.5 w-3.5" /> Skip
                      </button>
                    )}
                    {currentQ.required && <div />}
                    <button
                      onClick={goNext}
                      disabled={currentQ.required ? !currentValue : false}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* textarea */}
              {currentQ.type === 'textarea' && (
                <div className="space-y-4">
                  <textarea
                    ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                    autoFocus
                    rows={6}
                    value={String(currentValue)}
                    onChange={(e) => set(currentQ.key as keyof ReportFormData, e.target.value)}
                    placeholder={currentQ.placeholder}
                    className="w-full bg-[#050d1f] border border-[#0f2040] focus:border-[#2563eb] rounded-xl outline-none text-white text-sm px-4 py-3 placeholder:text-[#3d5a7a] resize-none transition-colors duration-200 leading-relaxed"
                  />
                  <div className="flex items-center justify-between gap-3">
                    {!currentQ.required && (
                      <button
                        onClick={goNext}
                        className="flex items-center gap-1.5 text-sm text-[#3d5a7a] hover:text-white transition-colors duration-200"
                      >
                        <SkipForward className="h-3.5 w-3.5" /> Skip
                      </button>
                    )}
                    {currentQ.required && <div />}
                    <button
                      onClick={goNext}
                      disabled={currentQ.required ? !currentValue : false}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* rubric — tabbed paste / upload */}
              {currentQ.type === 'rubric' && (
                <div className="space-y-4">
                  {/* Tabs */}
                  <div className="flex gap-1 p-1 rounded-xl bg-[#050d1f] border border-[#0f2040] w-fit">
                    {(['paste', 'upload'] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setRubricTab(tab)}
                        className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                          rubricTab === tab
                            ? 'bg-[#0a1628] border border-[#0f2040] text-white'
                            : 'text-[#3d5a7a] hover:text-white'
                        }`}
                      >
                        {tab === 'paste' ? 'Paste rubric' : 'Upload file'}
                      </button>
                    ))}
                  </div>

                  {rubricTab === 'paste' ? (
                    <textarea
                      autoFocus
                      rows={7}
                      value={String(currentValue)}
                      onChange={(e) => set(currentQ.key as keyof ReportFormData, e.target.value)}
                      placeholder={currentQ.placeholder}
                      className="w-full bg-[#050d1f] border border-[#0f2040] focus:border-[#2563eb] rounded-xl outline-none text-white text-sm px-4 py-3 placeholder:text-[#3d5a7a] resize-none transition-colors duration-200 leading-relaxed"
                    />
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#0f2040] bg-[#050d1f] p-8 text-center">
                      {rubricFileName ? (
                        <div className="flex items-center justify-center gap-3">
                          <span className="text-sm text-white font-medium">{rubricFileName}</span>
                          <button
                            onClick={() => {
                              setRubricFileName(null)
                              set(currentQ.key as keyof ReportFormData, '')
                            }}
                            className="text-[#3d5a7a] hover:text-white transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <label className="cursor-pointer">
                          <span className="text-sm text-[#7a9cc4]">
                            Drop a file here or{' '}
                            <span className="text-[#2563eb] hover:underline">browse</span>
                          </span>
                          <p className="text-xs text-[#3d5a7a] mt-1">Accepts .pdf, .docx, .txt, .png, .jpg</p>
                          <input
                            type="file"
                            accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (file) {
                                setRubricFileName(file.name)
                                set(currentQ.key as keyof ReportFormData, `[Uploaded file: ${file.name}]`)
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-end">
                    <button
                      onClick={goNext}
                      disabled={!currentValue}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563eb] text-white text-sm font-medium hover:bg-[#1d4ed8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
                    >
                      Continue <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* options */}
              {currentQ.type === 'options' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2 justify-center">
                    {currentQ.options?.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          set(currentQ.key as keyof ReportFormData, opt)
                          setTimeout(goNext, 150)
                        }}
                        className={`px-4 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 ${
                          currentValue === opt
                            ? 'border-white bg-white text-black'
                            : 'border-[#0f2040] bg-[#050d1f] text-[#7a9cc4] hover:border-white/30 hover:text-white'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {!currentQ.required && (
                    <div className="text-center">
                      <button
                        onClick={goNext}
                        className="text-sm text-[#3d5a7a] hover:text-white transition-colors duration-200 flex items-center gap-1.5 mx-auto"
                      >
                        <SkipForward className="h-3.5 w-3.5" /> Skip
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* fork */}
              {currentQ.type === 'fork' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => {
                      set('contentSource', 'own')
                      setDirection(1)
                      setQIndex((i) => i + 1)
                    }}
                    className="group rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 text-left hover:border-[#2563eb]/50 hover:bg-[#0a1628] transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0a1628] border border-[#0f2040] flex items-center justify-center mb-5 group-hover:border-[#2563eb]/50 transition-colors">
                      <span className="text-lg">📄</span>
                    </div>
                    <p className="font-bold text-white text-lg mb-2">I have my own content</p>
                    <p className="text-sm text-[#7a9cc4] leading-relaxed">
                      You have drafts, lab results, data, or planning notes. We&apos;ll weave these into a polished {docTypeLabel}.
                    </p>
                  </button>

                  <button
                    onClick={() => {
                      set('contentSource', 'generated')
                      setDirection(1)
                      setQIndex((i) => i + 1)
                    }}
                    className="group rounded-2xl border border-[#0f2040] bg-[#050d1f] p-8 text-left hover:border-[#2563eb]/50 hover:bg-[#0a1628] transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#0a1628] border border-[#0f2040] flex items-center justify-center mb-5 group-hover:border-[#2563eb]/50 transition-colors">
                      <span className="text-lg">✨</span>
                    </div>
                    <p className="font-bold text-white text-lg mb-2">Generate a complete example</p>
                    <p className="text-sm text-[#7a9cc4] leading-relaxed">
                      You want a top-grade example {docTypeLabel} for reference. We&apos;ll generate all content from scratch based on your brief.
                    </p>
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}

        {phase === 'model' && (
          <AnimatePresence mode="wait">
            <motion.div
              key="model"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="w-full max-w-5xl"
            >
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white">Choose your AI model</h2>
                <p className="mt-2 text-[#7a9cc4]">All models use the same expert writing system. Choose based on your preference.</p>
              </div>

              <ModelSelector
                value={form.modelId ?? DEFAULT_MODEL.id}
                onChange={(id) => set('modelId', id)}
              />

              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-sm text-amber-400/80 text-center max-w-lg">
                  <strong>Free tier:</strong> Report preview shows the first ~800 words. Subscribe to Pro for the full report.
                </div>
                <button
                  onClick={handleGenerate}
                  className="px-10 py-4 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] text-white font-semibold text-base hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all duration-200 flex items-center gap-2"
                >
                  <span>⚡</span> Generate {form.reportType ?? 'Report'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  )
}

function GeneratingScreen({ statusIdx, statusVisible }: { statusIdx: number; statusVisible: boolean }) {
  return (
    <div className="min-h-screen bg-[#01050f] flex flex-col items-center justify-center px-4">
      {/* Animated SVG ring */}
      <div className="relative w-32 h-32 mb-8">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="54" fill="none" stroke="#0f2040" strokeWidth="6" />
          <circle
            cx="64" cy="64" r="54"
            fill="none"
            stroke="#2563eb"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="339.3"
            strokeDashoffset="84.8"
            className="animate-spin-slow origin-center"
            style={{ transformOrigin: '64px 64px' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl">📄</span>
        </div>
      </div>

      {/* Status message */}
      <div className="h-8 flex items-center justify-center mb-4">
        <AnimatePresence mode="wait">
          {statusVisible && (
            <motion.p
              key={statusIdx}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-[#7a9cc4] text-base font-medium"
            >
              {STATUS_MESSAGES[statusIdx]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <p className="text-[#3d5a7a] text-sm mb-8">This usually takes 30–90 seconds. Don&apos;t close this tab.</p>

      {/* Indeterminate progress bar */}
      <div className="w-64 h-0.5 bg-[#0f2040] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#2563eb] rounded-full w-1/3"
          style={{ animation: 'progressIndeterminate 1.5s ease-in-out infinite' }}
        />
      </div>
    </div>
  )
}
