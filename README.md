<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Prisma-7-2D3748?style=for-the-badge&logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/AI-Gemini%202.0%20Flash-FF6F00?style=for-the-badge&logo=google&logoColor=white" alt="Gemini" />
  <img src="https://img.shields.io/badge/Deployed-Vercel-000?style=for-the-badge&logo=vercel" alt="Vercel" />
</p>

<h1 align="center">🔬 PaperLens AI</h1>

<p align="center">
  <strong>Turn any research paper into a visual, interactive, beginner-friendly breakdown — in under 30 seconds.</strong>
</p>

<p align="center">
  <a href="#-live-demo">Live Demo</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-features">Features</a> •
  <a href="#-local-setup">Local Setup</a> •
  <a href="#-api-reference">API Reference</a> •
  <a href="#-ai-prompt-engineering">AI Prompt</a>
</p>

---

## 📖 What Is PaperLens AI?

PaperLens AI is a full-stack web application that takes a research paper — via raw text, a URL (arXiv, bioRxiv, Semantic Scholar), or an uploaded PDF — and uses Google's Gemini 2.0 Flash model (via OpenRouter) to produce a rich, interactive analysis. The output includes a structured summary, key concept tags, a step-by-step math breakdown with symbol glossary, an interactive React Flow mind map, AI-generated flashcards, a multiple-choice concept quiz, and curated related-topic links. Users can sign up, log in, view their analysis history on a personal dashboard, export the full analysis as a PDF, and share a "Spotify Wrapped"-style image card to social media. The entire application is built with Next.js 16 App Router, persists data in a Neon PostgreSQL database via Prisma 7, and deploys to Vercel with zero configuration.

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT  (Browser)                           │
│                                                                    │
│  ┌──────────┐  ┌───────────┐  ┌──────────┐  ┌─────────────────┐   │
│  │ Home Page│  │ Dashboard │  │Login/Sign│  │   Result Page   │   │
│  │ (Submit) │  │ (History) │  │   Up     │  │ (Analysis View) │   │
│  └────┬─────┘  └─────┬─────┘  └────┬─────┘  └────────┬────────┘   │
│       │              │              │                 │            │
│       │   React 19 + Framer Motion + React Flow + Tailwind CSS    │
└───────┼──────────────┼──────────────┼─────────────────┼────────────┘
        │              │              │                 │
        ▼              ▼              ▼                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    NEXT.JS 16 API LAYER  (Server)                  │
