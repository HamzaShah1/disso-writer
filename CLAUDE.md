Build a Next.js 14 app (App Router) called ReportFirst — an AI-powered academic report writing tool. Use the following stack: Clerk for authentication, Supabase for the database, Stripe for subscriptions, Vercel AI SDK for streaming, and Tailwind + shadcn/ui for the UI.

DEPLOYMENT & REPOSITORY

The codebase will live in a private GitHub repository
Hosting is on Vercel, connected directly to the private repo — no repo ever needs to be public
All secrets (Clerk keys, Supabase URL, Stripe secret, Anthropic API key, OpenAI API key, DeepSeek API key, Gemini API key) must be stored as environment variables only — never hardcoded. Store them in .env.local locally and in Vercel's Project Settings → Environment Variables for production
Add a .env.example file listing every required variable with empty values so the repo is self-documenting
The Vercel deployment URL will need to be added to Clerk's allowed redirect URLs, Stripe's webhook endpoint, and Supabase's allowed origins — add a DEPLOYMENT.md file documenting each of these post-deploy steps


SYSTEM PROMPT STORAGE

Create /lib/prompts.ts
Store the full report-writing system prompt as export const SYSTEM_PROMPT = \...`` — the full verbatim text is provided below
Also export a buildUserPrompt(formData: ReportFormData): string function that assembles the structured user message from the intake form answers
Every API route imports from this file — never inline the prompt elsewhere

System prompt — store this verbatim as SYSTEM_PROMPT:
[Paste your full Part A system prompt here — starting "You are an expert academic report writer…" through to the end of the post-processing checks]

AUTH & USERS

Clerk handles all login/signup flows: email/password and Google social login
On first login, create a user record in Supabase via Clerk webhook
User record stores: clerk_id, email, plan (free or pro), reports_generated_this_month, billing_period_start


MULTI-MODEL SUPPORT
Users must be able to select which AI model generates their report. Add a model selector step to the intake form before submission. The selected model is passed to the generation route and determines which API is called.
Support the following models:
ProviderModelDisplay NameAnthropicclaude-opus-4-5Claude Opus 4Anthropicclaude-sonnet-4-5Claude Sonnet 4 (Recommended)OpenAIgpt-4.1GPT-4.1OpenAIgpt-4oGPT-4oDeepSeekdeepseek-chatDeepSeek V3DeepSeekdeepseek-reasonerDeepSeek R1Googlegemini-2.5-proGemini 2.5 ProGooglegemini-2.0-flashGemini 2.0 FlashxAIgrok-3Grok 3Mistralmistral-large-latestMistral Large
Mark Claude Sonnet 4 as the recommended default with a "Recommended" badge.
Implementation:

Create /lib/models.ts exporting a MODELS array with id, provider, displayName, recommended fields
Create /app/api/generate/route.ts as a unified streaming route. Based on model.provider, route to the correct SDK:

