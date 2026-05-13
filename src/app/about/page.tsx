"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  BrainCircuit, Target, Sparkles, BookOpen, Network, GraduationCap,
  Zap, Eye, Users, ArrowRight, Lightbulb, Shield
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  { icon: Eye, title: "Visual Summaries", desc: "Card-based summaries with category, difficulty, and key metrics at a glance.", iconColor: "text-amber-400", bgColor: "bg-amber-500/10" },
  { icon: BrainCircuit, title: "AI-Powered Analysis", desc: "Google Gemini extracts themes, methods, and insights from any research paper.", iconColor: "text-rose-400", bgColor: "bg-rose-500/10" },
  { icon: Network, title: "Interactive Mind Maps", desc: "React Flow-powered node graphs help you visualize paper architecture.", iconColor: "text-emerald-400", bgColor: "bg-emerald-500/10" },
  { icon: Target, title: "Math Made Simple", desc: "Equations explained symbol-by-symbol in plain, beginner-friendly language.", iconColor: "text-orange-400", bgColor: "bg-orange-500/10" },
  { icon: GraduationCap, title: "Learning Flashcards", desc: "5 key Q&A cards to test your understanding and build memory.", iconColor: "text-pink-400", bgColor: "bg-pink-500/10" },
  { icon: Zap, title: "Lightning Fast", desc: "Async processing delivers results in under 30 seconds, not minutes.", iconColor: "text-yellow-400", bgColor: "bg-yellow-500/10" },
];

const timeline = [
  { year: "Phase 1", title: "Core Product", desc: "Text & URL input, AI analysis, visual result page with all sections." },
  { year: "Phase 2", title: "PDF & Mind Maps", desc: "PDF upload, text extraction, interactive React Flow mind maps." },
  { year: "Phase 3", title: "Dashboard & History", desc: "Paper library, search, status tracking, and retry capabilities." },
  { year: "Phase 4", title: "Advanced Features", desc: "Chat with paper, quiz generation, PDF export, and collaborative features." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.07]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-zinc-950" />
        </div>
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-rose-500/8 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[35%] h-[35%] bg-amber-400/8 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "2s" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/15">
              <Sparkles className="w-4 h-4 mr-2" /> About Us
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight text-white">
              Making Research{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 animate-gradient">
                Accessible
              </span>{" "}
              for Everyone
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              PaperLens AI was built with one mission: help students, junior engineers, and curious minds understand complex research papers without spending hours decoding jargon and equations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Cards */}
      <section className="py-20 px-6 relative z-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Lightbulb,
              title: "Our Mission",
              desc: "Democratize access to academic knowledge by making research papers visually digestible and beginner-friendly.",
              gradient: "from-amber-400 to-orange-600",
              iconColor: "text-amber-300",
              bgColor: "bg-gradient-to-br from-amber-500/20 to-orange-500/5",
              borderColor: "group-hover:border-amber-500/30"
            },
            {
              icon: Users,
              title: "Who It's For",
              desc: "Students, junior engineers, self-learners, and researchers who want to quickly grasp any paper's core ideas.",
              gradient: "from-rose-400 to-pink-600",
              iconColor: "text-rose-300",
              bgColor: "bg-gradient-to-br from-rose-500/20 to-pink-500/5",
              borderColor: "group-hover:border-rose-500/30"
            },
            {
              icon: Shield,
              title: "Our Approach",
              desc: "We combine state-of-the-art AI with thoughtful UX design to create explanations that actually make sense.",
              gradient: "from-emerald-400 to-teal-600",
              iconColor: "text-emerald-300",
              bgColor: "bg-gradient-to-br from-emerald-500/20 to-teal-500/5",
              borderColor: "group-hover:border-emerald-500/30"
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, ease: "easeOut" }}
            >
              <Card className={`border border-white/5 shadow-2xl overflow-hidden h-full bg-white/[0.02] backdrop-blur-3xl hover:bg-white/[0.04] transition-all duration-500 group ${card.borderColor}`}>
                <div className={`h-1.5 bg-gradient-to-r ${card.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500`} />
                <CardContent className="p-10">
                  <div className={`w-16 h-16 ${card.bgColor} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-translate-y-1 group-hover:rotate-3 transition-all duration-500 border border-white/10 shadow-inner`}>
                    <card.icon className={`w-8 h-8 ${card.iconColor}`} />
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-white tracking-tight">{card.title}</h3>
                  <p className="text-zinc-400 leading-relaxed font-medium">{card.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/95 to-zinc-950" />
        </div>
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">Packed with Features</h2>
            <p className="text-zinc-400 max-w-lg mx-auto">
              Every feature is designed to help you learn faster and understand deeper.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-amber-500/20 transition-all group"
              >
                <div className={`w-12 h-12 ${f.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon className={`w-6 h-6 ${f.iconColor}`} />
                </div>
                <h3 className="font-bold text-lg mb-2 text-white">{f.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/15">Roadmap</Badge>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Product Roadmap</h2>
            <p className="text-zinc-400">Our vision for PaperLens AI in four phases.</p>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-zinc-800" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 relative"
                >
                  <div className="shrink-0 w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center text-zinc-950 text-xs font-black z-10 shadow-lg shadow-amber-500/20">
                    {i + 1}
                  </div>
                  <Card className="flex-1 border border-zinc-800 shadow-sm hover:shadow-md hover:shadow-amber-500/5 transition-all bg-zinc-900/50">
                    <CardContent className="p-6">
                      <Badge variant="secondary" className="mb-2 text-xs bg-zinc-800 text-zinc-400 border-zinc-700">{item.year}</Badge>
                      <h3 className="font-bold text-lg text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-zinc-400">{item.desc}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Creator Card */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="border border-zinc-800 shadow-xl bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
              <CardContent className="p-10">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-6 flex items-center justify-center text-zinc-950 text-2xl font-black shadow-lg shadow-amber-500/30">
                  DG
                </div>
                <h3 className="text-2xl font-black text-white mb-1">Divanshu Gokharu</h3>
                <p className="text-zinc-400 font-medium mb-4">Full-Stack Engineer • AI Enthusiast</p>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-md mx-auto mb-6">
                  Built PaperLens AI as an engineering assignment to showcase product thinking, UI quality, AI integration, and full-stack execution capabilities.
                </p>
                <div className="flex justify-center gap-3">
                  <a href="mailto:divanshugokharu10222@gmail.com">
                    <Button className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-zinc-950 font-bold shadow-md shadow-amber-500/20">
                      Get in Touch <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button variant="outline" className="rounded-full font-semibold border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white">
                      Contact Page
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </>
  );
}
