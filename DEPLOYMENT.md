# Deployment Checklist

## 1. Vercel Setup

1. Push the repo to a private GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project → Import the repo
3. Framework preset: **Next.js** (auto-detected)
4. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**
5. Deploy

---

## 2. Clerk Setup

After deploying, add your Vercel production URL to Clerk:

1. Go to [Clerk Dashboard](https://dashboard.clerk.com) → Your App → **Domains**
2. Add your Vercel URL (e.g. `https://reportfirst.vercel.app`) as a production domain
3. Under **Redirects**, ensure these are set:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in: `/generate`
   - After sign-up: `/generate`
4. Enable **Google social login** under **Social Connections**
5. Create a **Webhook** endpoint:
   - URL: `https://your-vercel-url.vercel.app/api/webhooks/clerk`
   - Events: `user.created`
   - Copy the **Signing Secret** → add as `CLERK_WEBHOOK_SECRET` in Vercel env vars

---

## 3. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. Add your Vercel URL to **Authentication → URL Configuration → Allowed Origins**
3. Run the following SQL in the **SQL Editor** to create tables:

```sql
-- Users table
create table users (
  id uuid primary key default gen_random_uuid(),
  clerk_id text unique not null,
  email text not null,
  plan text not null default 'free',
  reports_generated_this_month integer not null default 0,
  billing_period_start timestamptz,
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

-- Reports table
create table reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  title text not null,
  subject text not null,
  model_used text not null,
  content text not null,
  is_partial boolean not null default false,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table users enable row level security;
alter table reports enable row level security;
```

4. Copy **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
5. Copy **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Copy **service_role key** (Settings → API) → `SUPABASE_SERVICE_ROLE_KEY`

---

## 4. Stripe Setup

1. Create a product in [Stripe Dashboard](https://dashboard.stripe.com) → Products:
   - Name: `ReportFirst Pro`
   - Price: `£150.00` recurring monthly
   - Copy the **Price ID** (starts with `price_...`) → `STRIPE_PRICE_ID`
2. Add a **Webhook** endpoint:
   - URL: `https://your-vercel-url.vercel.app/api/webhooks/stripe`
   - Events to listen for:
     - `checkout.session.completed`
     - `customer.subscription.deleted`
   - Copy **Signing Secret** → `STRIPE_WEBHOOK_SECRET`
3. Copy your **Secret key** → `STRIPE_SECRET_KEY`
4. Copy your **Publishable key** → `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

---

## 5. AI Provider Keys

Add each key to Vercel env vars:

| Variable | Where to get it |
|---|---|
| `ANTHROPIC_API_KEY` | console.anthropic.com |
| `OPENAI_API_KEY` | platform.openai.com |
| `DEEPSEEK_API_KEY` | platform.deepseek.com |
| `GOOGLE_AI_API_KEY` | aistudio.google.com |
| `XAI_API_KEY` | console.x.ai |
| `MISTRAL_API_KEY` | console.mistral.ai |

---

## 6. Final checks

- [ ] All env vars added to Vercel
- [ ] Clerk domain + webhook configured
- [ ] Supabase tables created, origins allowed
- [ ] Stripe product, price, and webhook configured
- [ ] AI provider keys added
- [ ] Test sign-up flow end-to-end
- [ ] Test report generation with at least one model
- [ ] Test Stripe checkout with a test card
