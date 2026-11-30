import { cv } from './data/cv'
import Nav from './components/Nav'
import Header from './components/Header'
import Impact from './components/Impact'
import Process from './components/Process'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import BeyondWork from './components/BeyondWork'
import Contact from './components/Contact'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <>
      <Nav name={cv.name} />
      <main>
        <Header cv={cv} />
        <Impact />
        <Process />
        <Skills />
        <Experience />
        <Education />
        <BeyondWork />
        <Contact cv={cv} />
      </main>
      <footer className="pb-10 text-center text-sm text-muted">
        © {new Date().getFullYear()} {cv.name} · {cv.location}
      </footer>
      <ScrollToTop cv={cv} />
    </>
  )
}
