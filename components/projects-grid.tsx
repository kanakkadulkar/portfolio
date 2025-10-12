import Image from "next/image"
import Link from "next/link"

type Project = {
  title: string
  description: string
  tech: string[]
  href: string
  image: string  // Added image prop
  imgAlt: string
}

const projects: Project[] = [
  {
    title: "OpenLense",
    description: "Computer vision application with FastAPI backend. Multi convo chatbot where we can chat with living/non living things around us",
    tech: ["FastAPI", "Google Vision API", "React", "Groq API"],
    href: "https://github.com/kanakkadulkar/OpenLense-Media.Net",
    image: "/images/projects/open.png",  // Path relative to public folder
    imgAlt: "OpenLense project showing computer vision interface",
  },
  { 
    title: "Dyslexia Aid",
    description: "A comprehensive dyslexia detection system using eye movement tracking, handwriting analysis, and speech-to-text processing.",
    tech: ["YOLO", "Whisper", "OCR", "Computer Vision", "Python"],
    href: "https://github.com/kanakkadulkar/Dyslexia-Aid",
    image: "/images/projects/dys.jpg",
    imgAlt: "DyslexiaAid project showing eye tracking interface",
  },
  {
    title: "Water Level Monitor",
    description: "IoT project with ultrasonic sensors. Our system uses ML algorithm to detect any anomaly and then give real-time alerts",
    tech: ["IoT", "Python", "Machine Learning", "Hardware", "Arduino"],
    href: "https://github.com/yourusername/water-monitor",
    image: "/images/projects/Anomaly.jpg",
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
            <div className="relative overflow-hidden rounded-lg bg-purple-900/20">
              <Image
                src={p.image}
                alt={p.imgAlt}
                width={768}
                height={384}
                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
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
                <Link 
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-400 hover:text-purple-300 inline-flex items-center gap-1 transition-colors"
                >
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
