import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Footer from './components/Footer'
import Experience from './sections/Experience'
import Contact from './sections/Contact'
import './styles/home.css'

export default function App() {
  return <>
    <Navbar/>
    <main>
      <Hero/>
      <About/>
      <Services/>
      <Projects/>
      <Skills/>
      <Experience/>
      <Contact/>
    </main>
    <Footer/>
  </>
}
