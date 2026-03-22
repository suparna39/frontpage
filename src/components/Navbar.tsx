"use client"

import { Shield } from "lucide-react"
import Link from "next/link"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/50 border-b border-white/5">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full border-[1.5px] border-emerald-500 flex items-center justify-center bg-emerald-950/30">
          <Shield className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">HELIX</span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-emerald-100/70">
        <Link href="#" className="hover:text-white transition-colors">Home</Link>
        <Link href="#" className="hover:text-white transition-colors">Features</Link>
        <Link href="#" className="hover:text-white transition-colors">How It Works</Link>
        <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
      </div>

      <div className="flex items-center gap-4">
        <button className="text-sm font-medium text-emerald-100/70 hover:text-white transition-colors">
          Sign In
        </button>
        <button className="h-9 px-5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold tracking-tight transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)]">
          Get Started
        </button>
      </div>
    </nav>
  )
}