│                                                                    │
│  POST /api/analyze ─────► Job Creation + Async Processing          │
│  GET  /api/analyze/:id ─► Poll Job Status / Fetch Result           │
│  POST /api/auth/login ──► JWT Session (bcrypt + jose)              │
│  POST /api/auth/signup ─► User Registration                        │
│  GET  /api/papers ──────► Authenticated User's History              │
│                                                                    │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │               JOB PROCESSOR  (jobProcessor.ts)              │   │
│  │                                                             │   │
│  │  TEXT ─────────────────────────────────► analyzePaperWithAI  │   │
│  │  URL  ── axios ── cheerio (scrape) ──► analyzePaperWithAI   │   │
│  │  PDF  ── pdf-parse (extract text) ───► analyzePaperWithAI   │   │
│  └──────────────────────────┬───────────────────────────────────┘   │
│                             │                                      │
└─────────────────────────────┼──────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                     EXTERNAL SERVICES                              │
│                                                                    │
│  ┌─────────────────┐       ┌─────────────────────────────────┐     │
│  │  Neon PostgreSQL │       │     OpenRouter API Gateway      │     │
│  │  (Prisma 7 ORM) │       │  ┌───────────────────────────┐  │     │
│  │                  │       │  │ google/gemini-2.0-flash-  │  │     │
│  │  • Users table   │       │  │ lite-001                  │  │     │
│  │  • AnalysisJobs  │       │  │ (Structured JSON output)  │  │     │
│  │    table         │       │  └───────────────────────────┘  │     │
│  └─────────────────┘       └─────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────┘
```

### Layer-by-Layer Explanation

| Layer | Technology | Responsibility |
|-------|-----------|----------------|
| **Frontend** | React 19, Framer Motion, React Flow, Tailwind CSS | Renders the UI, handles form submission, polls for job completion, displays interactive results (mind map, quiz, flashcards, PDF export) |
| **API Routes** | Next.js 16 App Router (`/api/*`) | Stateless REST endpoints that validate input, create database records, dispatch background work, and serve results |
| **Job Processor** | `jobProcessor.ts` | Orchestrates content extraction (text / URL scraping via cheerio / PDF parsing via pdf-parse), feeds cleaned text to the AI, and writes the structured JSON result back to the database |
| **AI Engine** | `ai.ts` → OpenRouter → Gemini 2.0 Flash | Takes paper text + a carefully engineered prompt, returns a deterministic JSON object with summary, concepts, math, mind map nodes/edges, learning cards, quiz questions, and related topics |
| **Database** | Neon PostgreSQL + Prisma 7 (with `@prisma/adapter-pg`) | Persists user accounts (hashed passwords), analysis jobs (status, input, result JSON), and provides the dashboard query layer |
| **Auth** | `jose` (JWT) + `bcryptjs` | Issues signed HTTP-only cookies on login, verifies sessions on protected routes, links analysis jobs to user accounts |

---

## 🧠 Why This Stack & Architecture

**Next.js 16 App Router** was chosen because it collapses the traditional "separate frontend + backend" architecture into a single deployable unit. API routes, server components, and the React frontend all live in one repo and deploy to one Vercel project. This dramatically reduces operational complexity for a solo-built project.

**OpenRouter as an AI Gateway** instead of calling the Google AI SDK directly. This was a deliberate decision after encountering repeated `404 Not Found` and `quota exhausted` errors with direct Gemini API access. OpenRouter provides a unified, stable REST endpoint with automatic model fallback, usage tracking, and pay-as-you-go billing — making it far more reliable for production use.

**Prisma 7 with the `@prisma/adapter-pg` driver adapter** was chosen over the traditional Prisma client because Neon PostgreSQL uses serverless WebSocket connections that require the pg adapter. Prisma 7's driver adapter pattern lets us use a standard `pg.Pool` connection while retaining Prisma's type-safe query API.

**Asynchronous job processing within the API route** (instead of a dedicated queue like BullMQ or QStash) was chosen for simplicity. The `POST /api/analyze` endpoint creates a database record, returns the job ID immediately, and runs the AI processing in the background via a fire-and-forget async call. The frontend polls `GET /api/analyze/:id` every 2 seconds. This keeps the architecture simple (no Redis, no worker processes) while still providing a non-blocking user experience.

**JWT in HTTP-only cookies** (via `jose`) instead of NextAuth was chosen to keep the auth layer transparent and dependency-light. The entire auth system is ~60 lines of code, easily auditable, and doesn't require any third-party OAuth providers.

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 📝 **Multi-Input Support** | Paste raw text, enter an arXiv/bioRxiv/Semantic Scholar URL, or upload a PDF |
| 🤖 **AI-Powered Analysis** | Gemini 2.0 Flash generates structured JSON with summary, concepts, math, mind map, flashcards, quiz, and related topics |
| 🧠 **Interactive Mind Map** | React Flow-powered draggable, zoomable concept graph |
| 🎯 **Math Made Simple** | Key equations broken down symbol-by-symbol with real-world analogies |
| 🃏 **Learning Flashcards** | Q&A cards for spaced repetition and quick recall |
| 🧩 **Concept Quiz** | AI-generated multiple-choice questions with instant grading and explanations |
| 📤 **Export as PDF** | Browser print dialog optimized with print-specific CSS for clean exports |
| 🖼️ **Share as Image** | Generates a "Spotify Wrapped"-style 1080×1920 PNG card for social sharing |
| 📊 **Dashboard & History** | Authenticated users can view all past analyses with status indicators |
| 🔐 **Auth System** | JWT-based signup/login with bcrypt password hashing and HTTP-only cookies |
| 🌙 **Premium Dark UI** | Deep slate background with radial amber mesh gradient, glassmorphic cards, and micro-animations |

---

## 📁 Folder Structure

```
paperlens/
├── prisma/
│   └── schema.prisma           # Database schema (User + AnalysisJob models)
├── prisma.config.ts            # Prisma 7 configuration
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout (Inter font, Navbar, Footer)
│   │   ├── page.tsx            # Home page (paper submission form)
│   │   ├── globals.css         # Design tokens, animations, print styles
│   │   ├── about/page.tsx      # About page
│   │   ├── contact/page.tsx    # Contact page
│   │   ├── dashboard/page.tsx  # User's analysis history (auth-protected)
│   │   ├── how-it-works/page.tsx # Feature walkthrough
│   │   ├── login/page.tsx      # Login form
│   │   ├── signup/page.tsx     # Signup form
│   │   ├── result/[id]/page.tsx # Full analysis result page (770+ lines)
│   │   └── api/
│   │       ├── analyze/
│   │       │   ├── route.ts        # POST: create analysis job
│   │       │   └── [id]/
│   │       │       ├── route.ts    # GET: poll job status / get result
│   │       │       └── retry/route.ts # POST: retry a failed job
│   │       ├── auth/
│   │       │   ├── login/route.ts  # POST: authenticate user
│   │       │   ├── signup/route.ts # POST: register user
│   │       │   ├── logout/route.ts # POST: clear session
│   │       │   └── session/route.ts # GET: check current session
│   │       └── papers/route.ts     # GET: fetch user's analysis history
│   ├── components/
│   │   ├── shared/
│   │   │   ├── Navbar.tsx      # Sticky navbar with auth-aware UI
│   │   │   └── Footer.tsx      # Site footer
│   │   └── ui/                 # shadcn/ui primitives (Button, Card, Input, etc.)
│   └── lib/
│       ├── ai.ts               # OpenRouter API integration + prompt engineering
│       ├── auth.ts             # JWT encrypt/decrypt, login/logout, session mgmt
│       ├── jobProcessor.ts     # Content extraction + AI dispatch pipeline
│       ├── prisma.ts           # Prisma client singleton (pg adapter)
│       └── utils.ts            # Tailwind merge utility
├── .env.example                # Environment variable template
├── package.json                # Dependencies + build scripts
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # This file
```

---

## 🚀 Local Setup

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- A **PostgreSQL** database (free tier on [Neon](https://neon.tech))
- An **OpenRouter** API key (free tier at [openrouter.ai/keys](https://openrouter.ai/keys))

### Step 1: Clone the repository

```bash
git clone https://github.com/Divanshujain1/Paperlens-AI.git
cd Paperlens-AI
```

### Step 2: Install dependencies

```bash
npm install
```

This automatically runs `prisma generate` via the `postinstall` script, which creates the typed Prisma client.

### Step 3: Configure environment variables

```bash
cp .env.example .env
```

Then edit `.env`:

```env
# ─── Database (Neon PostgreSQL) ───
# Go to https://neon.tech → Create Project → Copy the connection string
DATABASE_URL="postgresql://user:pass@ep-xxx.us-east-2.aws.neon.tech/neondb?sslmode=require"

# ─── AI Provider (OpenRouter) ───
# Go to https://openrouter.ai/keys → Create Key → Copy it
OPENROUTER_API_KEY="sk-or-v1-abc123..."

# ─── Auth (JWT Secret) ───
# Any random string 32+ characters. Used to sign session cookies.
JWT_SECRET="my-super-secret-jwt-key-change-in-production"
```

### Step 4: Push the database schema

```bash
npx prisma db push
```

This creates the `User` and `AnalysisJob` tables in your Neon database.

### Step 5: Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app is ready.

### Step 6 (Optional): Verify the production build

```bash
npm run build && npm start
```

---

## 🔌 API Reference

### `POST /api/analyze`

Create a new analysis job. Returns immediately with a `jobId` while processing continues in the background.

**Request:**

```json
{
  "title": "Attention Is All You Need",
  "inputType": "URL",
  "inputData": "https://arxiv.org/abs/1706.03762"
}
```

`inputType` can be `"TEXT"`, `"URL"`, or `"PDF"` (base64-encoded).

**Response (202-equivalent):**

```json
{
  "jobId": "cm3abc123def456"
}
```

---

### `GET /api/analyze/:id`

Poll the status of an analysis job.

**Response (processing):**

```json
{
  "id": "cm3abc123def456",
  "status": "PROCESSING"
}
```

**Response (completed):**

```json
{
  "id": "cm3abc123def456",
  "title": "Attention Is All You Need",
  "status": "COMPLETED",
  "inputType": "URL",
  "result": {
    "summary": {
      "title": "Attention Is All You Need",
      "authors": "Vaswani et al., 2017",
      "category": "Machine Learning / NLP",
      "difficulty": "Intermediate",
      "oneLiner": "Introduces the Transformer, replacing recurrence with self-attention for faster, parallelizable sequence modeling.",
      "problem": "RNNs process tokens sequentially, preventing parallelization on GPUs.",
      "method": "Uses multi-head self-attention and positional encoding to process all tokens simultaneously."
    },
    "concepts": ["Self-Attention", "Multi-Head Attention", "Positional Encoding", "Encoder-Decoder"],
    "math": { "equation": "...", "meaning": "...", "symbols": [...], "steps": [...], "human": "..." },
    "mindMap": { "nodes": [...], "edges": [...] },
    "learningCards": [...],
    "quiz": [...],
    "relatedTopics": [...]
  },
  "createdAt": "2026-05-13T18:00:00.000Z",
  "updatedAt": "2026-05-13T18:00:25.000Z"
}
```

**Response (failed):**

```json
{
  "id": "cm3abc123def456",
  "status": "FAILED",
  "error": "OpenRouter API error 429: Rate limit exceeded"
}
```

---

### `POST /api/auth/signup`

```json
// Request
{ "name": "Divanshu", "email": "user@example.com", "password": "securepass" }

// Response (201)
{ "success": true, "user": { "id": "cm3...", "email": "user@example.com", "name": "Divanshu" } }
```

### `POST /api/auth/login`

```json
// Request
{ "email": "user@example.com", "password": "securepass" }

// Response (200) — Sets HTTP-only session cookie
{ "success": true, "user": { "id": "cm3...", "email": "user@example.com", "name": "Divanshu" } }
```

### `GET /api/auth/session`

Returns the currently logged-in user (reads from cookie).

```json
{ "user": { "id": "cm3...", "email": "user@example.com", "name": "Divanshu" } }
```

### `GET /api/papers`

Returns all analysis jobs for the authenticated user (requires login).

```json
[
  {
    "id": "cm3abc...",
    "title": "Attention Is All You Need",
    "status": "COMPLETED",
    "inputType": "URL",
    "createdAt": "2026-05-13T18:00:00.000Z"
  }
]
```

---

## 🧪 The AI Prompt

The exact prompt used for analysis is in [`src/lib/ai.ts`](src/lib/ai.ts). Here is the full system instruction:

```
You are an expert AI research assistant, highly acclaimed for your ability to explain
complex academic papers with incredible creativity, clarity, and depth. You decode dense
jargon into beautifully crafted, beginner-friendly narratives that captivate students,
junior engineers, and curious minds.

Analyze the following paper and return a beautifully structured JSON explanation. Make the
analysis insightful, engaging, and practically applicable.

Paper Title: ${title}
Content: ${content (first 30,000 chars)}

Return ONLY a JSON object with this exact structure:
{
  "summary": {
    "title", "authors", "category", "difficulty",
    "oneLiner", "problem", "method"
  },
  "concepts": ["Concept 1", "Concept 2", ...],
  "math": {
    "equation", "meaning",
    "symbols": [{ "sym", "label" }],
    "steps": ["Step 1", "Step 2", ...],
    "human" (real-world analogy)
  },
  "mindMap": {
    "nodes": [{ "id", "label", "type" }],
    "edges": [{ "source", "target" }]
  },
  "learningCards": [{ "icon", "color", "question", "answer" }],
  "quiz": [{ "question", "options[]", "correctIndex", "explanation" }],
  "relatedTopics": [{ "label", "url" }]
}
```

**Key prompt design decisions:**
- `temperature: 0.2` — Low creativity variance ensures consistent, factual output across runs
- `response_format: { type: "json_object" }` — Forces the model to return valid JSON, no markdown fences
- Content is truncated to 30,000 characters to stay within token limits while capturing the full substance of most papers
- Fallback regex cleanup strips markdown fences if the model includes them despite instructions

---

## ⚙️ How Async Processing Works

```
User clicks "Analyze" ──► POST /api/analyze
                              │
                              ├── 1. Create AnalysisJob in DB (status: PROCESSING)
                              ├── 2. Return { jobId } immediately (non-blocking)
                              └── 3. Fire-and-forget: processAnalysisJob(jobId)
                                         │
                                         ├── Extract text (TEXT / URL+cheerio / PDF+pdf-parse)
                                         ├── Call OpenRouter API (5-25 seconds)
                                         ├── Parse JSON response
                                         └── Update DB: status → COMPLETED, result → JSON
                                              (or status → FAILED, error → message)

Frontend polls GET /api/analyze/:id every 2 seconds:
  - PROCESSING → show animated loading checklist
  - COMPLETED  → redirect to /result/:id
  - FAILED     → show error with retry button
```

The key insight is that Next.js API routes on Vercel have a **10-second execution limit** on the Hobby plan. By returning the `jobId` immediately and processing asynchronously, we avoid timeouts. The actual AI call (5-25 seconds) runs as a background promise that Vercel's serverless runtime keeps alive until it resolves.

---

## 🔄 How the Frontend Detects Completion

In `src/app/page.tsx`, after receiving the `jobId`:

```typescript
const poll = async () => {
  const statusRes = await fetch(`/api/analyze/${jobId}`);
  const job = await statusRes.json();

  if (job.status === "COMPLETED") {
    router.push(`/result/${jobId}`);       // Navigate to results
  } else if (job.status === "FAILED") {
    alert(`Analysis failed: ${job.error}`); // Show error
  } else {
    setTimeout(poll, 2000);                // Retry in 2s
  }
};
poll();
```

While polling, the UI shows an animated multi-step checklist ("Extracting content ✓", "Parsing equations ⏳", etc.) powered by `framer-motion` to keep the user engaged during the 10-30 second wait.

---

## 🐛 Known Bugs & Limitations

| Issue | Impact | Workaround |
|-------|--------|------------|
| **Vercel 10s timeout** | On Hobby plan, very long papers may cause the background promise to be killed | Upgrade to Vercel Pro, or use a queue service like QStash |
| **PDF size limit** | PDFs are base64-encoded and sent in the request body; files > ~5MB may hit Vercel's 4.5MB body limit | Compress PDFs before upload, or use external storage (S3) |
| **Mind map layout** | AI-generated nodes lack explicit coordinates; auto-layout uses a simple grid | Could integrate `dagre` or `elk` for automatic graph layout |
| **No real-time streaming** | Results appear all at once after polling completes | Could implement SSE or WebSocket for progressive rendering |
| **JWT secret hardcoded in dev** | The fallback secret in `auth.ts` is not secure for production | Always set `JWT_SECRET` env var in production |
| **Single model dependency** | Uses only `gemini-2.0-flash-lite-001` via OpenRouter | Could add fallback models (Claude, GPT-4o-mini) for resilience |

---

## 🔮 What I Would Improve With More Time

1. **Background Job Queue** — Replace the fire-and-forget async pattern with Upstash QStash or a Redis-backed BullMQ queue for reliable, retryable processing that survives serverless cold starts.

2. **Streaming AI Output** — Use Server-Sent Events (SSE) to stream the AI response token-by-token to the frontend, showing the analysis building in real time instead of a loading spinner.

3. **Chat With Paper** — Add a follow-up conversational interface where users can ask questions about the analyzed paper, using the analysis JSON as context for the AI.

4. **LaTeX Math Rendering** — Integrate KaTeX to properly render mathematical equations instead of displaying them as plain text code.

5. **Collaborative Annotations** — Let users highlight sections of the analysis, add personal notes, and share annotated results with classmates.

6. **Rate Limiting & Abuse Prevention** — Add per-IP and per-user rate limiting on the `/api/analyze` endpoint to prevent API key exhaustion.

7. **Automated Testing** — Add Playwright E2E tests for the full analysis flow and Jest unit tests for the job processor and AI response parser.

8. **Search Previous Papers** — Add full-text search across the user's analysis history using PostgreSQL `tsvector` indexing.

9. **Internationalization** — Support generating analyses in multiple languages by adding a language selector to the submission form.

10. **Auto Graph Layout** — Use the `dagre` or `elkjs` library to automatically position mind map nodes in a visually appealing hierarchical tree layout.

---

## 🚢 Deployment

### Vercel (Recommended)

1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new) → Import from GitHub
3. Set environment variables in the Vercel dashboard:
   - `DATABASE_URL` — your Neon connection string
   - `OPENROUTER_API_KEY` — your OpenRouter API key
   - `JWT_SECRET` — a random secret string
4. Click **Deploy** — Vercel auto-detects Next.js and handles the rest
5. After deployment, the `postinstall` script runs `prisma generate` automatically
6. Run `npx prisma db push` once (via Vercel CLI or local terminal with production DB URL) to create tables

### Database Setup (Neon)

1. Go to [neon.tech](https://neon.tech) → Create a free project
2. Copy the connection string from the dashboard
3. Paste it as `DATABASE_URL` in your `.env` and Vercel environment variables

---

## 📄 License

This project is built for educational and portfolio purposes.

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/Divanshujain1">Divanshu Jain</a>
</p>
