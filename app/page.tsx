import { StarfieldCanvas } from "@/components/starfield-canvas"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Projects } from "@/components/projects-grid"
import { Timeline } from "@/components/timeline"
import { TechStack } from "@/components/tech-stack"
import { Achievements } from "@/components/achievements"
import { ContactSection } from "@/components/contact-section"
import { About } from "@/components/about"
import { ScrollTerminal } from "@/components/scroll-terminal"


export default function Page() {
  return (
    <main className="relative min-h-screen">
      {/* Fixed animated star background */}
      <StarfieldCanvas />


      {/* Navbar */}
      <Navbar />


      {/* Sections */}
      <section id="home" className="relative">
        <Hero />
      </section>


      {/* Scroll-controlled terminal between Home and About */}
      <section id="terminal" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ScrollTerminal
            // control typing based on About section scroll progress
            targetSectionId="about"
            className="w-full md:max-w-3xl mx-auto"
          />
        </div>
      </section>


      <section id="about" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <About />
        </div>
      </section>


      <section id="projects" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Projects />
        </div>
      </section>


      <section id="timeline" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Timeline />
        </div>
      </section>


      <section id="tech" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <TechStack />
        </div>
      </section>


      <section id="achievements" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Achievements />
        </div>
      </section>


      <section id="contact" className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <ContactSection />
        </div>
      </section>
    </main>
  )
}
