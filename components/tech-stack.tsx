type Category = {
  title: string
  skills: string[]
}

const categories: Category[] = [
  { title: "Languages", skills: ["Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frontend", skills: ["React", "Tailwind CSS", "Streamlit", "HTML/CSS"] },
  { title: "Backend", skills: ["FastAPI", "Node.js", "MongoDB", "RESTful APIs"] },
  { title: "AI/ML", skills: ["Computer Vision", "Google Vision API", "Groq API", "Gemini API"] },
  { title: "Tools", skills: ["Git", "Docker", "VS Code", "Postman"] },
]

const skillLogos: Record<string, string> = {
  Python: "/images/tech/python.jpg",
  JavaScript: "/images/tech/javascript.jpg",
  TypeScript: "/images/tech/typescript.jpg",
  SQL: "/images/tech/sql.jpg",
  React: "/images/tech/react.jpg",
  "Tailwind CSS": "/images/tech/tailwind.jpg",
  Streamlit: "/images/tech/streamlit.jpg",
  "HTML/CSS": "/images/tech/html-css.jpg",
  FastAPI: "/images/tech/fastapi.jpg",
  "Node.js": "/images/tech/nodejs.jpg",
  MongoDB: "/images/tech/mongodb.jpg",
  "RESTful APIs": "/images/tech/rest-api.jpg",
  "Computer Vision": "/images/tech/computer-vision.jpg",
  "Google Vision API": "/images/tech/google-vision-api.jpg",
  "Groq API": "/images/tech/groq.jpg",
  "Gemini API": "/images/tech/gemini.jpg",
  Git: "/images/tech/git.jpg",
  Docker: "/images/tech/docker.jpg",
}

export function TechStack() {
  return (
    <div>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-balance">
          <span className="bg-clip-text text-transparent bg-gradient-to-br from-purple-400 to-purple-600">
            Tech Stack
          </span>
        </h2>
      </div>

      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <section
            key={c.title}
            className="rounded-xl border border-purple-500/30 bg-gradient-to-b from-purple-900/20 to-black p-6 transition-all duration-300 hover:border-purple-500 hover:shadow-xl hover:shadow-purple-500/30"
            aria-labelledby={c.title.replace(/\s+/g, "-").toLowerCase()}
          >
            <h3 id={c.title.replace(/\s+/g, "-").toLowerCase()} className="text-2xl font-semibold text-purple-400">
              {c.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-2 text-xs px-3 py-1 rounded-full bg-purple-600/20 border border-purple-500/30 text-purple-300"
                >
                  <img
                    src={skillLogos[s] || "/placeholder.svg?height=20&width=20&query=technology%20logo"}
                    alt={`${s} logo`}
                    width={20}
                    height={20}
                    className="rounded-sm"
                    loading="lazy"
                  />
                  {s}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
