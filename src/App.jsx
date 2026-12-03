import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './Components/Layouts/Navbar'
import Hero from './Components/Section/Hero'
import About from './Components/Section/About'
import Skills from './Components/Section/Skills'
import Projects from './Components/Section/Projects'
import Services from './Components/Section/Services'
import Testimonials from './Components/Section/Testimonials'
import Contact from './Components/Section/Contact'
import Footer from './Components/Layouts/Footer'


import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="bg-black text-white min-h-screen">
        <Navbar />

        <main>
          <section id="home">
            <Hero />
          </section>

          <section id="about">
            <About />
          </section>

          <section id="skills">
            <Skills />
          </section>

          <section id="projects">
            <Projects />
          </section>

          <section id="services">
            <Services />
          </section>

          <section id="testimonials">
            <Testimonials />
          </section>

          <section id="contact">
            <Contact />
          </section>
        </main>
            <Footer />
      </div>
    </>
  )
}

export default App
