import ScrollTerminal from "./scroll-terminal"

export function About() {
  return (
    <section id="about" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4">
        <header className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-balance">
            <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-500 to-purple-900">
              About Me
            </span>
          </h2>
        </header>

        <div className="grid gap-8 md:grid-cols-2 items-start">
          <article className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-950/40 to-black p-6">
            <p className="text-gray-300 leading-relaxed">
              I’m a Computer Science student passionate about AI, Computer Vision, and building useful products. I enjoy
              turning ideas into impactful projects—spanning full‑stack apps, model prototyping, and polished
              interfaces.
            </p>
            <ul className="mt-5 grid gap-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-lime-400" />
                Focused on practical AI with measurable outcomes.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-lime-400" />
                Comfortable across the stack: APIs, frontends, deployment.
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-lime-400" />
                Obsessed with performance, accessibility, and clean UX.
              </li>
            </ul>
          </article>

          <aside className="space-y-6">
            <ScrollTerminal className="md:sticky md:top-20" />

            <div className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-950/40 to-black p-6">
              <h3 className="text-2xl font-semibold text-purple-300">Quick Facts</h3>
              <dl className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <dt className="text-gray-400">Location</dt>
                  <dd className="text-gray-200">Your City, Country</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-400">Interests</dt>
                  <dd className="text-gray-200">AI/ML, CV, Full‑Stack</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-gray-400">Currently</dt>
                  <dd className="text-gray-200">Open to internships</dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center rounded-md border border-lime-400/40 px-4 py-2 text-lime-400 hover:bg-lime-400 hover:text-black transition-colors"
                >
                  Explore Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-md border border-purple-400/40 px-4 py-2 text-purple-200 hover:bg-purple-700/25 transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
