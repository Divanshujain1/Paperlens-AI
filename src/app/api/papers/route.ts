import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const papers = await prisma.analysisJob.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(papers);
  } catch (error) {
    console.error("Failed to fetch papers:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
