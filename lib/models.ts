export type Provider = 'anthropic' | 'openai' | 'deepseek' | 'google' | 'xai' | 'mistral'

export interface Model {
  id: string
  provider: Provider
  displayName: string
  description: string
  recommended?: boolean
}

export const MODELS: Model[] = [
  {
    id: 'claude-sonnet-4-5',
    provider: 'anthropic',
    displayName: 'Claude Sonnet 4',
    description: 'Best balance of intelligence and speed for academic writing',
    recommended: true,
  },
  {
    id: 'claude-opus-4-5',
    provider: 'anthropic',
    displayName: 'Claude Opus 4',
    description: 'Most powerful Claude model for complex, detailed reports',
  },
  {
    id: 'gpt-4.1',
    provider: 'openai',
    displayName: 'GPT-4.1',
    description: 'OpenAI flagship model with strong academic reasoning',
  },
  {
    id: 'gpt-4o',
    provider: 'openai',
    displayName: 'GPT-4o',
    description: 'Fast multimodal model from OpenAI',
  },
  {
    id: 'deepseek-chat',
    provider: 'deepseek',
    displayName: 'DeepSeek V3',
    description: 'High-performance model with strong analytical capabilities',
  },
  {
    id: 'deepseek-reasoner',
    provider: 'deepseek',
    displayName: 'DeepSeek R1',
    description: 'Reasoning-focused model ideal for technical reports',
  },
  {
    id: 'gemini-2.5-pro',
    provider: 'google',
    displayName: 'Gemini 2.5 Pro',
    description: "Google's most capable model with extended context",
  },
  {
    id: 'gemini-2.0-flash',
    provider: 'google',
    displayName: 'Gemini 2.0 Flash',
    description: 'Fast and efficient with excellent writing quality',
  },
  {
    id: 'grok-3',
    provider: 'xai',
    displayName: 'Grok 3',
    description: "xAI's latest model with strong reasoning abilities",
  },
  {
    id: 'mistral-large-latest',
    provider: 'mistral',
    displayName: 'Mistral Large',
    description: 'European AI with strong multilingual and academic support',
  },
]

export const DEFAULT_MODEL = MODELS.find((m) => m.recommended)!
