"use client"

import { useEffect, useRef } from "react"

/**
 * Full-screen fixed canvas with animated bouncing stars.
 * Stars are purple with varying opacity, move slowly, and bounce at edges.
 */
export function StarfieldCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Resize to fill viewport
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    // Create stars
    type Star = { x: number; y: number; r: number; vx: number; vy: number; a: number }
    const stars: Star[] = []
    const STAR_COUNT = 240
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        a: 0.5 + Math.random() * 0.5, // 0.5 - 1.0 opacity
      })
    }

    // Bubbles: larger translucent circles with interactivity
    type Bubble = { x: number; y: number; r: number; baseR: number; vx: number; vy: number; a: number }
    const bubbles: Bubble[] = []
    const BUBBLE_COUNT = 30
    const rnd = (min: number, max: number) => Math.random() * (max - min) + min
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      const baseR = rnd(24, 60)
      bubbles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: baseR,
        baseR,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        a: 0.08, // subtle
      })
    }

    // Mouse tracking for interactivity
    const mouse = { x: -9999, y: -9999 }
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseleave", onLeave)

    let raf = 0
    const PURPLE = "rgba(168, 85, 247, 1)" // #a855f7
    const draw = () => {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const s of stars) {
        // move
        s.x += s.vx
        s.y += s.vy

        // bounce at edges
        if (s.x < 0 || s.x > canvas.width) s.vx *= -1
        if (s.y < 0 || s.y > canvas.height) s.vy *= -1

        // draw
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.closePath()
        ctx.fillStyle = `rgba(168, 85, 247, ${s.a})` // purple with varying alpha
        ctx.shadowColor = PURPLE
        ctx.shadowBlur = 4
        ctx.fill()
      }

      // Draw and animate interactive bubbles
      for (const b of bubbles) {
        // move
        b.x += b.vx
        b.y += b.vy

        // gentle edge bounce
        if (b.x - b.r < 0 || b.x + b.r > canvas.width) b.vx *= -1
        if (b.y - b.r < 0 || b.y + b.r > canvas.height) b.vy *= -1

        // mouse interaction (repel + size glow)
        const dx = b.x - mouse.x
        const dy = b.y - mouse.y
        const dist = Math.hypot(dx, dy)
        const influence = 140
        if (dist < influence) {
          // repel
          const force = (influence - dist) / influence // 0..1
          const normX = dx / (dist || 1)
          const normY = dy / (dist || 1)
          b.vx += normX * force * 0.25
          b.vy += normY * force * 0.25
          // size glow
          b.r = Math.min(b.baseR * 1.6, b.r + 0.8)
        } else {
          // ease back to base radius
          b.r += (b.baseR - b.r) * 0.02
        }

        // render bubble with radial gradient and subtle glow
        const grad = ctx.createRadialGradient(b.x, b.y, b.r * 0.2, b.x, b.y, b.r)
        grad.addColorStop(0, "rgba(168,85,247,0.25)")
        grad.addColorStop(1, "rgba(168,85,247,0.0)")
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.shadowColor = PURPLE
        ctx.shadowBlur = 12
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
      // Cleanup mouse listeners
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseleave", onLeave)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" />
}
