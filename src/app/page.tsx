"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  FileText, Link as LinkIcon, UploadCloud, Sparkles, BrainCircuit,
  BookOpen, Network, Clock, CheckCircle2, Target, ArrowRight,
  Zap, GraduationCap, BarChart3, Eye
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const processingSteps = [
  { text: "Initializing AI engines...", icon: "⚙️" },
  { text: "Extracting paper content...", icon: "📄" },
  { text: "Finding key themes and ideas...", icon: "🔍" },
  { text: "Decoding complex mathematics...", icon: "🧮" },
  { text: "Generating visual mind map...", icon: "🧠" },
  { text: "Preparing your personalized summary...", icon: "✨" },
];

const stats = [
  { value: "10K+", label: "Papers Analyzed", icon: BookOpen },
  { value: "50+", label: "Research Fields", icon: BarChart3 },
  { value: "< 30s", label: "Avg. Processing", icon: Zap },
  { value: "95%", label: "User Satisfaction", icon: GraduationCap },
];

export default function Home() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("text");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let pollInterval: NodeJS.Timeout;

    if (isProcessing) {
      // Fake progress & steps animation
      const stepInterval = setInterval(() => {
        setCurrentStepIndex((prev) => (prev < processingSteps.length - 1 ? prev + 1 : prev));
      }, 3000);

      const progressInterval = setInterval(() => {
        setProgress((prev) => (prev < 90 ? prev + 2 : prev)); // Stall at 90% until backend finishes
      }, 500);

      return () => {
        clearInterval(stepInterval);
        clearInterval(progressInterval);
      };
    }
  }, [isProcessing]);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleAnalyze = async () => {
    if (!title) return alert("Please provide a paper title");
    if (activeTab === "text" && !content) return alert("Please paste paper content");
    if (activeTab === "url" && !url) return alert("Please provide a valid URL");
    if (activeTab === "pdf" && !file) return alert("Please upload a PDF");
    
    setIsProcessing(true);
    setProgress(0);
    setCurrentStepIndex(0);

    try {
      let inputData = "";
      if (activeTab === "text") inputData = content;
      if (activeTab === "url") inputData = url;
      if (activeTab === "pdf" && file) inputData = await fileToBase64(file);

      // 1. Create Job
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          inputType: activeTab.toUpperCase(),
          inputData,
        }),
      });

      if (!res.ok) {
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const errorData = await res.json();
          const fullError = `${errorData.error}: ${errorData.message}\n${errorData.details || ""}`;
          throw new Error(fullError);
        } else {
          const errorText = await res.text();
          console.error("Server returned non-JSON error:", errorText.substring(0, 200));
          throw new Error(`Server Error (${res.status}): The server returned an unexpected response format.`);
        }
      }
      const { jobId } = await res.json();

      // 2. Poll Job Status
      const poll = async () => {
        try {
          const statusRes = await fetch(`/api/analyze/${jobId}`);
          const job = await statusRes.json();
          console.log(`[Poll] Job ${jobId} Status: ${job.status}`);

          if (job.status === "COMPLETED") {
            setProgress(100);
            setTimeout(() => router.push(`/result/${jobId}`), 500);
          } else if (job.status === "FAILED") {
            alert(`Analysis failed: ${job.error}`);
            setIsProcessing(false);
          } else if (job.status === "PROCESSING") {
            setCurrentStepIndex(1); // AI is Analyzing
            setProgress(40);
            setTimeout(poll, 2000);
          } else {
            setTimeout(poll, 2000); // Pending
          }
        } catch (e) {
          console.error("Polling error:", e);
          setTimeout(poll, 2000);
        }
      };

      poll();

    } catch (error) {
      console.error(error);
      alert("Something went wrong starting the analysis.");
      setIsProcessing(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 md:py-32 px-4 md:px-8">
        {/* Hero background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-zinc-950" />
        </div>

        {/* Animated glow orbs */}
        <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-[-15%] right-[-10%] w-[45%] h-[45%] bg-orange-500/10 rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-[30%] right-[-5%] w-[30%] h-[30%] bg-rose-500/8 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "4s" }} />

        {/* Floating decorative shapes */}
        <div className="absolute top-20 left-[10%] w-16 h-16 border-2 border-amber-500/20 rounded-2xl rotate-12 animate-float opacity-40" />
        <div className="absolute bottom-20 right-[15%] w-10 h-10 bg-amber-500/20 rounded-full animate-float-slow opacity-30" />
        <div className="absolute top-[50%] left-[5%] w-8 h-8 bg-orange-500/20 rounded-lg rotate-45 animate-float-reverse opacity-25" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-[30%] right-[8%] w-12 h-12 border border-amber-400/15 rounded-full animate-morph opacity-20" />

        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <Badge className="mb-6 px-4 py-2 bg-amber-500/10 text-amber-400 border-amber-500/20 text-sm font-bold shadow-sm hover:bg-amber-500/15 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" /> AI-Powered Research Assistant
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.1] text-white">
              Understand Any Paper{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 animate-gradient">
                in Seconds
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Paste, upload, or link a research paper. PaperLens AI visually breaks it down into summaries, mind-maps, math explanations, and learning flashcards.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button 
                variant="outline" 
                onClick={() => router.push('/result/demo')}
                className="rounded-full border-amber-500/30 text-amber-400 hover:bg-amber-500/10 font-bold px-8 py-6 text-lg"
              >
                <Eye className="w-5 h-5 mr-2" /> View Live Demo
              </Button>
            </div>
          </motion.div>

          {/* Main Form / Processing */}
          <AnimatePresence mode="wait">
            {isProcessing ? (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-xl mx-auto"
              >
                <Card className="border border-zinc-800 shadow-2xl bg-zinc-900/90 backdrop-blur-xl">
                  <CardContent className="p-12 flex flex-col items-center justify-center text-center space-y-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-amber-500 rounded-full animate-pulse-ring opacity-30" />
                      <div className="p-5 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-full relative shadow-inner border border-amber-500/20">
                        <BrainCircuit className="w-10 h-10 text-amber-400 animate-pulse" />
                      </div>
                    </div>
                    <div className="space-y-5 w-full">
                      <h3 className="text-2xl font-extrabold tracking-tight text-white">Analyzing Your Paper</h3>
                      <Progress value={progress} className="h-2.5 w-full bg-zinc-800 rounded-full overflow-hidden" />
                      
                      {/* Step indicators */}
                      <div className="space-y-3 text-left pt-2">
                        {processingSteps.map((step, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: i <= currentStepIndex ? 1 : 0.3, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center space-x-3"
                          >
                            <span className="text-lg">{i <= currentStepIndex ? step.icon : "⏳"}</span>
                            <span className={`text-sm font-medium ${i <= currentStepIndex ? "text-zinc-200" : "text-zinc-600"}`}>
                              {step.text}
                            </span>
                            {i < currentStepIndex && <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto" />}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full max-w-2xl mx-auto"
              >
                <Card className="border border-zinc-800/80 shadow-2xl bg-zinc-900/80 backdrop-blur-xl overflow-hidden ring-1 ring-white/5">
                  <CardHeader className="pb-5 bg-gradient-to-r from-zinc-900 to-zinc-900/50 border-b border-zinc-800">
                    <CardTitle className="text-2xl font-bold flex items-center text-white">
                      <BookOpen className="w-5 h-5 mr-2 text-amber-400" /> Add Your Paper
                    </CardTitle>
                    <CardDescription className="text-base text-zinc-500">
                      Upload a PDF, paste a link, or enter raw text to begin analysis.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="title" className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                          Paper Title
                        </Label>
                        <Input
                          id="title"
                          placeholder="e.g. Attention Is All You Need"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="bg-zinc-800/50 text-lg py-6 focus-visible:ring-amber-500 focus-visible:bg-zinc-800 border-zinc-700 transition-all text-white placeholder:text-zinc-600"
                        />
                      </div>

                      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="grid w-full grid-cols-3 p-1.5 bg-zinc-800/50 rounded-xl h-auto">
                          <TabsTrigger value="text" className="rounded-lg py-3 font-semibold text-zinc-400 data-[state=active]:text-amber-400 data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all">
                            <FileText className="w-4 h-4 mr-2" /> Text
                          </TabsTrigger>
                          <TabsTrigger value="url" className="rounded-lg py-3 font-semibold text-zinc-400 data-[state=active]:text-amber-400 data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all">
                            <LinkIcon className="w-4 h-4 mr-2" /> URL
                          </TabsTrigger>
                          <TabsTrigger value="pdf" className="rounded-lg py-3 font-semibold text-zinc-400 data-[state=active]:text-amber-400 data-[state=active]:bg-zinc-800 data-[state=active]:shadow-sm transition-all">
                            <UploadCloud className="w-4 h-4 mr-2" /> PDF
                          </TabsTrigger>
                        </TabsList>

                        <div className="mt-6">
                          <TabsContent value="text" className="mt-0">
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                              <Label htmlFor="content" className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                                Paste Abstract or Full Text
                              </Label>
                              <Textarea
                                id="content"
                                placeholder="Paste the introduction, abstract, or full paper text here..."
                                className="min-h-[180px] resize-y bg-zinc-800/50 text-base focus-visible:ring-amber-500 focus-visible:bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                              />
                            </motion.div>
                          </TabsContent>

                          <TabsContent value="url" className="mt-0">
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                              <Label htmlFor="url-input" className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                                Paper URL
                              </Label>
                              <Input
                                id="url-input"
                                type="url"
                                placeholder="https://arxiv.org/abs/1706.03762"
                                className="bg-zinc-800/50 py-6 text-base focus-visible:ring-amber-500 focus-visible:bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                              />
                              <p className="text-sm text-zinc-500 mt-2 flex items-center">
                                <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-400" /> Supports arXiv, alphaXiv, bioRxiv, Semantic Scholar
                              </p>
                            </motion.div>
                          </TabsContent>

                          <TabsContent value="pdf" className="mt-0">
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                              <Label className="text-sm font-bold uppercase tracking-wider text-zinc-500">
                                Upload PDF Document
                              </Label>
                              <div
                                className="border-2 border-dashed border-zinc-700 rounded-2xl p-10 flex flex-col items-center justify-center bg-zinc-800/30 hover:bg-amber-500/5 hover:border-amber-500/40 transition-all cursor-pointer group"
                                onClick={() => document.getElementById("pdf-upload")?.click()}
                              >
                                <div className="p-4 bg-zinc-800 rounded-2xl mb-4 shadow-sm group-hover:scale-110 group-hover:shadow-md group-hover:bg-amber-500/10 transition-all duration-300">
                                  <UploadCloud className="w-8 h-8 text-amber-400" />
                                </div>
                                <p className="text-base font-bold mb-1 text-zinc-300">
                                  {file ? file.name : "Click to upload or drag & drop"}
                                </p>
                                <p className="text-sm text-zinc-600">PDF up to 20MB supported</p>
                                <input
                                  id="pdf-upload"
                                  type="file"
                                  accept=".pdf"
                                  className="hidden"
                                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                                />
                              </div>
                            </motion.div>
                          </TabsContent>
                        </div>
                      </Tabs>

                      <Button
                        onClick={handleAnalyze}
                        className="w-full text-lg py-7 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-zinc-950 shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.01] font-bold cursor-pointer"
                      >
                        <Sparkles className="w-5 h-5 mr-2" /> Analyze Paper Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative border-y border-zinc-800/60 py-16 px-6 overflow-hidden bg-zinc-900/30">
        <div className="absolute inset-0 z-0 opacity-[0.03]">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&q=80&auto=format&fit=crop" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-amber-400" />
              </div>
              <p className="text-3xl md:text-5xl font-black text-white group-hover:text-amber-400 transition-colors">{stat.value}</p>
              <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why PaperLens AI */}
      <section className="py-24 px-6 relative">
        {/* Background image accent */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.03]"
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/15">Features</Badge>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Why PaperLens AI?</h2>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
              Research papers shouldn&apos;t feel like deciphering hieroglyphics. We extract what matters.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Save Hours of Reading",
                desc: "Get the one-line summary, the problem solved, and core methodology in 10 seconds flat.",
                gradient: "from-amber-500 to-orange-500",
                iconColor: "text-amber-400",
                bgColor: "bg-amber-500/10",
              },
              {
                icon: Target,
                title: "Demystify Complex Math",
                desc: "We extract the core equations and explain every symbol in plain, beginner-friendly English.",
                gradient: "from-rose-500 to-pink-500",
                iconColor: "text-rose-400",
                bgColor: "bg-rose-500/10",
              },
              {
                icon: Network,
                title: "Interactive Mind Maps",
                desc: "Visualize architecture and concepts through dynamic, connected node graphs you can explore.",
                gradient: "from-emerald-500 to-teal-500",
                iconColor: "text-emerald-400",
                bgColor: "bg-emerald-500/10",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Card className="border border-zinc-800 shadow-sm hover:shadow-xl hover:shadow-amber-500/5 transition-all duration-300 h-full bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
                  <div className={`h-1.5 bg-gradient-to-r ${feature.gradient}`} />
                  <CardContent className="pt-8 pb-8 px-8">
                    <div className={`w-14 h-14 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                    <p className="text-zinc-500 leading-relaxed">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/95 to-zinc-950" />
        </div>

        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">What You Get</h2>
            <p className="text-lg text-zinc-400 max-w-xl mx-auto">
              Every analysis produces a rich, visual breakdown of the research paper.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Eye, title: "Summary Card", desc: "Title, category, difficulty, one-line summary at a glance" },
              { icon: BookOpen, title: "Key Concepts", desc: "Important topics as scannable chips and tags" },
              { icon: Target, title: "Math Made Simple", desc: "Equations broken down symbol by symbol" },
              { icon: Network, title: "Mind Map", desc: "Interactive node graph of paper concepts" },
              { icon: GraduationCap, title: "Learning Cards", desc: "Flashcard-style Q&A for memory retention" },
              { icon: Zap, title: "Related Topics", desc: "Curated suggestions for deeper learning" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-amber-500/20 transition-all group"
              >
                <item.icon className="w-8 h-8 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg mb-2 text-white">{item.title}</h3>
                <p className="text-zinc-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80&auto=format&fit=crop" 
            alt="" 
            className="w-full h-full object-cover opacity-[0.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2a1a2a] via-transparent to-[#2a1a2a]" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto relative z-10"
        >
          <Badge className="mb-6 bg-amber-500/10 text-amber-400 border-amber-500/20">Join the Future of Learning</Badge>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8 leading-tight">
            Ready to decode your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">next research paper?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-12 max-w-xl mx-auto leading-relaxed">
            Join thousands of researchers and students using PaperLens AI to understand complex topics 10x faster.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-lg px-10 py-8 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-zinc-950 shadow-2xl shadow-amber-500/20 font-black hover:scale-105 transition-all group"
            >
              Start Analyzing Now <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Link href="/how-it-works">
              <Button variant="outline" className="text-lg px-10 py-8 rounded-full border-zinc-700 text-zinc-300 hover:bg-white/5 hover:text-white font-bold backdrop-blur-sm transition-all h-auto">
                Explore Documentation
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
