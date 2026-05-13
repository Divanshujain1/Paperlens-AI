"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, BrainCircuit, BarChart3, Sparkles, ArrowRight, Upload, Search, Lightbulb, ExternalLink, Globe } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const steps = [
  {
    number: "01",
    icon: Upload,
    title: "Add Your Paper",
    description: "Paste raw text, upload a PDF document, or simply enter an arXiv / bioRxiv URL. We support multiple input formats so you can add any paper in the way that's easiest for you.",
    gradient: "from-amber-500 to-orange-500",
    iconColor: "text-amber-400",
    bgColor: "bg-amber-500/10",
    badgeBg: "bg-amber-500/10 text-amber-400",
    details: ["Plain text / Abstract", "PDF Upload (up to 20MB)", "arXiv, bioRxiv, Semantic Scholar URLs"],
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "AI Analyzes",
    description: "Our AI engine (powered by Google Gemini) reads the paper, identifies key concepts, extracts mathematical equations, and builds a conceptual structure of the paper's architecture.",
    gradient: "from-rose-500 to-pink-500",
    iconColor: "text-rose-400",
    bgColor: "bg-rose-500/10",
    badgeBg: "bg-rose-500/10 text-rose-400",
    details: ["Key concept extraction", "Math equation parsing", "Structure identification"],
  },
  {
    number: "03",
    icon: Search,
    title: "Processing Pipeline",
    description: "The analysis runs asynchronously in the background. You'll see real-time progress as the system moves through each processing stage — from content extraction to mind map generation.",
    gradient: "from-violet-500 to-purple-500",
    iconColor: "text-violet-400",
    bgColor: "bg-violet-500/10",
    badgeBg: "bg-violet-500/10 text-violet-400",
    details: ["Async background processing", "Real-time status updates", "Automatic retry on failure"],
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Visual Explanation",
    description: "The final result is a beautifully designed visual explanation page. Summary cards, concept tags, math breakdowns, interactive mind maps, and learning flashcards — all in one place.",
    gradient: "from-emerald-500 to-teal-500",
    iconColor: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    badgeBg: "bg-emerald-500/10 text-emerald-400",
    details: ["Summary & concept cards", "Math Made Simple section", "Interactive React Flow mind map", "Learning flashcards"],
  },
];

const techStack = [
  { name: "Next.js", desc: "App Router + SSR", icon: "⚡" },
  { name: "PostgreSQL", desc: "Database", icon: "🗃️" },
  { name: "Prisma", desc: "ORM", icon: "🔗" },
  { name: "Google Gemini", desc: "AI Engine", icon: "🧠" },
  { name: "React Flow", desc: "Mind Maps", icon: "🗺️" },
  { name: "Framer Motion", desc: "Animations", icon: "✨" },
  { name: "Tailwind CSS", desc: "Styling", icon: "🎨" },
  { name: "Shadcn UI", desc: "Components", icon: "🧩" },
];

export default function HowItWorksPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-20 px-6 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-zinc-950" />
        </div>
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-amber-500/8 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[35%] bg-orange-400/8 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "2s" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/15">
              <BarChart3 className="w-4 h-4 mr-2" /> Step-by-Step Guide
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-white">
              How <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">PaperLens AI</span> Works
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              From paper input to visual understanding — our pipeline is designed to be fast, smart, and beautifully presented.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Supported Platforms */}
      <section className="py-12 px-6 relative z-10 border-y border-white/5 bg-slate-900/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest mb-8">Works seamlessly with any URL from</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "arXiv", url: "https://arxiv.org", color: "from-red-500/20 to-red-500/5", border: "hover:border-red-500/30", text: "text-red-400" },
              { name: "alphaXiv", url: "https://www.alphaxiv.org", color: "from-blue-500/20 to-blue-500/5", border: "hover:border-blue-500/30", text: "text-blue-400" },
              { name: "bioRxiv", url: "https://www.biorxiv.org", color: "from-green-500/20 to-green-500/5", border: "hover:border-green-500/30", text: "text-green-400" },
              { name: "Semantic Scholar", url: "https://www.semanticscholar.org", color: "from-purple-500/20 to-purple-500/5", border: "hover:border-purple-500/30", text: "text-purple-400" }
            ].map((platform, i) => (
              <motion.a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`group flex items-center justify-between p-6 rounded-2xl border border-white/5 bg-gradient-to-br ${platform.color} ${platform.border} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl`}
              >
                <div className="flex items-center gap-3">
                  <Globe className={`w-5 h-5 ${platform.text} opacity-70 group-hover:opacity-100 transition-opacity`} />
                  <span className={`font-black text-lg ${platform.text} tracking-tight`}>{platform.name}</span>
                </div>
                <ExternalLink className={`w-4 h-4 ${platform.text} opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300`} />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto space-y-12">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <Card className="border border-white/5 shadow-2xl overflow-hidden bg-white/[0.02] backdrop-blur-3xl hover:bg-white/[0.04] transition-all duration-500 group relative">
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${step.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                <CardContent className="p-8 md:p-12 flex flex-col md:flex-row gap-10 items-start relative z-10">
                  <div className="shrink-0">
                    <div className={`w-20 h-20 bg-gradient-to-br ${step.bgColor} rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 border border-white/10 shadow-inner`}>
                      <step.icon className={`w-10 h-10 ${step.iconColor}`} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`text-xs uppercase tracking-widest font-black px-4 py-1.5 rounded-full ${step.badgeBg} border border-white/10 shadow-sm`}>
                        Step {step.number}
                      </span>
                    </div>
                    <h3 className="text-3xl font-black mb-4 text-white tracking-tight">{step.title}</h3>
                    <p className="text-zinc-400 leading-relaxed mb-6 font-medium text-lg">{step.description}</p>
                    <div className="flex flex-wrap gap-2.5">
                      {step.details.map((detail, j) => (
                        <Badge key={j} variant="secondary" className="bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 font-semibold border-white/10 transition-colors px-3 py-1">
                          {detail}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/95 to-zinc-950" />
        </div>
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="max-w-5xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">Built With Modern Tech</h2>
            <p className="text-zinc-400 max-w-lg mx-auto">
              Every layer of the stack is chosen for speed, reliability, and developer experience.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {techStack.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 hover:border-amber-500/20 transition-all"
              >
                <span className="text-3xl mb-3 block">{tech.icon}</span>
                <p className="font-bold text-white">{tech.name}</p>
                <p className="text-sm text-zinc-400">{tech.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Try It Yourself</h2>
          <p className="text-zinc-400 mb-8">
            Upload any research paper and see the magic happen in under 30 seconds.
          </p>
          <Link href="/">
            <Button className="text-lg px-8 py-6 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-zinc-950 font-bold shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30">
              Analyze a Paper <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </>
  );
}
