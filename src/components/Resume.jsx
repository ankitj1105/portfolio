import React from 'react'
import { motion } from 'framer-motion'

function Resume() {
  const experiences = [
    {
      role: 'Flutter and Dart Trainee',
      company: 'GLA University, Mathura',
      date: 'Jun 2025 – Jul 2025',
      points: [
        'Developed production-ready cross-platform mobile modules using Flutter and Dart following clean architecture principles.',
        'Built reusable UI components, reducing development redundancy by 30% and improving maintainability.',
        'Implemented structured state management and optimized rendering performance for smoother UI responsiveness.',
        'Used Git-based version control workflow and systematic debugging practices.'
      ]
    }
  ]

  const achievements = [
    {
      title: 'Machine Learning Certification',
      issuer: 'Infosys Springboard',
      desc: 'Certified in Machine Learning principles, neural networks, and Python-based data pipelines.'
    },
    {
      title: '5+ Hackathon Standings',
      issuer: 'Competitive Prototyping',
      desc: 'Secured top positions in five or more campus and regional hackathons by building rapid prototypes.'
    },
    {
      title: '300+ DSA Problems Solved',
      issuer: 'LeetCode & GeeksForGeeks',
      desc: 'Solved over 300 algorithm challenges covering Arrays, Trees, Graphs, Recursion, and Dynamic Programming with time complexity optimization.'
    }
  ]

  const handlePrint = () => {
    window.print()
  }

  return (
    <section className="py-5">
      <div className="container-fluid">
        {/* Header with Print Action */}
        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 no-print">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-white mb-0">Resume</h2>
          </motion.div>
          
          <motion.button
            onClick={handlePrint}
            className="btn btn-outline-info rounded-pill px-4 py-2 d-flex align-items-center gap-2"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <i className="bi bi-printer"></i> Print / Save as PDF
          </motion.button>
        </div>

        {/* Print Only Header (Visible only when generating PDF/printing) */}
        <div className="d-none d-print-block mb-4 text-center">
          <h1 className="fw-bold">Ankit Kumar Jha</h1>
          <p className="small mb-1">
            +91-993986230 | jhaankit0110@gmail.com | linkedin.com/in/ankit-kumar-jha-a8b1832a8 | github.com/ankitj1105
          </p>
          <hr />
        </div>

        <div className="row gy-4">
          {/* Work / Internship Experience */}
          <div className="col-lg-6">
            <motion.div
              className="glass-panel p-4 h-100"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="h4 text-info mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-briefcase text-secondary"></i> Internship Experience
              </h3>

              <div className="timeline-container">
                {experiences.map((exp, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-date">{exp.date}</div>
                    <h5 className="text-white mb-1">{exp.role}</h5>
                    <h6 className="text-muted small mb-3">{exp.company}</h6>
                    
                    <ul className="text-muted small ps-3 mb-0">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="mb-2">{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Achievements Section */}
          <div className="col-lg-6">
            <motion.div
              className="glass-panel p-4 h-100"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="h4 text-info mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-award text-secondary"></i> Key Achievements
              </h3>

              <div className="timeline-container">
                {achievements.map((ach, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-date">{ach.issuer}</div>
                    <h5 className="text-white mb-1">{ach.title}</h5>
                    <p className="small text-muted mb-0">{ach.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
