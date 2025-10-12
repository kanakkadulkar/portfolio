import Link from "next/link"

export function ContactSection() {
  return (
    <footer className="space-y-8" role="contentinfo" aria-label="Contact and footer">
      <div>
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-balance text-purple-400">
          {"Let's Connect •"}
        </h2>
        <div className="mt-6 border-t border-purple-500/30" />
      </div>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Left */}
        <div className="space-y-4">
          <p className="text-2xl md:text-3xl text-gray-200">
            {"Let's create something "}
            <span className="text-purple-400 font-semibold">amazing</span>
            {" together!"}
          </p>
          <div className="space-y-1">
            <a href="mailto:you@example.com" className="text-purple-400 hover:text-purple-300">
              kanakkadulkar@gmail.com
            </a>
            <div>
              <a href="tel:+11234567890" className="text-purple-400 hover:text-purple-300">
                +918530126999
              </a>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="grid gap-6">
          <div>
            <h3 className="text-purple-400 font-semibold">Location</h3>
            <p className="text-gray-400">Mumbai, India</p>
          </div>

          <div>
            <h3 className="text-purple-400 font-semibold">Follow Me</h3>
            <div className="mt-2 flex flex-wrap gap-3">
              {[
                { href: "https://github.com/kanakkadulkar", label: "GitHub" },
                { href: "https://www.linkedin.com/in/kanak-kadulkar-47b373289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", label: "LinkedIn" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="px-4 py-2 rounded-md border border-purple-500/30 bg-purple-600/20 text-purple-200 hover:bg-purple-600/30 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-purple-500/30 text-center text-gray-400">
        © {new Date().getFullYear()} Stoinstrom. All rights reserved.
      </div>
    </footer>
  )
}
