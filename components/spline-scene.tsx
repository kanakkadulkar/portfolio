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

type SplineSceneProps = {
  // Pass a full .splinecode URL. We’ll default to your previous scene if not provided.
  url?: string
  className?: string
}

export function SplineScene({ url, className }: SplineSceneProps) {
  useEffect(() => {
    import("@splinetool/runtime")
      .then(() => {
        console.log("[v0] Spline web component loaded")
      })
      .catch((err) => {
        console.log("[v0] Failed to load @splinetool/runtime:", err)
      })
  }, [])

  // If a share URL without .splinecode is provided, append it for compatibility.
  const resolvedUrl =
    url && !url.endsWith(".splinecode")
      ? `${url.replace(/\/$/, "")}/scene.splinecode`
      : (url ?? "https://prod.spline.design/iB9cu5ew2h518nBb/scene.splinecode")

  return (
    // Inline container, controls size; no absolute positioning, no overlap.
    <div className={`relative w-full h-[320px] sm:h-[420px] md:h-[520px] lg:h-[600px] ${className ?? ""}`}>
      <spline-viewer
        url={resolvedUrl}
        className="block w-full h-full"
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  )
}
