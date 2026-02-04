import React from 'react'
import Navigation from './components/Navigation'
import Hero3D from './components/Hero3D'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative">
      <Navigation />
      <Hero3D />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
