"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BrainCircuit, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    
    // Fetch session
    fetch("/api/auth/session")
      .then(res => res.json())
      .then(data => setUser(data.user));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  };

  return (
    <nav className={`w-full sticky top-0 z-50 transition-all duration-500 ${
      scrolled
        ? "bg-[#2a1a2a]/90 backdrop-blur-2xl shadow-2xl shadow-amber-900/5 border-b border-amber-500/10"
        : "bg-[#2a1a2a]/70 backdrop-blur-xl border-b border-white/5"
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2.5 group">
          <div className="p-1.5 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl shadow-lg shadow-amber-500/20 group-hover:shadow-amber-500/40 group-hover:scale-105 transition-all duration-300">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="font-extrabold text-xl tracking-tight text-white">
            Paper<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Lens</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-amber-500/15 text-amber-400"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center space-x-3">
          {user ? (
            <>
              <span className="text-sm font-medium text-zinc-500 mr-2">Hi, {user.name?.split(" ")[0]}</span>
              <button 
                onClick={handleLogout}
                className="px-5 py-2 text-sm font-bold text-zinc-300 hover:text-white transition-colors"
              >
                Log Out
              </button>
            </>
          ) : (
            <Link href="/login">
              <button className="px-6 py-2.5 text-sm font-bold text-zinc-900 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full shadow-md shadow-amber-500/20 hover:shadow-amber-500/40 hover:scale-105 transition-all duration-300">
                Log In
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden p-2 text-zinc-300" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#2a1a2a] backdrop-blur-2xl border-t border-white/5 px-6 pb-6 pt-3 space-y-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-amber-500/15 text-amber-400"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-white/5">
            {user ? (
              <button 
                onClick={handleLogout}
                className="w-full px-4 py-3 text-left text-sm font-bold text-zinc-400"
              >
                Log Out
              </button>
            ) : (
              <Link href="/login" onClick={() => setMobileOpen(false)} className="block px-4 py-3 text-sm font-bold text-amber-400">
                Log In
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
