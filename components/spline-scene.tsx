"use client"

import type React from "react"
import { useEffect } from "react"

// Allow JSX to recognize the custom element provided by @splinetool/runtime
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "spline-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        url?: string
      }
    }
  }
}

export function SplineScene() {
  useEffect(() => {
    // Load the Spline Web Component on the client
    import("@splinetool/runtime").catch((err) => {
      console.log("[v0] Failed to load @splinetool/runtime:", err)
    })
  }, [])

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.6),black_60%,rgba(0,0,0,0.9))]"
    >
      <spline-viewer url="https://prod.spline.design/iB9cu5ew2h518nBb/scene.splinecode" class="w-full h-full block" />
    </div>
  )
}
