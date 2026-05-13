"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft, BookOpen, BrainCircuit, ExternalLink, Hash,
  Lightbulb, Sigma, GraduationCap, ArrowUpRight, Sparkles,
  HelpCircle, Target, Cpu, MapPin, ChevronRight, Printer, CheckCircle2, XCircle
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ReactFlow, Controls, Background, type Node, type Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";

/* ──────────────────── Mock Data ──────────────────── */
const mockData = {
  summary: {
    title: "Attention Is All You Need",
    authors: "Vaswani et al., 2017",
    category: "Machine Learning",
    difficulty: "Advanced",
    oneLiner: "A novel architecture, the Transformer, based solely on attention mechanisms — no recurrence, no convolutions.",
    problem: "Recurrent models (RNNs, LSTMs) process tokens sequentially, making them slow to train on long sequences and hard to parallelize across GPUs.",
    method: "Replaces all recurrence with Multi-Head Self-Attention layers in both encoder and decoder, allowing the model to attend to all positions simultaneously.",
  },
  concepts: [
    "Transformers",
    "Self-Attention",
    "Multi-Head Attention",
    "Positional Encoding",
    "Seq2Seq",
    "Layer Normalization",
    "Scaled Dot-Product",
    "Encoder-Decoder",
  ],
  math: {
    equation: "Attention(Q, K, V) = softmax(QKᵀ / √d_k) V",
    meaning:
      "Computes a weighted sum of values (V), where the weight assigned to each value is determined by a compatibility function between the query (Q) and the corresponding key (K).",
    symbols: [
      { sym: "Q", label: "Query matrix — what we are looking for" },
      { sym: "K", label: "Key matrix — what we match against" },
      { sym: "V", label: "Value matrix — the actual content returned" },
      { sym: "d_k", label: "Dimension of the keys — used for scaling to prevent extremely large dot products" },
      { sym: "softmax", label: "Normalizing function — turns raw scores into probabilities that sum to 1" },
    ],
    steps: [
      "Multiply query Q with the transpose of key K to get raw attention scores.",
      "Scale the scores by dividing by √d_k to stabilize gradients.",
      "Apply softmax to convert scores into attention weights (probabilities).",
      "Multiply the attention weights with value V to get the final output.",
    ],
    human:
      "Imagine you're at a busy library (V = books on shelves). You have a question (Q). Each book has a label (K). You glance at all labels, figure out which ones match your question (softmax), then read only those relevant books. The scaling (√d_k) makes sure you don't get overwhelmed by too many labels at once.",
  },
  mindMap: {
    nodes: [
      { id: "root", position: { x: 300, y: 0 }, data: { label: "Transformer" }, style: { background: "linear-gradient(135deg, #f59e0b, #ea580c)", color: "#fff", fontWeight: 800, fontSize: 14, borderRadius: 12, border: "none", padding: "10px 18px" } },
      { id: "enc", position: { x: 100, y: 120 }, data: { label: "Encoder" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 10, fontWeight: 700, fontSize: 13, color: "#fbbf24" } },
      { id: "dec", position: { x: 500, y: 120 }, data: { label: "Decoder" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 10, fontWeight: 700, fontSize: 13, color: "#fbbf24" } },
      { id: "sa", position: { x: 0, y: 250 }, data: { label: "Self-Attention" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 8, fontSize: 12, color: "#fbbf24" } },
      { id: "ff", position: { x: 180, y: 250 }, data: { label: "Feed-Forward" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 8, fontSize: 12, color: "#fbbf24" } },
      { id: "ma", position: { x: 400, y: 250 }, data: { label: "Masked Attention" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 8, fontSize: 12, color: "#fbbf24" } },
      { id: "ca", position: { x: 580, y: 250 }, data: { label: "Cross-Attention" }, style: { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 8, fontSize: 12, color: "#fbbf24" } },
      { id: "pe", position: { x: 300, y: 370 }, data: { label: "Positional Encoding" }, style: { background: "#1c1917", border: "2px solid #a855f7", borderRadius: 8, fontSize: 12, color: "#c084fc" } },
    ] as Node[],
    edges: [
      { id: "e1", source: "root", target: "enc", animated: true, style: { stroke: "#f59e0b" } },
      { id: "e2", source: "root", target: "dec", animated: true, style: { stroke: "#f59e0b" } },
      { id: "e3", source: "enc", target: "sa", style: { stroke: "#10b981" } },
      { id: "e4", source: "enc", target: "ff", style: { stroke: "#10b981" } },
      { id: "e5", source: "dec", target: "ma", style: { stroke: "#f97316" } },
      { id: "e6", source: "dec", target: "ca", style: { stroke: "#f97316" } },
      { id: "e7", source: "root", target: "pe", style: { strokeDasharray: "5 5", stroke: "#a855f7" } },
    ] as Edge[],
  },
  learningCards: [
    {
      icon: "HelpCircle",
      color: "amber",
      question: "What problem does this paper solve?",
      answer:
        "RNNs and LSTMs process tokens one-by-one in sequence, which is inherently slow and prevents efficient parallelization on modern GPUs. This paper eliminates that bottleneck entirely.",
    },
    {
      icon: "Lightbulb",
      color: "orange",
      question: "What is the main idea?",
      answer:
        "Instead of processing sequences one token at a time, use attention mechanisms to look at all tokens simultaneously. This allows the model to learn relationships between any two positions regardless of distance.",
    },
    {
      icon: "Cpu",
      color: "rose",
      question: "Why does the method work?",
      answer:
        "Self-attention computes pairwise relationships between every token in constant O(1) sequential operations. Multi-head attention lets the model focus on different types of relationships in parallel subspaces.",
    },
    {
      icon: "MapPin",
      color: "emerald",
      question: "Where can this be applied?",
      answer:
        "Machine translation, text summarization, question answering, code generation, image recognition (ViT), speech recognition — virtually all modern AI applications now use Transformers.",
    },
    {
      icon: "GraduationCap",
      color: "violet",
      question: "What should I learn next?",
      answer:
        "Study BERT (bidirectional Transformers for NLP), GPT (autoregressive Transformers for generation), and Vision Transformers (ViT) to see how the Transformer architecture was adapted for different domains.",
    },
  ],
  quiz: [
    {
      question: "Why was the Transformer architecture proposed?",
      options: [
        "To improve CNNs for image classification",
        "To replace recurrent operations with self-attention for faster parallel training",
        "To reduce the number of parameters in NLP models",
        "To process sequences one token at a time"
      ],
      correctIndex: 1,
      explanation: "The Transformer relies entirely on an attention mechanism to draw global dependencies between input and output, dispensing with recurrence completely. This allows for significantly more parallelization."
    },
    {
      question: "What does the softmax function do in the attention equation?",
      options: [
        "Stabilizes the gradients",
        "Scales the dot product",
        "Converts raw scores into probabilities that sum to 1",
        "Creates positional embeddings"
      ],
      correctIndex: 2,
      explanation: "Softmax normalizes the dot product of Q and K into attention weights (probabilities) that dictate how much 'attention' should be paid to each Value."
    },
    {
      question: "Why is the dot product of Q and K scaled by √d_k?",
      options: [
        "To increase the learning rate",
        "To prevent the dot product from growing too large, which would push softmax into regions with very small gradients",
        "To compress the matrices into a smaller dimension",
        "To add non-linearity to the attention mechanism"
      ],
      correctIndex: 1,
      explanation: "Without scaling, large dimensions cause the dot products to grow large, pushing the softmax function into regions where it has extremely small gradients, slowing down learning."
    }
  ],
  relatedTopics: [
    { label: "Large Language Models", url: "https://arxiv.org/search/?query=large+language+models" },
    { label: "BERT Architecture", url: "https://arxiv.org/abs/1810.04805" },
    { label: "GPT Series", url: "https://arxiv.org/search/?query=GPT" },
    { label: "Vision Transformers", url: "https://arxiv.org/abs/2010.11929" },
    { label: "Vector Embeddings", url: "https://arxiv.org/search/?query=vector+embeddings" },
    { label: "Prompt Engineering", url: "https://arxiv.org/search/?query=prompt+engineering" },
  ],
};

