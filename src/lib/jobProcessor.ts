import { prisma } from "./prisma";
import { analyzePaperWithAI } from "./ai";
import axios from "axios";

export async function processAnalysisJob(jobId: string, fallbackTitle?: string, fallbackData?: string) {
  const isMock = jobId.startsWith("mock_") || jobId.startsWith("job_");
  
  try {
    // 1. Mark as PROCESSING (if not mock)
    if (!isMock) {
      await prisma.analysisJob.update({
        where: { id: jobId },
        data: { status: "PROCESSING" },
      });
    }

    let job: any;
    if (isMock) {
      job = { id: jobId, title: fallbackTitle, inputData: fallbackData, inputType: "TEXT" };
    } else {
      job = await prisma.analysisJob.findUnique({ where: { id: jobId } });
    }
    
    if (!job) throw new Error("Job not found");

    let textContent = "";

    // 2. Extract content based on inputType
    if (job.inputType === "TEXT") {
      textContent = job.inputData;
    } else if (job.inputType === "URL") {
      const res = await axios.get(job.inputData);
      const htmlContent = typeof res.data === "string" ? res.data : JSON.stringify(res.data);
      
      try {
        const cheerio = await import("cheerio");
        const $ = cheerio.load(htmlContent);
        // Remove script and style elements to avoid clutter
        $("script, style, noscript, nav, footer, iframe").remove();
        // Extract clean text
        textContent = $("body").text().replace(/\s+/g, " ").trim();
        // If it extracted basically nothing, fallback to the raw HTML text
        if (!textContent || textContent.length < 100) {
          textContent = htmlContent;
        }
      } catch (cheerioError) {
        console.warn("Failed to parse with cheerio, using raw text", cheerioError);
        textContent = htmlContent;
      }
    } else if (job.inputType === "PDF") {
      // Fix type issue for Vercel deployment by casting to any
      const pdfModule = (await import("pdf-parse")) as any;
      const pdf = pdfModule.default || pdfModule;
      
      const buffer = Buffer.from(job.inputData.split(",")[1] || job.inputData, "base64");
      const pdfData = await pdf(buffer);
      textContent = pdfData.text;
    }

    if (!textContent || textContent.trim().length === 0) {
      throw new Error("Failed to extract content from the provided input.");
    }

    console.log(`Successfully extracted ${textContent.length} characters of content.`);

    // 3. Call Gemini AI
    console.log(`[Job ${jobId}] Starting AI analysis...`);
    const resultJson = await analyzePaperWithAI(job.title, textContent);
    console.log(`[Job ${jobId}] AI Analysis completed successfully.`);

    // 4. Mark as COMPLETED and save result
    if (!isMock) {
      await prisma.analysisJob.update({
        where: { id: jobId },
        data: {
          status: "COMPLETED",
          result: resultJson,
        },
      });
    } else {
      console.log("MOCK JOB COMPLETED. Result:", JSON.stringify(resultJson).substring(0, 500) + "...");
      // For mock jobs, we'll use a global cache to serve the result in the next request
      (globalThis as any).mockResults = (globalThis as any).mockResults || {};
      (globalThis as any).mockResults[jobId] = resultJson;
    }
  } catch (error: any) {
    console.error(`Job ${jobId} failed:`, error);
    // 5. Mark as FAILED on error
    if (!isMock) {
      await prisma.analysisJob.update({
        where: { id: jobId },
        data: {
          status: "FAILED",
          error: error.message || "An unknown error occurred during processing.",
        },
      });
    } else {
      // Store failure in mock cache so polling can stop
      (globalThis as any).mockResults = (globalThis as any).mockResults || {};
      (globalThis as any).mockResults[jobId] = { status: "FAILED", error: error.message || "AI Analysis failed" };
    }
  }
}
