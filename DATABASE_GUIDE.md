# PaperLens AI — Database & Technical Guide

This document provides a comprehensive overview of the PaperLens AI data architecture, Gemini analysis engine, and how to manage the system.

## 🗄️ Database Architecture

We use **Prisma ORM** with **SQLite** for a fast, local-first development experience.

### Prisma Schema
The core model is the `AnalysisJob`. It tracks the lifecycle of a paper analysis.

```prisma
model AnalysisJob {
  id         String   @id @default(cuid())
  title      String
  inputType  String   // "TEXT", "URL", "PDF"
  inputData  String   // Raw text, URL, or Base64 PDF
  status     String   @default("PENDING") // PENDING, PROCESSING, COMPLETED, FAILED
  result     Json?    // The structured AI output
  error      String?  // Error message if failed
  createdAt  DateTime @default(now())
  updatedAt  DateTime @updatedAt
}
```

### How to Access Data
1. **Prisma Studio**: The easiest way to view and edit data.
   ```bash
   npx prisma studio
   ```
2. **Database File**: The SQLite database is stored at `prisma/dev.db`.
3. **API Access**: You can fetch all jobs via `GET /api/papers`.

---

## 🧠 Gemini AI Analysis Engine

When you submit a paper (PDF, URL, or Text), the system triggers an asynchronous processing pipeline.

### What Gemini Analyzes:
The `gemini-1.5-flash` model is instructed to act as a **Research Assistant** and extract the following:

1.  **Summary Card**:
    *   `oneLiner`: A catchy, high-level summary.
    *   `category`: The research field (e.g., Computer Vision, Quantum Physics).
    *   `difficulty`: Learning curve (Beginner, Intermediate, Advanced).
    *   `mainGoal`: The primary objective of the paper.
2.  **Core Concepts**: A list of key terminology with simplified definitions.
3.  **Math Made Simple**: Extraction of complex equations and their "plain English" translation.
4.  **Mind Map**:
    *   `nodes`: Conceptual entities with auto-layout coordinates.
    *   `edges`: The logical relationships between concepts (e.g., "enables," "solves," "implements").
5.  **Learning Cards**: Bite-sized insights with dynamic icons (e.g., `Zap`, `Target`, `Shield`).

### Extraction Pipeline:
*   **PDF**: Converted to text via `pdf-parse` server-side.
*   **URL**: Fetched via `axios` and cleaned.
*   **Response**: The AI returns a strict JSON object which is validated and stored in the `result` field of the database.

---

## 🚀 Deployment Checklist

To deploy PaperLens AI to production (e.g., Vercel, Railway, or VPS):

1.  **Environment Variables**:
    *   `GEMINI_API_KEY`: Your Google AI Studio key.
    *   `DATABASE_URL`: Set this to a PostgreSQL or MySQL URL if moving away from SQLite.
2.  **Build Command**:
    *   `npx prisma generate` (must run before build)
    *   `npm run build`
3.  **Migrations**:
    *   Ensure `npx prisma db push` or `npx prisma migrate deploy` runs in your CI/CD pipeline.

---

## 🛠️ Troubleshooting
*   **PDF Parse Failures**: Usually caused by non-selectable text (scanned images). The system currently supports text-based PDFs.
*   **AI Timeouts**: The process is asynchronous. Check the Dashboard for `FAILED` status and the specific error message.
