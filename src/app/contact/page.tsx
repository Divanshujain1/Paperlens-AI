"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageSquare, Send, MapPin, Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Open email client with pre-filled data
    const subject = encodeURIComponent(`PaperLens AI — Message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:divanshugokharu10222@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80&auto=format&fit=crop"
            alt=""
            className="w-full h-full object-cover opacity-[0.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950/90 to-zinc-950" />
        </div>
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-rose-500/8 rounded-full blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[35%] bg-amber-400/8 rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: "2s" }} />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-6 bg-rose-500/10 text-rose-400 border-rose-500/20 hover:bg-rose-500/15">
              <MessageSquare className="w-4 h-4 mr-2" /> Contact
            </Badge>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight text-white">
              Let&apos;s{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 animate-gradient">
                Connect
              </span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              Have questions about PaperLens AI, want to discuss the engineering, or interested in collaboration? I&apos;d love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Cards + Form */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Quick Info Cards */}
          <div className="grid sm:grid-cols-3 gap-5 mb-12">
            {[
              {
                icon: Mail,
                title: "Email",
                value: "divanshugokharu10222@gmail.com",
                link: "mailto:divanshugokharu10222@gmail.com",
                iconColor: "text-amber-400",
                bgColor: "bg-amber-500/10",
              },
              {
                icon: MapPin,
                title: "Location",
                value: "India",
                link: null,
                iconColor: "text-emerald-400",
                bgColor: "bg-emerald-500/10",
              },
              {
                icon: Clock,
                title: "Response Time",
                value: "Within 24 hours",
                link: null,
                iconColor: "text-violet-400",
                bgColor: "bg-violet-500/10",
              },
            ].map((info, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border border-zinc-800 shadow-sm hover:shadow-md hover:shadow-amber-500/5 transition-all bg-zinc-900/50 h-full">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className={`w-11 h-11 ${info.bgColor} rounded-xl flex items-center justify-center shrink-0`}>
                      <info.icon className={`w-5 h-5 ${info.iconColor}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-1">{info.title}</p>
                      {info.link ? (
                        <a href={info.link} className="text-sm font-semibold text-white hover:text-amber-400 transition-colors break-all">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-white">{info.value}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <div className="grid md:grid-cols-5 gap-8">
            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border border-zinc-800 shadow-xl bg-zinc-900/50 backdrop-blur-sm overflow-hidden">
                <div className="h-1.5 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500" />
                <CardContent className="p-8">
                  {submitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 bg-emerald-500/15 rounded-full mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                      </div>
                      <h3 className="text-2xl font-bold text-white">Email Client Opened!</h3>
                      <p className="text-zinc-400 max-w-sm mx-auto">
                        Your default email app should have opened with the message pre-filled. Just hit send!
                      </p>
                      <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4 rounded-full border-zinc-700 text-zinc-300 hover:bg-zinc-800">
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Name</Label>
                          <Input
                            id="name"
                            required
                            placeholder="Your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="bg-zinc-800/50 py-5 focus-visible:ring-amber-500 border-zinc-700 text-white placeholder:text-zinc-600"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="bg-zinc-800/50 py-5 focus-visible:ring-amber-500 border-zinc-700 text-white placeholder:text-zinc-600"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message" className="text-sm font-bold text-zinc-500 uppercase tracking-wider">Message</Label>
                        <Textarea
                          id="message"
                          required
                          placeholder="Tell me what's on your mind..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="min-h-[140px] bg-zinc-800/50 focus-visible:ring-amber-500 border-zinc-700 resize-none text-white placeholder:text-zinc-600"
                        />
                      </div>
                      <Button
                        type="submit"
                        className="w-full py-6 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-zinc-950 font-bold shadow-lg shadow-amber-500/20 text-base"
                      >
                        <Send className="w-4 h-4 mr-2" /> Send via Email
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Side Info */}
            <motion.div
              className="md:col-span-2 space-y-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border border-zinc-800 shadow-sm bg-zinc-900/80 backdrop-blur-sm overflow-hidden">
                <CardContent className="p-8">
                  <h3 className="font-bold text-lg mb-4 text-white">Why reach out?</h3>
                  <ul className="space-y-4">
                    {[
                      "Discuss the architecture & decisions",
                      "Request a feature or report a bug",
                      "Collaboration & opportunities",
                      "Ask about the AI prompt design",
                      "General feedback on the product",
                    ].map((reason, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border border-amber-500/20 shadow-sm bg-amber-500/5">
                <CardContent className="p-6">
                  <p className="text-sm font-semibold text-amber-400 mb-2">💡 Quick Tip</p>
                  <p className="text-sm text-amber-200/60 leading-relaxed">
                    For the fastest response, include specifics about what you&apos;d like to discuss — whether it&apos;s the tech stack, design choices, or AI prompt engineering.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
