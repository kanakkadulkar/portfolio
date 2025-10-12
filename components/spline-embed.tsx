"use client"
import { cn } from "@/lib/utils"

type SplineEmbedProps = {
  url: string
  className?: string
  title?: string
}

export function SplineEmbed({ url, className, title = "Spline scene" }: SplineEmbedProps) {
  const src = url.endsWith("/") || url.includes(".splinecode") ? url : `${url}/`
  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden rounded-lg border border-border",
        "bg-[color:var(--card)] shadow-[0_0_28px_rgba(22,255,154,0.12)]",
        className,
      )}
    >
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        allow="autoplay; fullscreen; vr; xr-spatial-tracking"
        style={{ border: "0" }}
      />
    </div>
  )
}
