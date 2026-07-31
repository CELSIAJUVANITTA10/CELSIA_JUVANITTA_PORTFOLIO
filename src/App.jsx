import Navbar from './components/Navbar.jsx'
import TraceLine from './components/TraceLine.jsx'
import Hero from './components/Hero.jsx'
import Education from './components/Education.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Achievements from './components/Achievements.jsx'
import Certifications from './components/Certifications.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <div className="grid-bg"></div>
      <Navbar />
      <TraceLine />
      <main>
        <Hero />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Certifications />
        <Footer />
      </main>
    </>
  )
}