Anthropic → use @anthropic-ai/sdk
OpenAI → use openai npm package (DeepSeek uses the same OpenAI-compatible SDK, base URL: https://api.deepseek.com)
Google → use @google/generative-ai
xAI → use OpenAI-compatible SDK (base URL: https://api.x.ai/v1)
Mistral → use @mistralai/mistral-sdk


All models use the same SYSTEM_PROMPT from /lib/prompts.ts
All models stream their response using the Vercel AI SDK's streamText where possible, falling back to native streaming otherwise
Add each provider's API key to .env.example


PLANS & PRICING
Free tier:

All models available on free tier
Stream stops after approximately 1200 tokens regardless of model chosen
After stream stops, render 2–3 blurred fake page placeholders below the real content with a paywall overlay
Paywall overlay text: "Unlock your full report — £150/month" with a Subscribe button
Below the button in small muted text: "90% of our customers only need it for a month and then they cancel their subscription 😊"

Pro tier — £150/month (Stripe):

Full report streamed to completion
Unlimited reports
Access to report history and downloads


REPORT GENERATION — INTAKE FORM
Multi-step form with 5 stages: Batch 1 → Batch 2 → Batch 3 or 4 (conditional) → Model selection → Generate.
Batch 1 — Fundamentals:
Report type, topic/subject area, word limit and exclusions, marking rubric (free text paste), target grade, required sections or flexible, referencing style, design brief or problem statement, exemplar work or marker feedback, output format (plain text for now).
Batch 2 — Content source:
"Do you have your own results, data, or drafts to include — or would you like us to generate a complete top-grade example report?" → Route to Batch 3 or Batch 4.
Batch 3 — Own content:
Existing drafts, planning documents, main results and findings, experiments or analyses, what failed or changed, figure descriptions, raw data for tables, sources to cite, ethics/risk/sustainability data.
Batch 4 — Generated report:
Topic, desired conclusion, specific figures/tables or leave blank, specific arguments or decisions, real sources to cite or AI-chosen.
Model selection step:
Show the model selector grid after Batch 3 or 4. Display each model as a card with provider logo placeholder, display name, and a short one-line description. Claude Sonnet 4 has a "Recommended" badge. User selects one before hitting Generate.

REPORT SAVING

Save to reports table in Supabase: id, user_id, title, subject, model_used, content, is_partial, created_at
Pro users: full dashboard at /dashboard with report list, full view, and .txt download


STRIPE INTEGRATION

Checkout at £150/month recurring
checkout.session.completed webhook → set plan = pro in Supabase
customer.subscription.deleted webhook → set plan = free
"Manage subscription" link for pro users via Stripe billing portal


SAMPLE REPORTS PAGE (/samples)
Public, no login required. Filterable grid by faculty. Each card: subject, faculty, degree type, Download button (points to /public/samples/[filename].txt — create empty placeholder files, user will replace with real reports later). Each card has a "Sample" badge.
FacultySubjectDegreeFilenameArts & HumanitiesEnglish LiteratureBAenglish-literature-ba.txtArts & HumanitiesHistory of ArtBAhistory-of-art-ba.txtMathematical & Physical SciencesMathematicsBScmathematics-bsc.txtMathematical & Physical SciencesPhysics & AstronomyMSciphysics-astronomy-msci.txtEngineering SciencesMechanical EngineeringMEngmechanical-engineering-meng.txtEngineering SciencesElectronic & Electrical EngineeringBEngelectronic-electrical-engineering-beng.txtSocial & Historical SciencesAncient HistoryBAancient-history-ba.txtSocial & Historical SciencesAnthropologyBScanthropology-bsc.txtLife SciencesBiochemistryBScbiochemistry-bsc.txtLife SciencesBiological SciencesBScbiological-sciences-bsc.txtBuilt EnvironmentArchitectureBScarchitecture-bsc.txtBuilt EnvironmentUrban PlanningBScurban-planning-bsc.txtBrain SciencesNeuroscienceBScneuroscience-bsc.txtBrain SciencesPsychologyBScpsychology-bsc.txtMedical SciencesApplied Medical SciencesBScapplied-medical-sciences-bsc.txtPopulation Health SciencesNutrition & DieteticsBScnutrition-dietetics-bsc.txtLawsLawLLBlaw-llb.txtInstitute of EducationEducation StudiesBAeducation-studies-ba.txt

PAGES & ROUTING

/ — Landing page: hero, value prop, how it works (3 steps), pricing section (free vs pro), link to /samples, CTA to sign up
/generate — Intake form (requires Clerk login)
/report/[id] — View a generated report; paywall overlay if is_partial and user is free
/dashboard — Pro users only; saved reports list
/samples — Public sample reports grid
/pricing — Pricing page with Stripe checkout


FILE STRUCTURE TO CREATE
/app
  /api/generate/route.ts       ← unified multi-model streaming route
  /api/webhooks/clerk/route.ts
  /api/webhooks/stripe/route.ts
  /(auth)/sign-in, sign-up
  /generate, /dashboard, /samples, /pricing
  /report/[id]
/lib
  prompts.ts                   ← SYSTEM_PROMPT + buildUserPrompt()
  models.ts                    ← MODELS array
  supabase.ts
  stripe.ts
/public/samples/               ← 18 empty .txt placeholder files
CLAUDE.md                      ← this brief, for Claude Code to auto-read
DEPLOYMENT.md                  ← post-deploy checklist
.env.example                   ← all required env vars, empty values

BUILD ORDER
Scaffold the full project structure and confirm before writing any feature code. Then build in this order:

Clerk auth end-to-end
Supabase schema and user sync webhook
/lib/prompts.ts and /lib/models.ts
Intake form (all batches + model selector)
Unified streaming generation route with all providers
Free-user token cutoff and blurred paywall
Stripe checkout, webhook, and plan gating
Report saving and dashboard
Sample reports page
Landing and pricing pages