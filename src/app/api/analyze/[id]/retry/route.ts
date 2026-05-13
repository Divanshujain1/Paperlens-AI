import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const job = await prisma.analysisJob.findUnique({
      where: { id: id },
    });

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    if (job.status !== "FAILED") {
      return NextResponse.json(
        { error: "Only failed jobs can be retried" },
        { status: 400 }
      );
    }

    // Reset status and error
    await prisma.analysisJob.update({
      where: { id: id },
      data: {
        status: "PENDING",
        error: null,
      },
    });

    // Re-trigger async processing
    processJob(id).catch(console.error);

    return NextResponse.json({ success: true, jobId: id });
  } catch (error) {
    console.error("Error retrying job:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function processJob(jobId: string) {
  const { processAnalysisJob } = await import("@/lib/jobProcessor");
  await processAnalysisJob(jobId);
}
