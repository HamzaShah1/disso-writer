'use client'

import { motion } from 'framer-motion'
import { MODELS, Model } from '@/lib/models'

const PROVIDER_WORDMARKS: Record<string, React.ReactNode> = {
  anthropic: <span className="text-sm font-bold text-white tracking-wide">Anthropic</span>,
  openai: <span className="text-sm font-bold text-white tracking-wide">OpenAI</span>,
  deepseek: <span className="text-sm font-bold tracking-wide" style={{ color: '#4D6BFE' }}>DeepSeek</span>,
  google: (
    <span className="text-sm font-bold tracking-wide bg-gradient-to-r from-blue-400 via-red-400 to-yellow-400 bg-clip-text text-transparent">
      Google
    </span>
  ),
  xai: <span className="text-sm font-bold text-white tracking-wide">xAI</span>,
  mistral: <span className="text-sm font-bold text-orange-400 tracking-wide">Mistral</span>,
}

interface ModelSelectorProps {
  value: string
  onChange: (modelId: string) => void
}

export default function ModelSelector({ value, onChange }: ModelSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
      {MODELS.map((model: Model) => {
        const isSelected = value === model.id
        return (
          <motion.button
            key={model.id}
            type="button"
            onClick={() => onChange(model.id)}
            whileHover={{ scale: isSelected ? 1.03 : 1.02 }}
            whileTap={{ scale: 0.98 }}
            animate={{ scale: isSelected ? 1.03 : 1 }}
            transition={{ duration: 0.15 }}
            className={`relative text-left rounded-2xl border p-5 transition-all duration-200 ${
              isSelected
                ? 'border-white bg-[#0a1628] shadow-[0_0_20px_rgba(255,255,255,0.08)]'
                : 'border-[#0f2040] bg-[#050d1f] hover:border-white/30 hover:bg-[#0a1628]'
            }`}
          >
            {/* Recommended badge */}
            {model.recommended && (
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#1e3a8a] text-[#93c5fd] text-[10px] font-semibold">
                ⭐ Recommended
              </span>
            )}

            {/* Selected checkmark */}
            {isSelected && !model.recommended && (
              <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                <svg className="w-3 h-3 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
            {isSelected && model.recommended && (
              <div className="absolute top-3 left-3 w-4 h-4 rounded-full bg-white flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}

            {/* Provider wordmark */}
            <div className="mb-3 mt-1">
              {PROVIDER_WORDMARKS[model.provider]}
            </div>

            {/* Model name */}
            <p className="text-sm font-semibold text-white leading-tight mb-1 pr-2">
              {model.displayName}
            </p>

            {/* Description */}
            <p className="text-xs text-[#7a9cc4] leading-snug">{model.description}</p>
          </motion.button>
        )
      })}
    </div>
  )
}
