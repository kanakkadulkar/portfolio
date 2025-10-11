"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const links = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#timeline", label: "Journey" },
  { href: "#tech", label: "Tech Stack" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-lg border-b border-purple-500/30" : "bg-transparent",
      ].join(" ")}
      role="banner"
    >
      <nav className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between" aria-label="Primary">
        <Link href="#home" className="font-semibold text-xl text-purple-300 hover:text-lime-400 transition-colors">
          {"<Your Name/>"}
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-gray-300 hover:text-lime-400 transition-colors">
              {l.label}
            </Link>
          ))}
          <Button asChild className="bg-purple-700 hover:bg-purple-600 text-white border border-purple-400/30">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>

        {/* Mobile */}
        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-purple-500/30 text-gray-200 hover:text-lime-400"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1.5">
            <span className="block w-5 h-0.5 bg-current"></span>
            <span className="block w-5 h-0.5 bg-current"></span>
            <span className="block w-5 h-0.5 bg-current"></span>
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-purple-500/30 bg-black/80 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-300 hover:text-lime-400 transition-colors"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
