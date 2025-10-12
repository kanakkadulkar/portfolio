"use client"

import { useEffect, useMemo, useRef, useState } from "react"

type ScrollTerminalProps = {
  targetSectionId?: string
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
      '  name: "Kanak Kadulkar",',
      '  role: "Full-Stack & AI Engineer",',
      '  interests: ["Computer Vision", "ML", "Product"],',
      "  strengths: {",
      '    frontend: ["React", "Next.js", "Tailwind"],',
      '    backend: ["APIs", "Node", "FastAPI"],',
      '    ai: ["Machine Learning", "Deep Learning","LLM","CV", "NLP"],',
      "  },",
      '  values: ["accessibility", "performance", "clean UX"],',
      '  lookingFor: "Internships and impactful collaborations",',
      "};",
    ],
    []
  )

  const codeLines = codeLinesProp ?? defaultLines
  const totalChars = useMemo(
    () => codeLines.reduce((acc, line) => acc + line.length + 1, 0),
    [codeLines]
  )

  const [revealCount, setRevealCount] = useState(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      
      rafRef.current = requestAnimationFrame(() => {
        const section = document.getElementById(targetSectionId)
        if (!section) return

        const rect = section.getBoundingClientRect()
        const viewportH = window.innerHeight

        const visible = clamp(
          Math.min(Math.max(viewportH - rect.top, 0), viewportH + rect.height),
          0,
          viewportH + rect.height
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

  const rendered = useMemo(() => {
    let remaining = revealCount
    const parts: { line: string; partial: boolean }[] = []

    for (const line of codeLines) {
      const lenWithNL = line.length + 1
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

  return (
    <div
      className={`rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-950/60 to-black/80 backdrop-blur-md sticky top-20 shadow-[0_0_60px_-12px_rgba(168,85,247,0.3)] transition-all duration-300 hover:shadow-[0_0_80px_-10px_rgba(168,85,247,0.4)] hover:border-purple-500/50 ${className || ""}`}
    >
      {/* Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-purple-500/20 bg-black/30">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="text-xs text-gray-300 font-mono">about.ts</div>
      </div>

      {/* Code Content */}
      <div className="relative">
        <pre className="font-mono text-sm leading-6 text-gray-200 px-4 py-3 overflow-hidden min-h-[250px]">
          {rendered.map((part, idx) => (
            <code key={idx} className="block">
              {part.line}
              {part.partial && (
                <span className="inline-block w-0.5 h-4 bg-lime-400 ml-1 animate-pulse" />
              )}
            </code>
          ))}
        </pre>

        {/* Gradient Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/80 to-transparent" />
      </div>
    </div>
  )
}

export default ScrollTerminal
