/**
 * Achievements with hover/scale cards and a certifications block below.
 * Following icon guideline (no emojis), we use simple monogram icon circles.
 */
const achievements = [
  { icon: "Z", title: "ZennitUI Frontend Clash 2025", desc: "Participant" },
  { icon: "T", title: "TOEFL Preparation", desc: "Target: 30/30 Reading" },
  { icon: "M", title: "MS Applications", desc: "Top US universities" },
]

const certs = ["Computer Vision", "Full Stack Development", "ML", "Cloud Computing"]

export function Achievements() {
  return (
    <div className="space-y-10">
      <div className="text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-balance">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-purple-600">
            Achievements
          </span>
        </h2>
      </div>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
        {achievements.map((a) => (
          <article
            key={a.title}
            className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/20 to-black p-8 text-center transition-transform duration-300 hover:scale-105 hover:border-purple-500"
          >
            <div className="mx-auto mb-4 grid place-items-center w-16 h-16 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300 text-2xl font-semibold">
              {a.icon}
            </div>
            <h3 className="text-xl font-semibold text-purple-300">{a.title}</h3>
            <p className="text-gray-400 mt-1">{a.desc}</p>
          </article>
        ))}
      </div>

      {/* Certifications */}
      <section className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/20 to-black p-6">
        <h3 className="text-2xl font-semibold text-purple-400">Certifications</h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {certs.map((c) => (
            <div key={c} className="flex items-center gap-3 text-gray-300">
              <span
                className="inline-block w-4 h-4 rounded-sm bg-purple-600/90 border border-purple-500/60"
                aria-hidden="true"
              />
              <span className="text-gray-300">{c}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
