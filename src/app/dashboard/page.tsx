"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Clock, FileText, Eye, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const mockPapers = [
  {
    id: "demo",
    title: "Attention Is All You Need",
    category: "Machine Learning",
    difficulty: "Advanced",
    summary: "A novel network architecture based solely on attention mechanisms, dispensing with recurrence entirely.",
    createdAt: "2026-05-13",
    status: "COMPLETED",
  },
  {
    id: "2",
    title: "BERT: Pre-training of Deep Bidirectional Transformers",
    category: "NLP",
    difficulty: "Advanced",
    summary: "A new language representation model designed to pre-train deep bidirectional representations.",
    createdAt: "2026-05-12",
    status: "COMPLETED",
  },
  {
    id: "3",
    title: "Generative Adversarial Networks",
    category: "Deep Learning",
    difficulty: "Intermediate",
    summary: "A framework for estimating generative models via an adversarial process between two networks.",
    createdAt: "2026-05-11",
    status: "COMPLETED",
  },
  {
    id: "4",
    title: "ResNet: Deep Residual Learning for Image Recognition",
    category: "Computer Vision",
    difficulty: "Advanced",
    summary: "Residual learning framework to ease the training of very deep neural networks.",
    createdAt: "2026-05-10",
    status: "PROCESSING",
  },
];

const statusConfig: Record<string, { bg: string; dot?: boolean }> = {
  COMPLETED: { bg: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" },
  PROCESSING: { bg: "bg-amber-500/15 text-amber-400 border-amber-500/20", dot: true },
  FAILED: { bg: "bg-red-500/15 text-red-400 border-red-500/20" },
  PENDING: { bg: "bg-zinc-500/15 text-zinc-400 border-zinc-500/20" },
};

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [papers, setPapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const fetchPapers = async () => {
      try {
        const sessionRes = await fetch("/api/auth/session");
        const sessionData = await sessionRes.json();
        if (!sessionData.user) {
          router.push("/login");
          return;
        }

        const res = await fetch("/api/papers");
        const data = await res.json();
        
        if (data.error === "Unauthorized") {
          router.push("/login");
          return;
        }

        const mapped = data.map((job: any) => ({
          id: job.id,
          title: job.title,
          category: job.result?.summary?.category || "Unknown",
          difficulty: job.result?.summary?.difficulty || "Unknown",
          summary: job.result?.summary?.oneLiner || "Analysis in progress or failed.",
          createdAt: new Date(job.createdAt).toLocaleDateString(),
          status: job.status,
        }));
        
        setPapers(mapped.length > 0 ? mapped : [mockPapers[0]]); 

        // Poll again if there are processing jobs
        const hasProcessing = mapped.some((p: any) => p.status === "PROCESSING" || p.status === "PENDING");
        if (hasProcessing) {
          timeoutId = setTimeout(fetchPapers, 3000);
        }

      } catch (error) {
        console.error("Failed to load papers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPapers();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [router]);

  const filtered = papers.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500" />
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <section className="py-16 px-6 border-b border-zinc-800/60">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-4 bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/15">
              <FileText className="w-4 h-4 mr-2" /> Your Library
            </Badge>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-3 text-white">Dashboard</h1>
            <p className="text-lg text-zinc-400 max-w-xl">
              View your previously analyzed papers, check processing status, and revisit visual explanations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Search + Action */}
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
              <input
                type="text"
                placeholder="Search your papers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-zinc-800 bg-zinc-900/50 text-base text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/30 transition-all shadow-sm"
              />
            </div>
            <Link href="/">
              <Button className="rounded-xl px-6 py-3.5 bg-gradient-to-r from-amber-500 to-orange-600 text-zinc-950 font-bold shadow-md shadow-amber-500/20 h-auto whitespace-nowrap hover:shadow-amber-500/30">
                + New Analysis
              </Button>
            </Link>
          </div>

          {/* Mini Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { label: "Total Papers", value: papers.length, emoji: "📚" },
              { label: "Completed", value: papers.filter((p) => p.status === "COMPLETED").length, emoji: "✅" },
              { label: "Processing", value: papers.filter((p) => p.status === "PROCESSING").length, emoji: "⏳" },
              { label: "This Week", value: papers.filter((p) => {
                const date = new Date(p.createdAt);
                const now = new Date();
                const diff = now.getTime() - date.getTime();
                return diff < 7 * 24 * 60 * 60 * 1000;
              }).length, emoji: "📅" },
            ].map((stat, i) => (
              <Card key={i} className="border border-zinc-800 shadow-sm bg-zinc-900/50">
                <CardContent className="p-5 flex items-center gap-4">
                  <span className="text-2xl">{stat.emoji}</span>
                  <div>
                    <p className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-black text-white">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Paper List */}
          <div className="space-y-4">
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-zinc-900/50 rounded-2xl shadow-sm border border-zinc-800">
                <FileText className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
                <p className="text-zinc-400 text-lg font-medium">No papers found</p>
                <p className="text-sm text-zinc-600 mt-1">Try a different search term</p>
              </div>
            ) : (
              filtered.map((paper, i) => (
                <motion.div
                  key={paper.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Card className="border border-zinc-800 shadow-sm hover:shadow-lg hover:shadow-amber-500/5 hover:border-zinc-700 transition-all bg-zinc-900/50 group">
                    <CardContent className="p-6 flex flex-col md:flex-row md:items-center gap-4">
                      {/* Left content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <Badge className={`${statusConfig[paper.status].bg} border text-xs font-bold`}>
                            {statusConfig[paper.status].dot && (
                              <span className="inline-block w-2 h-2 bg-amber-400 rounded-full mr-1.5 animate-pulse" />
                            )}
                            {paper.status}
                          </Badge>
                          <Badge variant="secondary" className="text-xs bg-zinc-800 text-zinc-400 border-zinc-700">{paper.category}</Badge>
                          <Badge variant="secondary" className="text-xs bg-orange-500/10 text-orange-400 border-orange-500/20">{paper.difficulty}</Badge>
                        </div>
                        <h3 className="font-bold text-lg text-white mb-1 group-hover:text-amber-400 transition-colors truncate">
                          {paper.title}
                        </h3>
                        <p className="text-sm text-zinc-500 truncate">{paper.summary}</p>
                      </div>
                      {/* Right actions */}
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs text-zinc-600 flex items-center whitespace-nowrap">
                          <Clock className="w-3 h-3 mr-1" /> {paper.createdAt}
                        </span>
                        {paper.status === "COMPLETED" ? (
                          <Link href={`/result/${paper.id}`}>
                            <Button size="sm" className="rounded-lg bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold shadow-sm">
                              <Eye className="w-4 h-4 mr-1" /> View
                            </Button>
                          </Link>
                        ) : (
                          <Button size="sm" variant="outline" disabled className="rounded-lg text-xs border-zinc-700 text-zinc-500">
                            Processing...
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
