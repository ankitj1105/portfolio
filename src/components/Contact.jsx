import React, { useState } from 'react'
import { motion } from 'framer-motion'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulated contact form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 4000)
  }

  const contacts = [
    { label: 'Location', value: 'Mathura, UP / Patna, Bihar', icon: 'bi-geo-alt', link: '#' },
    { label: 'Email', value: 'jhaankit0110@gmail.com', icon: 'bi-envelope', link: 'mailto:jhaankit0110@gmail.com' },
    { label: 'Phone', value: '+91-993986230', icon: 'bi-telephone', link: 'tel:+91993986230' }
  ]

  return (
    <section className="py-5">
      <div className="container-fluid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-white">Contact</h2>
        </motion.div>

        <div className="row gy-4 mt-2">
          {/* Contact Coordinates */}
          <div className="col-lg-5">
            <div className="d-flex flex-column gap-3 h-100">
              {contacts.map((contact, idx) => (
                <motion.div
                  key={idx}
                  className="glass-panel p-4 d-flex align-items-center gap-4"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="contact-icon-box">
                    <i className={`bi ${contact.icon}`}></i>
                  </div>
                  <div>
                    <span className="small text-muted d-block">{contact.label}</span>
                    {contact.link !== '#' ? (
                      <a href={contact.link} className="text-white fw-semibold text-decoration-none">
                        {contact.value}
                      </a>
                    ) : (
                      <span className="text-white fw-semibold">{contact.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Map Mock / Developer message */}
              <motion.div
                className="glass-panel p-4 flex-grow-1 text-center d-flex flex-column justify-content-center align-items-center"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <i className="bi bi-clock text-info fs-1 mb-3"></i>
                <h4 className="h5 text-white mb-2">Let's Connect</h4>
                <p className="small text-muted mb-0 max-w-sm mx-auto">
                  I am generally open to remote trainee opportunities, internships, and collaborative development challenges.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-7">
            <motion.div
              className="glass-panel p-4 contact-form-wrapper"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="h4 text-info mb-4">Send a Message</h3>
              
              {submitted ? (
                <motion.div 
                  className="alert alert-success bg-success bg-opacity-20 border border-success border-opacity-35 text-white px-4 py-3 rounded-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-check-circle-fill fs-5 text-success"></i>
                    <strong className="fw-semibold">Message sent successfully!</strong>
                  </div>
                  <p className="small text-muted mb-0 mt-2">
                    Thank you, Ankit will get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="form-name" className="form-label small text-muted">Your Name</label>
                      <input
                        type="text"
                        name="name"
                        id="form-name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="form-control bg-dark bg-opacity-30 text-white border-secondary border-opacity-20 py-2.5 rounded-3 focus-glow"
                        placeholder="John Doe"
                      />
                    </div>
                    
                    <div className="col-md-6">
                      <label htmlFor="form-email" className="form-label small text-muted">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        id="form-email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control bg-dark bg-opacity-30 text-white border-secondary border-opacity-20 py-2.5 rounded-3 focus-glow"
                        placeholder="johndoe@example.com"
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="form-subject" className="form-label small text-muted">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        id="form-subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="form-control bg-dark bg-opacity-30 text-white border-secondary border-opacity-20 py-2.5 rounded-3 focus-glow"
                        placeholder="Let's collaborate on a project"
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="form-message" className="form-label small text-muted">Message</label>
                      <textarea
                        name="message"
                        id="form-message"
                        rows="5"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        className="form-control bg-dark bg-opacity-30 text-white border-secondary border-opacity-20 py-2.5 rounded-3 focus-glow"
                        placeholder="Hello, I would like to discuss..."
                      ></textarea>
                    </div>

                    <div className="col-12 mt-4 d-grid">
                      <button
                        type="submit"
                        className="btn btn-primary py-2.5 rounded-pill shadow d-flex align-items-center justify-content-center gap-2"
                      >
                        <i className="bi bi-send-fill small"></i> Send Message
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <style>{`
        .focus-glow:focus {
          background-color: rgba(17, 24, 39, 0.6) !important;
          border-color: var(--color-primary) !important;
          color: white !important;
          box-shadow: 0 0 10px rgba(139, 92, 246, 0.25) !important;
          outline: none;
        }
      `}</style>
    </section>
  )
}

export default Contact
