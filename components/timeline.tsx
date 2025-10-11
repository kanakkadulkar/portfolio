type Item = {
  year: string
  title: string
  place: string
  desc: string
  logoSrc?: string
}

const items: Item[] = [
  {
    year: "2024–2025",
    title: "AI Intern",
    place: "AI Startup",
    desc: "Developed video analysis models.",
    logoSrc: "/ai-startup-logo.png",
  },
  {
    year: "2021–2025",
    title: "Bachelor of Computer Science",
    place: "University",
    desc: "CGPA: 3.43",
    logoSrc: "/placeholder.png",
  },
  {
    year: "2024",
    title: "TOEFL Preparation",
    place: "Self-Study",
    desc: "Graduate school applications.",
    logoSrc: "/placeholder.png",
  },
]

export function Timeline() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-balance">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-purple-600">Journey</span>
        </h2>
      </div>

      <div className="relative">
        {/* Center line */}
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-px bg-gradient-to-b from-purple-700 via-purple-500 to-purple-700"
          aria-hidden="true"
        />

        <div className="space-y-12">
          {items.map((it, idx) => {
            const isLeft = idx % 2 === 0
            return (
              <div key={it.title} className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                {/* side content */}
                <div className={["md:col-start-1", isLeft ? "" : "md:col-start-2"].join(" ")}>
                  <div className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/40 to-black p-5 transition-all duration-300 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/30">
                    <div className="flex items-center gap-3">
                      {it.logoSrc ? (
                        <img
                          src={it.logoSrc || "/placeholder.svg"}
                          alt={`${it.place} logo`}
                          width={40}
                          height={40}
                          className="rounded-md border border-purple-500/30"
                          loading="lazy"
                        />
                      ) : null}
                      <div className="flex-1">
                        <span className="text-sm text-purple-400">{it.year}</span>
                        <h3 className="text-2xl font-semibold text-purple-300 mt-1">{it.title}</h3>
                        <p className="text-sm text-purple-400">{it.place}</p>
                      </div>
                    </div>
                    <p className="text-gray-400 mt-3">{it.desc}</p>
                  </div>
                </div>

                {/* dot */}
                <div
                  className="hidden md:block absolute left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-purple-600 border-2 border-purple-400"
                  aria-hidden="true"
                />
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
