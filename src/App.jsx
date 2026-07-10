import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
// import Readings from './components/Readings.jsx' // temporarily hidden
import ScrollClimber from './components/ScrollClimber.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useReveal } from './components/useReveal.js'

function Section({ id, label, children }) {
  return (
    <section id={id} className="section reveal">
      <div className="section-header">
        <h2>{label}</h2>
      </div>
      {children}
    </section>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <ThemeToggle />
      <ScrollClimber />

      <div className="main-content">
        <Hero />

        <main className="container">
          <nav className="jump-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            {/* <a href="#readings">Readings</a> */}
          </nav>

          {/* Professional experience comes FIRST */}
          <Section id="experience" label="Experience">
            <Experience />
          </Section>

          <Section id="projects" label="Recent Projects">
            <Projects />
          </Section>

          <Section id="skills" label="Skills & Languages">
            <Skills />
          </Section>

          <Section id="about" label="About">
            <div className="prose">
              <p>
                [I came to Penn knowing that I wanted to work at the intersection of cutting-edge software and hardware. Recently, I've been interested in learning more about distributed systems, GPU programming, hardware-software co-design, and FPGAs.]
              </p>
              <p>
                [Some fun stuff: I'm a huge Knicks, Giants, and Arsenal fan. I'm a big fan of hiking - my most recent adventure was to the summit of Mt. Timpanogos in Utah (11,752 ft).]
              </p>
            </div>
          </Section>

          {/* <Readings /> */}
        </main>
      </div>
    </>
  )
}
