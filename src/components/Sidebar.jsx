import React from 'react'
import profilePic from '../assets/img/ankit_profile.jpg'

function Sidebar({ mobileOpen, setMobileOpen, activeSection }) {
  const navItems = [
    { id: 'hero', label: 'Home', icon: 'bi-house' },
    { id: 'about', label: 'About', icon: 'bi-person' },
    { id: 'skills', label: 'Skills', icon: 'bi-hdd-network' },
    { id: 'resume', label: 'Resume', icon: 'bi-file-earmark-text' },
    { id: 'projects', label: 'Projects', icon: 'bi-folder' },
    { id: 'contact', label: 'Contact', icon: 'bi-envelope' },
  ]

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <aside className={`sidebar-wrapper ${mobileOpen ? 'show' : ''} no-print`}>
      <div>
        {/* Profile Section */}
        <div className="text-center mb-4">
          <div className="profile-pic-container">
            <div className="profile-pic-blob">
              <img src={profilePic} alt="Ankit Kumar Jha Profile" />
            </div>
          </div>
          <h4 className="text-white mt-3 mb-1">Ankit Kumar Jha</h4>
          <span className="badge bg-secondary bg-opacity-20 text-info border border-info border-opacity-25 px-3 py-2 rounded-pill small">
            Aspiring Software Engineer
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`nav-link-custom ${activeSection === item.id ? 'active' : ''}`}
                >
                  <i className={`bi ${item.icon}`}></i>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Social Links & Resume Button */}
      <div className="mt-4">
        <div className="social-links text-center mb-3">
          <a href="https://linkedin.com/in/ankit-kumar-jha-a8b1832a8" target="_blank" rel="noreferrer" title="LinkedIn">
            <i className="bi bi-linkedin"></i>
          </a>
          <a href="https://github.com/ankitj1105" target="_blank" rel="noreferrer" title="GitHub">
            <i className="bi bi-github"></i>
          </a>
          <a href="mailto:jhaankit0110@gmail.com" title="Email">
            <i className="bi bi-envelope-fill"></i>
          </a>
          <a href="tel:+91993986230" title="Call Me">
            <i className="bi bi-telephone-fill"></i>
          </a>
        </div>
        
        <div className="d-grid">
          <a 
            href="/portfolio/Ankit_Kumar_Jha_Resume.pdf" 
            download="Ankit_Kumar_Jha_Resume.pdf"
            className="btn btn-primary btn-sm rounded-pill py-2 shadow-sm d-flex align-items-center justify-content-center gap-2"
          >
            <i className="bi bi-download"></i> Download Resume
          </a>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
