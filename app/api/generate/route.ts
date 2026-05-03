import { NextRequest, NextResponse } from 'next/server'
import { SYSTEM_PROMPT, buildUserPrompt, ReportFormData } from '@/lib/prompts'
import { MODELS } from '@/lib/models'

// Token limit for free tier before cutoff (approx 1200 tokens ≈ 900 words)
const FREE_TIER_TOKEN_LIMIT = 1200

export async function POST(req: NextRequest) {
  try {
    const formData: ReportFormData = await req.json()
    const model = MODELS.find((m) => m.id === formData.modelId)
    if (!model) {
      return NextResponse.json({ error: 'Invalid model' }, { status: 400 })
    }

    // TODO: Get real user plan from Supabase via Clerk auth
    const userPlan: 'free' | 'pro' = 'free'
    const userPrompt = buildUserPrompt(formData)

    // TODO: Save report record to Supabase before streaming, get reportId back
    const reportId = `report_${Date.now()}`

    let content = ''

    if (model.provider === 'anthropic') {
      content = await generateAnthropic(model.id, userPrompt, userPlan)
    } else if (model.provider === 'openai') {
      content = await generateOpenAI(model.id, userPrompt, userPlan)
    } else if (model.provider === 'deepseek') {
      content = await generateDeepSeek(model.id, userPrompt, userPlan)
    } else if (model.provider === 'google') {
      content = await generateGoogle(model.id, userPrompt, userPlan)
    } else if (model.provider === 'xai') {
      content = await generateXAI(model.id, userPrompt, userPlan)
    } else if (model.provider === 'mistral') {
      content = await generateMistral(model.id, userPrompt, userPlan)
    }

    const isPartial = userPlan === 'free'

    // TODO: Save content + is_partial to Supabase report record

    return NextResponse.json({ reportId, content, isPartial })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json({ error: 'Generation failed' }, { status: 500 })
  }
}

async function generateAnthropic(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const Anthropic = (await import('@anthropic-ai/sdk')).default
  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

  const message = await client.messages.create({
    model: modelId,
    max_tokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userPrompt }],
    stream: false,
  })
  const block = message.content[0]
  return block.type === 'text' ? block.text : ''
}

async function generateOpenAI(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const OpenAI = (await import('openai')).default
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! })

  const completion = await client.chat.completions.create({
    model: modelId,
    max_tokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
  })

  return completion.choices[0]?.message?.content ?? ''
}

async function generateDeepSeek(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const OpenAI = (await import('openai')).default
  const client = new OpenAI({
    apiKey: process.env.DEEPSEEK_API_KEY!,
    baseURL: 'https://api.deepseek.com',
  })

  const completion = await client.chat.completions.create({
    model: modelId,
    max_tokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
  })

  return completion.choices[0]?.message?.content ?? ''
}

async function generateGoogle(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const { GoogleGenerativeAI } = await import('@google/generative-ai')
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_API_KEY!)

  const gemini = genAI.getGenerativeModel({
    model: modelId,
    systemInstruction: SYSTEM_PROMPT,
  })

  const result = await gemini.generateContent({
    contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
    generationConfig: {
      maxOutputTokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    },
  })

  return result.response.text()
}

async function generateXAI(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const OpenAI = (await import('openai')).default
  const client = new OpenAI({
    apiKey: process.env.XAI_API_KEY!,
    baseURL: 'https://api.x.ai/v1',
  })

  const completion = await client.chat.completions.create({
    model: modelId,
    max_tokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
  })

  return completion.choices[0]?.message?.content ?? ''
}

async function generateMistral(modelId: string, userPrompt: string, plan: 'free' | 'pro'): Promise<string> {
  const { Mistral } = await import('@mistralai/mistralai')
  const client = new Mistral({ apiKey: process.env.MISTRAL_API_KEY! })

  const result = await client.chat.complete({
    model: modelId,
    maxTokens: plan === 'pro' ? 8192 : FREE_TIER_TOKEN_LIMIT,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt },
    ],
  })

  const choice = result.choices?.[0]
  if (!choice) return ''
  const content = choice.message?.content
  return typeof content === 'string' ? content : ''
}