/* ──────────────────── Animation Helpers ──────────────────── */
const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

const iconMap: Record<string, any> = {
  HelpCircle,
  Lightbulb,
  Cpu,
  MapPin,
  GraduationCap,
  Sparkles,
  Target,
  Sigma,
  BrainCircuit,
  BookOpen,
};

import { useState, useEffect, use, useRef } from "react";
import { toPng } from "html-to-image";
import { saveAs } from "file-saver";
import { Share2, Download } from "lucide-react";

/* ──────────────────── Quiz Component ──────────────────── */
function QuizSection({ quizData }: { quizData: any[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const score = Object.keys(answers).reduce((acc, qIdx) => {
    return acc + (answers[Number(qIdx)] === quizData[Number(qIdx)].correctIndex ? 1 : 0);
  }, 0);

  if (!quizData || quizData.length === 0) return null;

  return (
    <Card className="border border-zinc-800 shadow-xl bg-slate-900/50 backdrop-blur-sm overflow-hidden mb-8 group/card relative print:border-none print:shadow-none print:bg-transparent">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 print:hidden" />
      <CardHeader className="pb-4">
        <Badge className="w-fit mb-3 bg-violet-500/10 text-violet-400 border-violet-500/20 hover:bg-violet-500/20 print:border-none print:bg-transparent print:text-black print:text-lg print:p-0 print:mb-1">
          <GraduationCap className="w-3.5 h-3.5 mr-1.5 print:hidden" /> Test Your Knowledge
        </Badge>
        <CardTitle className="text-2xl font-black text-white flex items-center print:text-black">
          Concept Check Quiz
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {quizData.map((q, qIdx) => (
          <div key={qIdx} className="space-y-4">
            <h4 className="font-bold text-lg text-zinc-200 flex gap-3 print:text-black">
              <span className="text-violet-400 print:text-black">{qIdx + 1}.</span> {q.question}
            </h4>
            <div className="grid gap-3">
              {q.options.map((opt: string, optIdx: number) => {
                const isSelected = answers[qIdx] === optIdx;
                const isCorrect = optIdx === q.correctIndex;
                const showStatus = showResults;
                
                let btnStyle = "border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 text-zinc-300 print:border-zinc-300 print:text-black";
                if (showStatus) {
                  if (isCorrect) btnStyle = "border-emerald-500/50 bg-emerald-500/10 text-emerald-400 print:font-bold print:border-emerald-500";
                  else if (isSelected) btnStyle = "border-rose-500/50 bg-rose-500/10 text-rose-400 print:line-through";
                } else if (isSelected) {
                  btnStyle = "border-violet-500 bg-violet-500/10 text-violet-400";
                }

                return (
                  <Button
                    key={optIdx}
                    variant="outline"
                    className={`h-auto min-h-12 py-3 px-4 justify-start text-left whitespace-normal transition-all ${btnStyle}`}
                    onClick={() => !showResults && setAnswers(prev => ({ ...prev, [qIdx]: optIdx }))}
                    disabled={showResults}
                  >
                    <span className="mr-3 font-mono opacity-50">{String.fromCharCode(65 + optIdx)}</span>
                    <span className="flex-1">{opt}</span>
                    {showStatus && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500 ml-2 shrink-0" />}
                    {showStatus && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500 ml-2 shrink-0" />}
                  </Button>
                );
              })}
            </div>
            {showResults && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-200 text-sm print:text-black print:border-none print:bg-transparent">
                <strong>Explanation:</strong> {q.explanation}
              </motion.div>
            )}
          </div>
        ))}
        
        <div className="pt-6 border-t border-zinc-800 print:hidden">
          {!showResults ? (
            <Button 
              onClick={() => setShowResults(true)} 
              disabled={Object.keys(answers).length !== quizData.length}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold"
            >
              Submit Answers
            </Button>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-white">
                Score: <span className={score === quizData.length ? "text-emerald-400" : "text-amber-400"}>{score}/{quizData.length}</span>
              </span>
              <Button onClick={() => { setShowResults(false); setAnswers({}); }} variant="outline" className="border-zinc-700 text-zinc-300">
                Retry Quiz
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

/* ──────────────────── Page ──────────────────── */
export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  const handleShareImage = async () => {
    if (!shareRef.current) return;
    setIsSharing(true);
    try {
      // Small delay to ensure any dynamic styles are applied
      await new Promise(r => setTimeout(r, 200));
      const dataUrl = await toPng(shareRef.current, {
        cacheBust: true,
        backgroundColor: "#1a0a1a",
        width: 1080, // High res Instagram Story size
        height: 1920,
      });
      saveAs(dataUrl, `PaperLens-Share-${data?.summary?.title || "Analysis"}.png`);
    } catch (err) {
      console.error("Failed to share image:", err);
      alert("Failed to generate image. Please try again.");
    } finally {
      setIsSharing(false);
    }
  };

  useEffect(() => {
    // If it's the demo, we use the mock data
    if (id === "demo") {
      setData(mockData);
      setLoading(false);
      return;
    }

    const fetchResult = async () => {
      try {
        const res = await fetch(`/api/analyze/${id}`);
        const result = await res.json();
        if (result.error) throw new Error(result.error);
        if (result.status !== "COMPLETED") throw new Error("Analysis is not yet completed or failed.");
        
        let rawData = result.result;
        
        // Process Mind Map nodes for ReactFlow if they are in the AI format
        if (rawData.mindMap && rawData.mindMap.nodes) {
          rawData.mindMap.nodes = rawData.mindMap.nodes.map((node: any, index: number) => {
            // If already has position, skip
            if (node.position) return node;
            
            // Simple circular or grid layout for AI-generated nodes
            const x = (index % 3) * 250;
            const y = Math.floor(index / 3) * 150;
            
            return {
              id: node.id,
              position: { x, y },
              data: { label: node.label },
              type: node.type === "root" ? "input" : "default",
              style: node.type === "root" 
                ? { background: "linear-gradient(135deg, #f59e0b, #ea580c)", color: "#fff", fontWeight: 800, borderRadius: 12, border: "none", padding: "10px 18px" }
                : { background: "#2a1a2a", border: "2px solid #f59e0b", borderRadius: 10, color: "#fbbf24" }
            };
          });
        }
        
        // Ensure edges have ids and styles
        if (rawData.mindMap && rawData.mindMap.edges) {
          rawData.mindMap.edges = rawData.mindMap.edges.map((edge: any, i: number) => ({
            ...edge,
            id: edge.id || `e-${edge.source}-${edge.target}-${i}`,
            animated: true,
            style: { stroke: "#f59e0b" }
          }));
        }

        setData(rawData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-transparent relative overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-rose-500/10 rounded-full blur-[120px]" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10 max-w-sm"
        >
          <div className="relative w-24 h-24 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-zinc-800" />
            <div className="absolute inset-0 rounded-full border-4 border-amber-500 border-t-transparent animate-spin" />
            <div className="absolute inset-3 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <BrainCircuit className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-black text-white mb-2">Analyzing Your Paper</h2>
          <p className="text-zinc-400 text-sm font-medium">AI is reading and understanding the paper. This takes 5–30 seconds...</p>
          <div className="mt-8 space-y-3 text-left bg-white/[0.03] border border-white/5 rounded-2xl p-5">
            {[
              { label: "Extracting content", done: true },
              { label: "Identifying key concepts", done: true },
              { label: "Parsing equations & methods", done: false },
              { label: "Building mind map", done: false },
              { label: "Generating learning cards", done: false },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${step.done ? "bg-emerald-500/20" : "bg-amber-500/20"}`}>
                  {step.done ? (
                    <span className="text-emerald-400 text-xs">✓</span>
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  )}
                </div>
                <span className={step.done ? "text-zinc-400 line-through decoration-zinc-600" : "text-white font-medium"}>{step.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-transparent relative overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[100px]" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="z-10 max-w-md">
          <div className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-6">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-black text-white mb-3">Analysis Failed</h2>
          <p className="text-zinc-400 mb-2 font-medium">{error || "Could not load the analysis."}</p>
          <p className="text-zinc-600 text-sm mb-8">This is usually caused by an invalid API key or quota limit. Check the server logs for details.</p>
          <div className="flex gap-3 justify-center">
            <Link href="/">
              <Button className="bg-gradient-to-r from-amber-500 to-orange-600 text-zinc-950 font-bold rounded-xl px-6">Try Again</Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" className="rounded-xl border-zinc-700 text-zinc-300 hover:bg-zinc-800 px-6">Dashboard</Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Back Bar */}
      <div className="bg-zinc-900/50 backdrop-blur-xl border-b border-zinc-800 px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center text-sm text-zinc-400 hover:text-amber-400 transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Home
          </Link>
          <Badge variant="secondary" className="text-xs bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Analysis Complete ✓</Badge>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 mt-8 space-y-10">

        {/* ── A. Summary Card ── */}
        <motion.div {...fadeUp}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-black text-white flex items-center">
                <Target className="w-6 h-6 mr-3 text-amber-400" /> Research Snapshot
              </h2>
              <p className="text-zinc-500 text-sm mt-1">Download and share your research journey.</p>
            </div>
            <div className="flex gap-3 print:hidden">
              <Button onClick={() => window.print()} variant="outline" className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 font-bold rounded-xl">
                <Printer className="w-4 h-4 mr-2" /> Export PDF
              </Button>
              <Button 
                onClick={handleShareImage} 
                disabled={isSharing}
                className="bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold rounded-xl shadow-lg shadow-amber-500/10 group"
              >
                {isSharing ? (
                  <>Generating Image...</>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Share Image
                  </>
                )}
              </Button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div data-sharing={isSharing} className="group/card">
                <Card className="border border-zinc-800 shadow-xl bg-zinc-900/50 backdrop-blur-sm overflow-hidden relative">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
                  {/* Branding for the shared image - visible only during capture */}
                  <div className="absolute bottom-4 right-6 text-[10px] font-black text-white/20 uppercase tracking-[0.2em] pointer-events-none opacity-0 group-data-[sharing=true]/card:opacity-100 transition-opacity">
                    PaperLens AI
                  </div>
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                      <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/20 font-bold">{data.summary.category}</Badge>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                      <Badge className="bg-orange-500/15 text-orange-400 border-orange-500/20 font-bold">{data.summary.difficulty}</Badge>
                    </motion.div>
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-xs text-zinc-500">{data.summary.authors}</motion.span>
                  </div>
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                    <CardTitle className="text-3xl md:text-4xl font-black leading-tight tracking-tight text-white">
                      {data.summary.title}
                    </CardTitle>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                    <CardDescription className="text-base md:text-lg text-zinc-400 mt-3 font-medium leading-relaxed">
                      {data.summary.oneLiner}
                    </CardDescription>
                  </motion.div>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-800">
                  <div>
                    <h4 className="flex items-center text-xs font-black text-zinc-500 uppercase tracking-wider mb-2">
                      <Hash className="w-3.5 h-3.5 mr-1.5" /> Problem Solved
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">{data.summary.problem}</p>
                  </div>
                  <div>
                    <h4 className="flex items-center text-xs font-black text-zinc-500 uppercase tracking-wider mb-2">
                      <Lightbulb className="w-3.5 h-3.5 mr-1.5" /> Method Used
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">{data.summary.method}</p>
                  </div>
                </CardContent>
                </Card>
              </div>
            </div>

            <Card className="border border-zinc-800 shadow-md overflow-hidden flex flex-col bg-zinc-900/50">
              <CardHeader className="bg-gradient-to-br from-zinc-800 to-zinc-900 text-white pb-5">
                <CardTitle className="text-base flex items-center justify-between">
                  <span className="flex items-center"><BookOpen className="w-4 h-4 mr-2" /> Source</span>
                  <a href="https://arxiv.org/abs/1706.03762" target="_blank" className="text-zinc-400 hover:text-amber-400 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex-1 bg-zinc-900/80 flex flex-col items-center justify-center min-h-[220px] relative">
                <div className="text-center p-6 space-y-3">
                  <div className="w-32 h-40 bg-zinc-800 border border-zinc-700 rounded-lg shadow-sm mx-auto flex flex-col items-center justify-center">
                    <BookOpen className="w-8 h-8 text-zinc-600 mb-2" />
                    <div className="w-16 h-1 bg-zinc-700 rounded mb-1" />
                    <div className="w-12 h-1 bg-zinc-700 rounded mb-1" />
                    <div className="w-14 h-1 bg-zinc-700 rounded" />
                  </div>
                  <p className="text-xs text-zinc-500 font-semibold">PDF Preview</p>
                </div>
                <a
                  href="https://arxiv.org/abs/1706.03762"
                  target="_blank"
                  className="w-full p-4 bg-zinc-800/50 border-t border-zinc-800 text-center text-sm font-semibold text-amber-400 hover:text-amber-300 hover:bg-zinc-800 transition-all flex items-center justify-center"
                >
                  View on arXiv <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* ── B. Key Concepts ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
          <Card className="border border-zinc-800 shadow-md bg-zinc-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-xl font-bold flex items-center text-white">
                <Sparkles className="w-5 h-5 mr-2 text-amber-400" /> Key Concepts
              </CardTitle>
              <CardDescription className="text-zinc-500">Core topics and ideas discussed in this paper</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2.5">
                {data.concepts.map((c: string, i: number) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Badge variant="secondary" className="px-4 py-2 text-sm font-semibold bg-zinc-800 text-zinc-300 border-zinc-700 hover:bg-amber-500/10 hover:text-amber-400 hover:border-amber-500/20 transition-colors cursor-default">
                      {c}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── C. Math Made Simple ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.15 }}>
          <Card className="border border-amber-500/20 shadow-xl bg-gradient-to-br from-zinc-900 via-zinc-900 to-amber-950/20 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
              <Sigma className="w-80 h-80 text-amber-400" />
            </div>
            <CardHeader className="relative z-10">
              <CardTitle className="text-2xl md:text-3xl font-black flex items-center text-white">
                <Sigma className="w-7 h-7 mr-3 text-amber-400" /> Math Made Simple
              </CardTitle>
              <CardDescription className="text-amber-400/50 font-medium">
                The key equation behind this paper, explained for beginners.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 space-y-8">
              {!data.math || !data.math.equation ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-zinc-800/50 rounded-full flex items-center justify-center border border-zinc-700">
                    <Sigma className="w-8 h-8 text-zinc-500" />
                  </div>
                  <p className="text-zinc-400 font-medium">No major mathematical equation found in this paper.</p>
                </div>
              ) : (
                <>
                  {/* Equation */}
                  <div className="bg-zinc-800/80 p-6 md:p-8 rounded-2xl shadow-sm border border-amber-500/10 text-center">
                    <code className="text-xl md:text-2xl font-mono text-amber-400 font-bold tracking-wide">
                      {data.math.equation}
                    </code>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Left: Meaning + Steps */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="font-bold text-white mb-2 text-sm uppercase tracking-wider">What it means</h4>
                        <p className="text-zinc-400 leading-relaxed">{data.math.meaning}</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-3 text-sm uppercase tracking-wider">Step-by-Step</h4>
                        <ol className="space-y-3">
                          {data.math.steps.map((step: string, i: number) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="shrink-0 w-7 h-7 bg-gradient-to-br from-amber-500 to-orange-600 text-zinc-950 rounded-full flex items-center justify-center text-xs font-bold">
                                {i + 1}
                              </span>
                              <span className="text-sm text-zinc-400 pt-1 leading-relaxed">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    {/* Right: Symbols + Human */}
                    <div className="space-y-6">
                      <div className="bg-zinc-800/60 p-6 rounded-2xl shadow-sm border border-zinc-700">
                        <h4 className="font-bold text-white border-b border-zinc-700 pb-2 mb-4 text-sm uppercase tracking-wider">
                          Symbol Glossary
                        </h4>
                        <ul className="space-y-3">
                          {data.math.symbols.map((s: any, i: number) => (
                            <li key={i} className="flex text-sm">
                              <span className="font-mono font-bold text-amber-400 w-16 shrink-0">{s.sym}</span>
                              <span className="text-zinc-400 leading-relaxed">{s.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-gradient-to-br from-amber-600 to-orange-700 text-white p-6 rounded-2xl shadow-lg">
                        <h4 className="font-bold mb-2 flex items-center text-sm uppercase tracking-wider">
                          <Lightbulb className="w-4 h-4 mr-2 text-yellow-200" /> In Plain English
                        </h4>
                        <p className="text-amber-100 text-sm leading-relaxed">{data.math.human}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* ── E. Mind Map ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
          <Card className="border border-zinc-800 shadow-lg bg-zinc-900/50 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center text-white">
                <BrainCircuit className="w-5 h-5 mr-2 text-amber-400" /> Concept Mind Map
              </CardTitle>
              <CardDescription className="text-zinc-500">Interactive visual breakdown of the paper&apos;s architecture. Drag and zoom to explore.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 border-t border-zinc-800">
              <div className="h-[420px] w-full">
                <ReactFlow
                  nodes={data.mindMap.nodes}
                  edges={data.mindMap.edges}
                  fitView
                  className="bg-slate-900/80 backdrop-blur-sm"
                  proOptions={{ hideAttribution: true }}
                >
                  <Background gap={20} size={1} color="#27272a" />
                  <Controls className="bg-zinc-800 shadow-md rounded-lg border border-zinc-700" />
                </ReactFlow>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── F. Interactive Quiz ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.22 }}>
          {data.quiz && data.quiz.length > 0 && <QuizSection quizData={data.quiz} />}
        </motion.div>

        {/* ── G. Visual Learning Cards ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.25 }}>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-white flex items-center">
                  <GraduationCap className="w-7 h-7 mr-3 text-amber-400" /> Visual Learning Cards
                </h2>
                <p className="text-zinc-400 mt-1">Quick memory aids — each card answers one important question.</p>
              </div>
              <Badge variant="secondary" className="hidden sm:flex bg-zinc-800 text-zinc-400 border-zinc-700">{data.learningCards.length} Cards</Badge>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.learningCards.map((card: any, i: number) => {
                const colorMap: Record<string, { bg: string; iconBg: string; iconText: string; border: string; qColor: string }> = {
                  amber: { bg: "bg-amber-500/5", iconBg: "bg-amber-500/15", iconText: "text-amber-400", border: "border-amber-500/15", qColor: "text-amber-400" },
                  orange: { bg: "bg-orange-500/5", iconBg: "bg-orange-500/15", iconText: "text-orange-400", border: "border-orange-500/15", qColor: "text-orange-400" },
                  rose: { bg: "bg-rose-500/5", iconBg: "bg-rose-500/15", iconText: "text-rose-400", border: "border-rose-500/15", qColor: "text-rose-400" },
                  emerald: { bg: "bg-emerald-500/5", iconBg: "bg-emerald-500/15", iconText: "text-emerald-400", border: "border-emerald-500/15", qColor: "text-emerald-400" },
                  violet: { bg: "bg-violet-500/5", iconBg: "bg-violet-500/15", iconText: "text-violet-400", border: "border-violet-500/15", qColor: "text-violet-400" },
                };
                const c = colorMap[card.color] || colorMap.amber;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -4 }}
                  >
                    <Card className={`border ${c.border} shadow-sm hover:shadow-lg transition-all h-full ${c.bg} bg-zinc-900/30`}>
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className={`w-10 h-10 ${c.iconBg} rounded-xl flex items-center justify-center mb-4`}>
                          {(() => {
                            const IconComponent = iconMap[card.icon] || HelpCircle;
                            return <IconComponent className={`w-5 h-5 ${c.iconText}`} />;
                          })()}
                        </div>
                        <h3 className={`text-base font-bold ${c.qColor} mb-3 leading-snug`}>
                          {card.question}
                        </h3>
                        <p className="text-zinc-400 text-sm leading-relaxed flex-1">
                          {card.answer}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ── G. Related Topics ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
          <Card className="border border-zinc-800 shadow-sm bg-zinc-900/30">
            <CardContent className="p-8">
              <h4 className="text-xs font-black text-zinc-500 uppercase tracking-wider mb-5 flex items-center">
                <ChevronRight className="w-4 h-4 mr-1" /> Explore Related Topics
              </h4>
              <div className="flex flex-wrap gap-3">
                {data.relatedTopics.map((topic: any, i: number) => (
                  <a
                    key={i}
                    href={topic.url}
                    target="_blank"
                    className="px-5 py-2.5 bg-zinc-800/50 border border-zinc-700 rounded-full text-sm font-semibold text-zinc-300 hover:border-amber-500/30 hover:text-amber-400 hover:bg-amber-500/5 hover:shadow-sm transition-all inline-flex items-center"
                  >
                    {topic.label}
                    <ArrowUpRight className="w-3 h-3 ml-1.5 opacity-50" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div {...fadeUp} transition={{ delay: 0.35 }} className="text-center pt-8">
          <p className="text-zinc-500 mb-4 font-medium">Want to analyze another paper?</p>
          <Link href="/">
            <Button className="px-8 py-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-zinc-950 font-bold shadow-lg shadow-amber-500/20 text-base hover:shadow-amber-500/30">
              Analyze Another Paper <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
      {/* ── Spotify Wrapped Style Share Template (Hidden from UI, used for capture) ── */}
      <div className="fixed left-[-9999px] top-0 pointer-events-none">
        <div 
          ref={shareRef}
          className="w-[1080px] h-[1920px] bg-[#1a0a1a] flex flex-col items-center justify-between p-20 relative overflow-hidden"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {/* Background Decorative Orbs */}
          <div className="absolute top-[-10%] right-[-10%] w-[800px] h-[800px] bg-amber-500/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] bg-orange-600/10 rounded-full blur-[100px]" />
          
          <div className="relative z-10 w-full flex flex-col h-full items-center justify-between">
            {/* Header */}
            <div className="text-center space-y-6 pt-10">
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="p-4 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-xl">
                  <BrainCircuit className="w-12 h-12 text-white" />
                </div>
                <span className="text-4xl font-black text-white tracking-tight">PaperLens AI</span>
              </div>
              <div className="h-[2px] w-32 bg-amber-500/30 mx-auto" />
            </div>

            {/* Main Content Card */}
            <div className="w-full bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[60px] p-16 shadow-2xl space-y-12 flex flex-col justify-center min-h-[1000px]">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="px-6 py-2 bg-amber-500/20 text-amber-400 border border-amber-500/20 rounded-full text-2xl font-bold uppercase tracking-wider">
                    {data.summary.category}
                  </span>
                  <span className="px-6 py-2 bg-orange-500/20 text-orange-400 border border-orange-500/20 rounded-full text-2xl font-bold uppercase tracking-wider">
                    {data.summary.difficulty}
                  </span>
                </div>
                <h1 className="text-8xl font-black text-white leading-[1.1] tracking-tighter">
                  {data.summary.title}
                </h1>
                <p className="text-3xl text-zinc-500 font-medium">
                  By {data.summary.authors}
                </p>
              </div>

              <div className="space-y-8 pt-8 border-t border-white/10">
                <div className="space-y-4">
                  <h4 className="text-amber-400 text-2xl font-black uppercase tracking-[0.2em]">Key Takeaway</h4>
                  <p className="text-5xl text-white font-bold leading-tight">
                    "{data.summary.oneLiner}"
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-12 pt-8">
                  <div className="space-y-3">
                    <h4 className="text-zinc-600 text-xl font-bold uppercase tracking-wider">The Problem</h4>
                    <p className="text-2xl text-zinc-400 leading-relaxed">{data.summary.problem}</p>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-zinc-600 text-xl font-bold uppercase tracking-wider">The Methodology</h4>
                    <p className="text-2xl text-zinc-400 leading-relaxed">{data.summary.method}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pb-10 space-y-4">
              <p className="text-2xl text-zinc-500 font-medium tracking-wide">
                Analyzed with precision by <span className="text-white font-bold">PaperLens AI</span>
              </p>
              <p className="text-xl text-amber-500/40 uppercase font-black tracking-[0.4em]">
                paperlens.ai
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
