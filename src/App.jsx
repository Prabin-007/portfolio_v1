import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import WebSlinger from './components/WebSlinger.jsx'
import Villain from './components/Villain.jsx'
import LevelMap from './components/LevelMap.jsx'
import ScrollTop from './components/ScrollTop.jsx'
import { About, Contact, Education, Experience, Exploring, Hobbies, Projects, Skills } from './components/Sections.jsx'

// Top-level page. A faint star layer sits behind everything; the hoodie
// guide comments from the top corner, and the snow leopard waits at Contact.
export default function App() {
  return (
    <>
      <div className="stars" aria-hidden="true" />
      <LevelMap />
      <WebSlinger />
      <Villain />
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="page">
        <Nav />
        <Hero />
        <main id="main">
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Exploring />
          <Education />
          <Hobbies />
          <Contact />
        </main>
      </div>
      <ScrollTop />
    </>
  )
}
