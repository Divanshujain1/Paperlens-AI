# 🧠 PaperLens AI

> **Transform any research paper into a beautiful, beginner-friendly visual explanation — powered by Google Gemini AI.**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Divanshujain1/Paperlens-AI)

---

## ✨ Features

- 📄 **3 Input Modes** — Paste text, upload a PDF, or drop a URL (arXiv, alphaXiv, bioRxiv, Semantic Scholar)
- 🧠 **AI Analysis** — Google Gemini via OpenRouter extracts key concepts, math, and structure
- 🗺️ **Interactive Mind Maps** — React Flow-powered concept graphs you can drag & zoom
- 📐 **Math Made Simple** — Every equation explained symbol-by-symbol in plain English
- 🃏 **Learning Flashcards** — 5 Q&A cards to cement your understanding
- 📊 **Dashboard & History** — Track all your analyzed papers with real-time status updates
- 🔐 **Auth** — Secure signup/login with JWT sessions

---

## 🚀 Quick Deploy

See [DEPLOY.md](./DEPLOY.md) for the full step-by-step Vercel deployment guide.

---

## 🛠️ Local Development

### 1. Clone the repository
```bash
git clone https://github.com/Divanshujain1/Paperlens-AI.git
cd Paperlens-AI
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment variables
```bash
cp .env.example .env
```
Fill in your `.env`:
```env
DATABASE_URL="postgresql://..."
OPENROUTER_API_KEY="sk-or-v1-..."
```

### 4. Set up the database
```bash
npx prisma migrate dev
```

### 5. Start the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Tech Stack

| | Technology |
|---|---|
| **Framework** | Next.js 15 (App Router) |
| **Database** | PostgreSQL (Neon) + Prisma |
| **AI** | Google Gemini 2.0 Flash via OpenRouter |
| **UI** | Tailwind CSS + shadcn/ui |
| **Animations** | Framer Motion |
| **Mind Maps** | React Flow |
| **Auth** | Custom JWT + bcryptjs |
| **Deployment** | Vercel |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Home / Analysis input
│   ├── dashboard/            # Paper history
│   ├── result/[id]/          # Analysis result page
│   ├── about/                # About page
│   ├── how-it-works/         # How It Works page
│   ├── login/ signup/        # Auth pages
│   └── api/
│       ├── analyze/          # POST: create job, GET: poll status
│       ├── papers/           # GET: user's paper history
│       └── auth/             # signup / login / session / logout
├── lib/
│   ├── ai.ts                 # OpenRouter AI integration
│   ├── jobProcessor.ts       # Background job runner (URL/PDF/text)
│   ├── auth.ts               # Session management
│   └── prisma.ts             # Prisma client
└── components/               # shadcn/ui components
```

---

## 📄 License

MIT — Built by [Divanshu Gokharu](mailto:divanshugokharu10222@gmail.com)
