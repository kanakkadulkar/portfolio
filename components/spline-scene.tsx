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
    import("@splinetool/runtime")
      .then(() => {
        console.log("[v0] Spline web component loaded")
        const el = document.querySelector("spline-viewer") as HTMLElement | null
        if (el) {
          const rect = el.getBoundingClientRect()
          console.log("[v0] Spline rect:", rect)
        } else {
          console.log("[v0] Spline element not found in DOM yet")
        }
      })
      .catch((err) => {
        console.log("[v0] Failed to load @splinetool/runtime:", err)
      })
  }, [])

  return (
    <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none">
      <spline-viewer
        url="https://prod.spline.design/iB9cu5ew2h518nBb/scene.splinecode"
        className="block w-full h-full opacity-80"
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  )
}
