import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  let payload: any = {};
  try {
    payload = await req.json();
    const { title, inputType, inputData } = payload;

    if (!title || !inputType || !inputData) {
      return NextResponse.json(
        { error: "Missing required fields (title, inputType, or inputData)" },
        { status: 400 }
      );
    }

    const session = await getSession();
    
    // Create the job in the database
    const job = await prisma.analysisJob.create({
      data: {
        title,
        inputType,
        inputData,
        userId: session?.user?.id || null, // Link to user if logged in
        status: "PROCESSING"
      }
    });

    const jobId = job.id;
    
    // Process asynchronously using the processor
    // We pass the data directly so it doesn't need to fetch from DB
    processJob(jobId, title, inputData).catch(err => {
      console.error(`Background job ${jobId} initialization failed:`, err);
    });

    return NextResponse.json({ jobId });
  } catch (error: any) {
    console.error("CRITICAL ERROR in /api/analyze:", error);
    return NextResponse.json(
      { 
        error: "Analysis initiation failed", 
        message: error?.message || "Unknown error",
        details: String(error)
      },
      { status: 500 }
    );
  }
}

async function processJob(jobId: string, title: string, inputData: string) {
  try {
    const { processAnalysisJob } = await import("@/lib/jobProcessor");
    await processAnalysisJob(jobId, title, inputData);
  } catch (err) {
    console.error("Failed to load or run job processor:", err);
  }
}
