import React, { useState, useEffect } from 'react'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Resume from './components/Resume'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'resume', 'projects', 'contact']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileSidebar = () => {
    setMobileOpen(!mobileOpen)
  }

  return (
    <div className="app-container">
      {/* Mobile Toggle Button */}
      <button 
        className="mobile-nav-toggle d-lg-none" 
        onClick={toggleMobileSidebar}
        aria-label="Toggle Navigation"
      >
        <i className={mobileOpen ? "bi bi-x fs-3" : "bi bi-list fs-3"}></i>
      </button>

      {/* Sidebar Navigation */}
      <Sidebar 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen} 
        activeSection={activeSection} 
      />

      {/* Main Sections Content */}
      <main className="main-content">
        <div id="hero">
          <Hero />
        </div>
        
        <hr className="my-5 opacity-25" />
        
        <div id="about">
          <About />
        </div>
        
        <hr className="my-5 opacity-25" />
        
        <div id="skills">
          <Skills />
        </div>
        
        <hr className="my-5 opacity-25" />
        
        <div id="resume">
          <Resume />
        </div>
        
        <hr className="my-5 opacity-25" />
        
        <div id="projects">
          <Projects />
        </div>
        
        <hr className="my-5 opacity-25" />
        
        <div id="contact">
          <Contact />
        </div>

        {/* Footer */}
        <footer className="text-center text-muted mt-5 pt-4 border-top border-secondary border-opacity-10 no-print">
          <p className="small mb-0">
            &copy; {new Date().getFullYear()} Ankit Kumar Jha. All Rights Reserved.
          </p>
          <p className="small text-secondary mt-1">
            Built with React, Vite & Bootstrap. Hosted on GitHub Pages.
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App
