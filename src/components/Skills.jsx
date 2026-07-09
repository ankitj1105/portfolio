import React from 'react'
import { motion } from 'framer-motion'

function Skills() {
  const coreCompetencies = [
    { name: 'Flutter & Dart', percentage: 90 },
    { name: 'C# & .NET MVC', percentage: 85 },
    { name: 'React.js / JavaScript', percentage: 80 },
    { name: 'SQL Server / MySQL', percentage: 85 },
    { name: 'Java Programming', percentage: 75 },
    { name: 'HTML5 & CSS3', percentage: 95 }
  ]

  const skillGroups = [
    {
      title: 'Languages',
      icon: 'bi-translate',
      skills: ['Java', 'Dart', 'JavaScript', 'C#']
    },
    {
      title: 'Frameworks',
      icon: 'bi-box',
      skills: ['Flutter', 'React', 'ASP.NET MVC', '.NET Framework']
    },
    {
      title: 'Databases',
      icon: 'bi-database-fill',
      skills: ['MySQL', 'MongoDB', 'Firebase Firestore', 'SQL Server']
    },
    {
      title: 'Core Concepts',
      icon: 'bi-journal-code',
      skills: ['Data Structures', 'Algorithms', 'OOP', 'MVC Architecture', 'Authentication', 'SDLC', 'Agile Methodology', 'Database Normalization']
    },
    {
      title: 'Tools & Version Control',
      icon: 'bi-tools',
      skills: ['Git', 'GitHub', 'Visual Studio', 'VS Code', 'GitLab']
    },
    {
      title: 'Cloud & Services',
      icon: 'bi-cloud-fill',
      skills: ['Microsoft Azure', 'Firebase', 'Supabase', 'REST APIs', 'JSON']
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
          <h2 className="section-title text-white">Technical Skills</h2>
        </motion.div>

        <div className="row gy-4 mt-2">
          {/* Core Competencies (Animated Progress Bars) */}
          <div className="col-lg-6">
            <motion.div
              className="glass-panel p-4 h-100"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="h4 text-info mb-4">Core Competencies</h3>
              <p className="text-muted small mb-4">
                Practical execution proficiency based on academic engineering and hands-on internship experience.
              </p>

              <div className="d-flex flex-column gap-4">
                {coreCompetencies.map((comp, idx) => (
                  <div key={idx}>
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-white fw-medium small">{comp.name}</span>
                      <span className="text-info fw-semibold small">{comp.percentage}%</span>
                    </div>
                    <div className="progress progress-dark">
                      <motion.div
                        className="progress-bar progress-bar-cyan"
                        role="progressbar"
                        style={{ width: `${comp.percentage}%` }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${comp.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 + idx * 0.1 }}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Skill Groups (Visual Badges) */}
          <div className="col-lg-6">
            <div className="row g-3 h-100">
              {skillGroups.map((group, idx) => (
                <div key={idx} className="col-md-6">
                  <motion.div
                    className="glass-panel p-3 h-100 d-flex flex-column"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <div className="text-info bg-info bg-opacity-10 rounded-2 p-1.5 d-flex align-items-center justify-content-center">
                        <i className={`bi ${group.icon} fs-5`}></i>
                      </div>
                      <h4 className="h5 text-white mb-0">{group.title}</h4>
                    </div>
                    
                    <div className="flex-wrap mt-auto">
                      {group.skills.map((skill, sIdx) => (
                        <span key={sIdx} className="tech-badge">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
