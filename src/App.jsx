import Hero from './components/Hero.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Readings from './components/Readings.jsx'
import ScrollClimber from './components/ScrollClimber.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { useReveal } from './components/useReveal.js'
import { profile } from './data/profile.js'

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
            <a href="#about">About</a>
            <a href="#readings">Readings</a>
          </nav>

          {/* Professional experience comes FIRST */}
          <Section id="experience" label="Experience">
            <Experience />
          </Section>

          <Section id="projects" label="Selected Projects">
            <Projects />
          </Section>

          <Section id="about" label="About">
            <div className="prose">
              <p>
                [A short paragraph about you — what you like building, what
                you're into outside of work, what you're looking for. Keep it
                human. This is the place to show personality.]
              </p>
              <p>
                [Optional second paragraph — hobbies, interests, a fun fact, or
                what you're currently learning.]
              </p>
            </div>
          </Section>

          <Readings />

          <footer className="footer">
            <span>
              © {new Date().getFullYear()} {profile.name} · Built with React +
              Vite
            </span>
          </footer>
        </main>
      </div>
    </>
  )
}
