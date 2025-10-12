import { Button } from "@/components/ui/button"
import { SplineEmbed } from "@/components/spline-embed"

export function Hero() {
  return (
    <div className="relative min-h-[100dvh] flex items-center">
      {/* Ensure hero content is above the Spline layer */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 w-full">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left space-y-6">
            <h1 className="text-balance text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-500 to-purple-900">
                Kanak Kadulkar
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300">Computer Science Student &amp; AI Enthusiast</p>
            <p className="text-pretty text-gray-400 max-w-2xl md:max-w-none mx-auto md:mx-0">
              Building innovative solutions in Computer Vision, AI, and Full-Stack Development.
            </p>

            <div className="flex flex-wrap items-center md:justify-start justify-center gap-4 pt-2">
              <Button
                asChild
                className="bg-purple-700 hover:bg-purple-600 text-white border border-purple-400/30 transition-transform duration-300 hover:scale-105"
              >
                <a href="#projects">View Projects</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-purple-400/40 text-purple-200 hover:text-white hover:bg-purple-700/25 transition-transform duration-300 hover:scale-105 bg-transparent"
              >
                <a
                  href="/KanakSept25.pdf"
                  download="KanakSept25.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-lime-400/40 text-lime-400 hover:text-black hover:bg-lime-400 transition-transform duration-300 hover:scale-105 bg-transparent"
              >
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>

          <div className="w-full h-[280px] sm:h-[360px] md:h-[420px] lg:h-[520px]">
            <SplineEmbed
              url="https://my.spline.design/genkubgreetingrobot-0IxPIn7tfguAiRqNDT30praO/"
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
