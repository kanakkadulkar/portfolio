"use client"

import { useEffect, useMemo, useRef, useState } from "react"

type ScrollTerminalProps = {
  // Optional: pass a specific section id to track scroll against; defaults to 'about'
  targetSectionId?: string
  // Optional: custom code lines
  codeLines?: string[]
  className?: string
}

function clamp(n: number, min = 0, max = 1) {
  return Math.min(Math.max(n, min), max)
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function ScrollTerminal({
  targetSectionId = "about",
  codeLines: codeLinesProp,
  className,
}: ScrollTerminalProps) {
  const defaultLines = useMemo(
    () => [
      "const developer = {",
      '  name: "Your Name",',
      '  role: "Full-Stack & AI Engineer",',
      '  interests: ["Computer Vision", "ML", "Product"],',
      "  strengths: {",
      '    frontend: ["React", "Next.js", "Tailwind"],',
      '    backend: ["APIs", "Node", "FastAPI"],',
      '    ai: ["Python", "OpenCV", "Groq", "Gemini"],',
      "  },",
      '  values: ["accessibility", "performance", "clean UX"],',
      '  lookingFor: "Internships and impactful collaborations",',
      "};",
    ],
    [],
  )

  const codeLines = codeLinesProp ?? defaultLines

  const totalChars = useMemo(() => codeLines.reduce((acc, line) => acc + line.length + 1, 0), [codeLines])

  // Track scroll driven reveal
  const [revealCount, setRevealCount] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const section = (typeof document !== "undefined" && document.getElementById(targetSectionId)) || null

    if (!section) return

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const rect = section.getBoundingClientRect()
        const viewportH = window.innerHeight

        // Map how much of the section is traversed across the viewport
        // visible grows from 0 -> (viewportH + sectionHeight)
        const visible = clamp(
          Math.min(Math.max(viewportH - rect.top, 0), viewportH + rect.height),
          0,
          viewportH + rect.height,
        )
        const progress = clamp(visible / (viewportH + rect.height), 0, 1)

        const eased = easeInOutCubic(progress)
        const charsToReveal = Math.floor(totalChars * eased)
        setRevealCount(charsToReveal)
      })
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [targetSectionId, totalChars])

  // Derive which lines/characters are visible from revealCount
  const rendered = useMemo(() => {
    let remaining = revealCount
    const parts: { line: string; partial: boolean }[] = []

    for (const line of codeLines) {
      const lenWithNL = line.length + 1 // include newline
      if (remaining >= lenWithNL) {
        parts.push({ line, partial: false })
        remaining -= lenWithNL
      } else if (remaining > 0) {
        const sliceLen = Math.min(remaining, line.length)
        parts.push({ line: line.slice(0, sliceLen), partial: true })
        remaining = 0
        break
      } else {
        break
      }
    }

    return parts
  }, [codeLines, revealCount])

  // Terminal window UI with macOS-style controls
  return (
    <div
      className={[
        "rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-950/60 to-black/80",
        "backdrop-blur supports-[backdrop-filter]:backdrop-blur sticky md:top-20",
        "shadow-[0_0_60px_-12px_rgba(124,58,237,0.25)]",
        className || "",
      ].join(" ")}
      role="region"
      aria-label="Scroll-controlled code terminal"
    >
      <div
        className="flex items-center justify-between px-4 py-2 border-b border-purple-500/20"
        aria-label="window controls and title bar"
      >
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" aria-label="Close" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" aria-label="Minimize" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" aria-label="Zoom" />
        </div>
        <div className="text-xs text-gray-300 font-mono">about.ts</div>
      </div>

      <div className="relative">
        <pre className="font-mono text-sm leading-6 text-gray-200 px-4 py-3 overflow-hidden" aria-live="polite">
          {rendered.map((part, idx) => (
            <code key={idx} className="block">
              {part.line}
              {!part.partial ? (
                ""
              ) : (
                <span className="inline-block w-2 bg-lime-400 ml-0.5 animate-pulse" aria-hidden="true" />
              )}
            </code>
          ))}
        </pre>

        {/* Subtle glow at the bottom to suggest more */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/70 to-transparent" />
      </div>
    </div>
  )
}

export default ScrollTerminal
