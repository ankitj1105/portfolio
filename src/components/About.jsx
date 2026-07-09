import React from 'react'
import { motion } from 'framer-motion'

function About() {
  const infoDetails = [
    { label: 'Degree', value: 'B.Tech in Computer Science', icon: 'bi-mortarboard' },
    { label: 'College', value: 'GLA University, Mathura', icon: 'bi-building' },
    { label: 'Phone', value: '+91 993986230', icon: 'bi-telephone' },
    { label: 'Email', value: 'jhaankit0110@gmail.com', icon: 'bi-envelope' },
    { label: 'Location', value: 'Mathura, UP / Patna, Bihar', icon: 'bi-geo-alt' },
  ]

  const timelineItems = [
    {
      institution: 'GLA University, Mathura',
      qualification: 'B.Tech in Computer Science',
      date: 'Expected June 2027',
      desc: 'Pursuing undergraduate CS education with a deep focus on Data Structures, Algorithms, Software Engineering, and Mobile Development architectures.'
    },
    {
      institution: "St. Dominic Savio's High School, Patna",
      qualification: 'Intermediate (Class XII)',
      date: 'Completed May 2023',
      desc: 'Focused study in Science stream (Physics, Chemistry, Mathematics).'
    },
    {
      institution: "St. Dominic Savio's High School, Patna",
      qualification: 'High School (Class X)',
      date: 'Completed May 2021',
      desc: 'Completed secondary education with solid academic foundations.'
    }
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
          <h2 className="section-title text-white">About Me</h2>
        </motion.div>

        <div className="row gy-4 mt-2">
          {/* Personal Bio */}
          <div className="col-lg-6">
            <motion.div
              className="glass-panel p-4 h-100"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="h4 text-info mb-4">Professional Overview</h3>
              <p className="text-muted mb-4">
                I am a passionate engineer with a strong foundation in Computer Science principles, specializing in
                object-oriented programming, data structures, and cross-platform app design. My hands-on experience
                ranges from crafting beautiful user interfaces in Flutter to writing clean backend logic and robust schema configurations in SQL.
              </p>

              <div className="row g-3">
                {infoDetails.map((info, idx) => (
                  <div key={idx} className="col-12 d-flex align-items-center gap-3">
                    <div className="bg-primary bg-opacity-10 text-primary p-2.5 rounded-3 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                      <i className={`bi ${info.icon}`}></i>
                    </div>
                    <div>
                      <span className="small text-muted d-block">{info.label}</span>
                      <span className="text-white fw-medium">{info.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Co-Curricular highlights */}
              <h3 className="h4 text-info mt-5 mb-3">Co-Curricular Activities</h3>
              <ul className="list-unstyled text-muted ps-1">
                <li className="mb-3 d-flex align-items-start gap-2">
                  <i className="bi bi-check-circle-fill text-info mt-1"></i>
                  <span>
                    <strong className="text-white">Alumni Cell Design Team Member</strong>: Contributed to event coordination, creative design strategies, and cross-functional team collaboration.
                  </span>
                </li>
                <li className="d-flex align-items-start gap-2">
                  <i className="bi bi-check-circle-fill text-info mt-1"></i>
                  <span>
                    <strong className="text-white">School Prefect</strong>: Selected as student leader, coordinating institutional events, discipline management, and peer guidance initiatives.
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Education Timeline */}
          <div className="col-lg-6">
            <motion.div
              className="glass-panel p-4 h-100"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="h4 text-info mb-4">Academic Journey</h3>
              
              <div className="timeline-container">
                {timelineItems.map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-date">{item.date}</div>
                    <h5 className="text-white mb-1">{item.qualification}</h5>
                    <h6 className="text-muted small mb-2">{item.institution}</h6>
                    <p className="small text-muted mb-0">{item.desc}</p>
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

export default About
