"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { BrainCircuit, Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Signup failed");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-transparent relative overflow-hidden">
      {/* Premium Decorative background orbs */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-gradient-to-tr from-rose-500/20 to-pink-500/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="flex items-center justify-center mb-10 space-x-3">
          <div className="p-3.5 bg-gradient-to-br from-amber-400 to-orange-600 rounded-2xl shadow-xl shadow-amber-500/20">
            <BrainCircuit className="w-8 h-8 text-zinc-950" />
          </div>
          <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-100 to-amber-500 tracking-tight">PaperLens AI</span>
        </div>

        <Card className="border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-2xl shadow-2xl shadow-black/50 overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 opacity-80" />
          <CardHeader className="space-y-2 pb-6 pt-8">
            <CardTitle className="text-3xl font-black text-white flex items-center justify-center">
              Create Account <Sparkles className="w-6 h-6 ml-2 text-amber-400 animate-pulse" />
            </CardTitle>
            <CardDescription className="text-zinc-400 text-center text-base">
              Join the future of research analysis today
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-5 px-8">
              {error && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm font-semibold flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mr-2 animate-pulse" />
                  {error}
                </motion.div>
              )}
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest pl-1">Full Name</label>
                <Input
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-900/50 border-slate-800/80 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 h-12 rounded-xl transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest pl-1">Email Address</label>
                <Input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-slate-900/50 border-slate-800/80 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 h-12 rounded-xl transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest pl-1">Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-900/50 border-slate-800/80 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 h-12 rounded-xl transition-all"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black text-zinc-500 uppercase tracking-widest pl-1">Confirm Password</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="bg-slate-900/50 border-slate-800/80 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50 h-12 rounded-xl transition-all"
                  required
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col space-y-6 px-8 pb-10 pt-4">
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-400 hover:via-orange-400 hover:to-rose-400 text-zinc-950 font-black text-lg h-14 rounded-xl shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all hover:-translate-y-0.5"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Create Account"}
              </Button>
              <p className="text-center text-sm text-zinc-500 font-medium">
                Already have an account?{" "}
                <Link href="/login" className="text-amber-400 hover:text-amber-300 font-bold ml-1 transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-amber-400 after:scale-x-0 hover:after:scale-x-100 after:origin-bottom-right hover:after:origin-bottom-left after:transition-transform after:duration-300">
                  Sign in instead
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
