"use client";

import Link from "next/link";
import { BrainCircuit, Mail, ArrowUpRight } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#2a1a2a] text-zinc-400 relative overflow-hidden">
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
      
      {/* Floating orbs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl animate-glow-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: "2s" }} />

      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-5">
              <div className="p-1.5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl">
                <BrainCircuit className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl text-white">PaperLens AI</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Making complex research accessible and visual. Built for students, by a student engineer.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-3">
              <li><Link href="/how-it-works" className="text-sm hover:text-amber-400 transition-colors">How It Works</Link></li>
              <li><Link href="/dashboard" className="text-sm hover:text-amber-400 transition-colors">Dashboard</Link></li>
              <li><Link href="/about" className="text-sm hover:text-amber-400 transition-colors">About</Link></li>
              <li><Link href="/contact" className="text-sm hover:text-amber-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Paper Sources</h4>
            <ul className="space-y-3">
              <li><a href="https://arxiv.org" target="_blank" className="text-sm hover:text-amber-400 transition-colors inline-flex items-center">arXiv <ArrowUpRight className="w-3 h-3 ml-1" /></a></li>
              <li><a href="https://www.alphaxiv.org" target="_blank" className="text-sm hover:text-amber-400 transition-colors inline-flex items-center">alphaXiv <ArrowUpRight className="w-3 h-3 ml-1" /></a></li>
              <li><a href="https://www.biorxiv.org" target="_blank" className="text-sm hover:text-amber-400 transition-colors inline-flex items-center">bioRxiv <ArrowUpRight className="w-3 h-3 ml-1" /></a></li>
              <li><a href="https://www.semanticscholar.org" target="_blank" className="text-sm hover:text-amber-400 transition-colors inline-flex items-center">Semantic Scholar <ArrowUpRight className="w-3 h-3 ml-1" /></a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Get In Touch</h4>
            <a
              href="mailto:divanshugokharu10222@gmail.com"
              className="inline-flex items-center space-x-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 px-4 py-3 rounded-xl transition-all group mb-4"
            >
              <Mail className="w-4 h-4 text-amber-400 group-hover:text-amber-300" />
              <span className="text-sm font-medium text-zinc-200">divanshugokharu10222@gmail.com</span>
            </a>
            <div className="mt-4">
              <a
                href="https://github.com"
                target="_blank"
                className="inline-flex items-center space-x-2 text-sm text-zinc-500 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-zinc-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} PaperLens AI — Engineering Assignment by Divanshu Gokharu</p>
          <div className="flex items-center space-x-1">
            <span>Crafted with</span>
            <span className="text-amber-400 font-semibold">Next.js</span>
            <span>•</span>
            <span className="text-orange-400 font-semibold">Tailwind</span>
            <span>•</span>
            <span className="text-rose-400 font-semibold">Plum UI</span>
            <span>•</span>
            <span className="text-yellow-400 font-semibold">Gemini AI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
