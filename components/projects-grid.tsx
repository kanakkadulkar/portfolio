import Image from "next/image"
import Link from "next/link"

type Project = {
  title: string
  description: string
  tech: string[]
  href: string
  imgAlt: string
}

const projects: Project[] = [
  {
    title: "OpenLense",
    description: "Computer vision application with FastAPI backend.",
    tech: ["FastAPI", "Google Vision API", "React"],
    href: "#",
    imgAlt: "OpenLense project preview",
  },
  {
    title: "Dyslexia Aid",
    description: "A comprehensive dyslexia detection system using eye movement tracking, handwriting analysis, and speech-to-text processing. [cite: 28]",
    tech: ["YOLO", "Whisper", "OCR", "Computer Vision"],
    href: "#",
    imgAlt: "DyslexiaAid project preview",
  },
  {
    title: "Water Level Monitor",
    description: "IoT project with ultrasonic sensors.",
    tech: ["IoT", "Python", "Hardware"],
    href: "#",
    imgAlt: "Water level monitor preview with realtime alert mechanism",
  },
]

export function Projects() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-balance">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-purple-600">
            Projects
          </span>
        </h2>
        <p className="text-gray-400 mt-2">Building innovative solutions with cutting-edge technology</p>
      </div>

      <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.title}
            className="group relative rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/20 to-black p-4 transition-all duration-300 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/50"
          >
            <div className="relative overflow-hidden rounded-lg">
              <Image
                src="/project-preview-image.jpg"
                alt={p.imgAlt}
                width={768}
                height={384}
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>

            <div className="mt-4 space-y-2">
              <h3 className="text-2xl font-semibold text-purple-300">{p.title}</h3>
              <p className="text-gray-400 line-clamp-3">{p.description}</p>
              <div className="flex flex-wrap gap-2 pt-2">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-2">
                <Link href={p.href} className="text-purple-400 hover:text-purple-300 inline-flex items-center gap-1">
                  View Project →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
