"use client"
import dynamic from "next/dynamic"
const Spline = dynamic(() => import("@splinetool/react-spline"), { ssr: false })

export function SplineScene() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-10 pointer-events-none [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.6),black_60%,rgba(0,0,0,0.9))]"
    >
      <Spline scene="https://prod.spline.design/iB9cu5ew2h518nBb/scene.splinecode" />
    </div>
  )
}
