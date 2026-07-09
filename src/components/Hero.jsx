import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import profilePic from '../assets/img/ankit_profile.jpg'

function Hero() {
  const words = ["Aspiring Software Engineer", "Flutter Engineer", "Full-Stack MVC Engineer", "Problem Solver"]
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [typingSpeed, setTypingSpeed] = useState(150)

  useEffect(() => {
    let timer
    const handleTyping = () => {
      const fullWord = words[currentWordIndex]
      if (!isDeleting) {
        setCurrentText(fullWord.substring(0, currentText.length + 1))
        setTypingSpeed(100)
        
        if (currentText === fullWord) {
          timer = setTimeout(() => setIsDeleting(true), 2000)
          return
        }
      } else {
        setCurrentText(fullWord.substring(0, currentText.length - 1))
        setTypingSpeed(50)
        
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length)
        }
      }
    }

    timer = setTimeout(handleTyping, typingSpeed)
    return () => clearTimeout(timer)
  }, [currentText, isDeleting, currentWordIndex])

  const stats = [
    { number: '1.5+', label: 'Years Dev Projects' },
    { number: '300+', label: 'DSA Problems Solved' },
    { number: '5+', label: 'Hackathons Competed' },
    { number: '5+', label: 'Completed Projects' }
  ]

  return (
    <section className="py-5 d-flex align-items-center min-vh-100">
      <div className="container-fluid">
        <div className="row align-items-center gy-5">
          {/* Text Section */}
          <div className="col-lg-7 order-2 order-lg-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h6 className="text-info text-uppercase fw-bold letter-spacing mb-3">Welcome to my space</h6>
              <h1 className="display-4 text-white fw-extrabold mb-3" style={{ fontSize: 'calc(1.8rem + 2vw)' }}>
                Hi, I'm <span className="text-gradient" style={{ background: 'linear-gradient(45deg, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ankit Kumar Jha</span>
              </h1>
              
              <h3 className="h4 text-muted mb-4 d-flex align-items-center" style={{ minHeight: '40px' }}>
                I am a&nbsp;
                <span className="text-white border-end border-2 pe-1 border-info" style={{ animation: 'blink 0.75s step-end infinite' }}>
                  {currentText}
                </span>
              </h3>

              <p className="lead text-muted mb-5 max-w-lg">
                I am a Computer Science undergraduate specializing in mobile app architecture (Flutter) and 
                full-stack enterprise engineering (ASP.NET MVC, React, and SQL). I focus on writing clean, modular, 
                and performant code to solve complex, real-world problems.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <a href="#projects" className="btn btn-primary px-4 py-2.5 rounded-pill shadow-lg d-flex align-items-center gap-2">
                  <span>View Projects</span> <i className="bi bi-arrow-right"></i>
                </a>
                <a href="#contact" className="btn btn-outline-secondary px-4 py-2.5 rounded-pill border-secondary border-opacity-50 text-white">
                  Get In Touch
                </a>
              </div>
            </motion.div>

            {/* Metrics Dashboard */}
            <div className="row g-3">
              {stats.map((stat, i) => (
                <div key={i} className="col-6 col-sm-3">
                  <motion.div
                    className="glass-panel p-3 text-center"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  >
                    <h3 className="fw-bold mb-1" style={{ color: 'var(--color-secondary)' }}>{stat.number}</h3>
                    <p className="small text-muted mb-0">{stat.label}</p>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Morphing Blob Image Section */}
          <div className="col-lg-5 order-1 order-lg-2 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 80, delay: 0.3 }}
            >
              <div className="hero-image-wrapper">
                {/* Floating Elements for Premium Aesthetic */}
                <div className="floating-badge fb-1">
                  <div className="bg-info bg-opacity-20 text-info p-2 rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-phone"></i>
                  </div>
                  <span className="text-white text-nowrap">Flutter Engineer</span>
                </div>

                <div className="floating-badge fb-2">
                  <div className="bg-primary bg-opacity-20 text-primary p-2 rounded-circle d-flex align-items-center justify-content-center">
                    <i className="bi bi-code-slash"></i>
                  </div>
                  <span className="text-white text-nowrap">300+ DSA Solved</span>
                </div>

                {/* Main Morphed Photo container */}
                <div className="hero-image-blob">
                  <img src={profilePic} alt="Ankit Kumar Jha Profile" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blink {
          from, to { border-color: transparent }
          50% { border-color: var(--color-secondary); }
        }
      `}</style>
    </section>
  )
}

export default Hero
