# 🚀 PaperLens AI — Deployment Guide (Vercel)

## Overview

PaperLens AI is a Next.js 15 app with a PostgreSQL database (Neon) and OpenRouter AI integration. The easiest and **free** way to deploy is via **Vercel**.

---

## Prerequisites

Before deploying, make sure you have:
- ✅ A [Vercel account](https://vercel.com) (free)
- ✅ A [Neon database](https://neon.tech) (free tier) — your `DATABASE_URL`
- ✅ An [OpenRouter API key](https://openrouter.ai/keys) — your `OPENROUTER_API_KEY`
- ✅ This repo pushed to GitHub

---

## Step 1: Push to GitHub

Your code should already be on GitHub at:  
`https://github.com/Divanshujain1/Paperlens-AI`

If you need to push again:
```bash
git add .
git commit -m "feat: complete PaperLens AI app"
git push origin main
```

> ⚠️ **Never push your `.env` file** — it is already in `.gitignore`.

---

## Step 2: Deploy on Vercel

1. Go to **[vercel.com/new](https://vercel.com/new)**
2. Click **"Import Git Repository"**
3. Select your `Paperlens-AI` repository
4. Vercel auto-detects it as a **Next.js** project — click **Deploy**

---

## Step 3: Set Environment Variables

After the first deploy (it will fail — that's okay), go to:

**Vercel Dashboard → Your Project → Settings → Environment Variables**

Add these **two** variables:

| Variable Name | Value |
|---|---|
| `DATABASE_URL` | Your Neon PostgreSQL connection string |
| `OPENROUTER_API_KEY` | Your OpenRouter API key (`sk-or-v1-...`) |

Then go to **Deployments → Redeploy** to apply them.

---

## Step 4: Run Database Migrations

After your first successful deploy, run the Prisma migration against your production Neon database.

In your **local terminal**:
```bash
# Make sure your .env has the production DATABASE_URL
npx prisma migrate deploy
```

Or use the **Vercel CLI**:
```bash
npm i -g vercel
vercel env pull
npx prisma migrate deploy
```

---

## Step 5: Verify Deployment

Visit your Vercel URL (e.g., `https://paperlens-ai.vercel.app`) and:
- [ ] Home page loads ✅
- [ ] Sign up / Login works ✅
- [ ] Submit a paper for analysis ✅
- [ ] Result page shows AI-generated analysis ✅
- [ ] Dashboard shows paper history ✅

---

## Environment Variables Reference

```env
# PostgreSQL database (Neon free tier recommended)
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"

# OpenRouter API (get key from https://openrouter.ai/keys)
OPENROUTER_API_KEY="sk-or-v1-..."
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Database | PostgreSQL via Neon |
| ORM | Prisma 7 |
| AI | Google Gemini via OpenRouter |
| Auth | JWT (custom, bcrypt) |
| Styling | Tailwind CSS + shadcn/ui |
| Animations | Framer Motion |
| Mind Maps | React Flow |
| Deployment | Vercel (free tier) |

---

## Troubleshooting

### "Analysis failed" error
- Check that `OPENROUTER_API_KEY` is set correctly in Vercel env vars
- Verify the key works at [openrouter.ai/keys](https://openrouter.ai/keys)

### Database connection errors
- Ensure `DATABASE_URL` uses `?sslmode=require` at the end
- Run `npx prisma migrate deploy` to ensure tables exist

### Build fails on Vercel
- Check Vercel build logs for TypeScript errors
- Ensure `npm run build` passes locally first

---

## Free Tier Limits

| Service | Free Limit |
|---|---|
| Vercel | 100GB bandwidth/mo, unlimited deploys |
| Neon | 0.5 GB storage, 190 compute hours/mo |
| OpenRouter | Pay-per-use, ~$0.001 per analysis |

---

*Built by Divanshu Gokharu — PaperLens AI*
