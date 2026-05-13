import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Check mock cache first
    const mockResult = (globalThis as any).mockResults?.[id];
    if (mockResult) {
      if (mockResult.status === "FAILED") {
        return NextResponse.json({ id, status: "FAILED", error: mockResult.error });
      }
      return NextResponse.json({ id, status: "COMPLETED", result: mockResult });
    }

    // If it's a mock ID but not in cache yet, it's still processing
    if (id.startsWith("job_") || id.startsWith("mock_")) {
      return NextResponse.json({ id, status: "PROCESSING" });
    }

    const job = await prisma.analysisJob.findUnique({
      where: { id: id },
    });

    if (!job) {
      return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }

    // Don't leak the raw input data to the client if not needed, to save bandwidth
    const { inputData, ...safeJob } = job;

    return NextResponse.json(safeJob);
  } catch (error) {
    console.error("Error fetching job:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
