import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

import fitbitImg from '../assets/img/fitbit_dashboard.png'
import studentTrackerImg from '../assets/img/student_tracker.png'
import deepshieldImg from '../assets/img/deepshield.png'
import dalifyImg from '../assets/img/dalify_tracker.png'
import glaModulesImg from '../assets/img/gla_modules.png'

// Dynamic typing effect for AI voice narration
const TypewriterText = ({ text, isPlaying }) => {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    setDisplayedText('')
    if (!isPlaying) {
      setDisplayedText(text)
      return
    }

    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i))
        i++
      } else {
        clearInterval(interval)
      }
    }, 25) // Typing speed

    return () => clearInterval(interval)
  }, [text, isPlaying])

  return (
    <span className="font-monospace text-info small">
      {displayedText}
      <span className="cursor-blink">|</span>
      <style>{`
        .cursor-blink {
          animation: blink 0.8s infinite;
          font-weight: bold;
          color: var(--color-secondary);
        }
        @keyframes blink {
          50% { opacity: 0 }
        }
      `}</style>
    </span>
  )
}

// Interactive AI Video Demo Simulator Component
const AIVideoSimulator = ({ project }) => {
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(80)

  // Increment playback timer
  useEffect(() => {
    let interval
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 60) {
            return 0 // Loop video
          }
          return prev + 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  // Slide indexing based on 60 seconds duration (15s per slide)
  const activeSlideIdx = Math.min(3, Math.floor(currentTime / 15))
  
  const slides = [
    { title: 'The Problem Statement', icon: 'bi-exclamation-triangle-fill text-danger' },
    { title: 'The Engineering Solution', icon: 'bi-lightbulb-fill text-success' },
    { title: 'Real-World Use Cases', icon: 'bi-people-fill text-info' },
    { title: 'Tools & Technology Stack', icon: 'bi-cpu-fill text-primary' }
  ]

  const handleTimelineClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    setCurrentTime(Math.floor(percentage * 60))
  }

  const formatTime = (time) => {
    const secs = time % 60
    return `00:${secs < 10 ? '0' : ''}${secs}`
  }

  return (
    <div className="glass-panel p-0 overflow-hidden border border-secondary border-opacity-25" style={{ borderRadius: '16px', background: '#0a0d16' }}>
      {/* Video Content Window */}
      <div className="position-relative d-flex align-items-center justify-content-center bg-black" style={{ height: '380px' }}>
        
        {/* Animated Cybernetic Code Background */}
        <div className="position-absolute w-100 h-100 overflow-hidden opacity-10 select-none z-0" style={{ pointerEvents: 'none' }}>
          <div className="scroll-code-container text-start font-monospace text-info small p-3" style={{ animation: 'scrollCode 35s linear infinite', whiteSpace: 'pre', fontSize: '0.65rem', lineHeight: '1.4' }}>
            {`// Initiating model inference pipeline...
import torch
import torch.nn as nn

class DeepShieldCNN(nn.Module):
    def __init__(self):
        super(DeepShieldCNN, self).__init__()
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3)
        self.pool = nn.MaxPool2d(2, 2)
        
    def forward(self, x):
        x = self.pool(F.relu(self.conv1(x)))
        return x

// Connecting to Supabase client auth...
const supabase = createClient(URL, KEY)
const { data, error } = await supabase
  .from('fitness_logs')
  .select('*')

// Flutter widget state tree initialization
@override
Widget build(BuildContext context) {
  return MultiProvider(
    providers: [
      ChangeNotifierProvider(create: (_) => GoalState()),
    ],
    child: MaterialApp(
      home: DashboardPortal(),
    ),
  );
}

// Running real-time audio metrics analyze...
async function analyzeAttentiveness(stream) {
  const audioContext = new AudioContext();
  const analyser = audioContext.createAnalyser();
  // ...
}

// Repeating for seamless scroll
import torch
class DeepShieldCNN(nn.Module):
    def __init__(self):
        super(DeepShieldCNN, self).__init__()
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3)
        self.pool = nn.MaxPool2d(2, 2)
        
    def forward(self, x):
        x = self.pool(F.relu(self.conv1(x)))
        return x

// Connecting to Supabase client auth...
const supabase = createClient(URL, KEY)`}
          </div>
        </div>

        {/* Animated Background Gradients per Slide */}
        <div 
          className="position-absolute w-100 h-100 opacity-10 transition-all duration-1000"
          style={{
            background: activeSlideIdx === 0 
              ? 'radial-gradient(circle, rgba(220,53,69,0.3) 0%, transparent 70%)'
              : activeSlideIdx === 1 
              ? 'radial-gradient(circle, rgba(40,167,69,0.3) 0%, transparent 70%)'
              : activeSlideIdx === 2
              ? 'radial-gradient(circle, rgba(23,162,184,0.3) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
            transition: 'background 1s ease'
          }}
        />

        {/* Slides Content */}
        <div className="container text-center px-4 z-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlideIdx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="d-flex flex-column align-items-center justify-content-center"
            >
              {/* Slide Icon */}
              <div className="mb-3">
                <i className={`bi ${slides[activeSlideIdx].icon}`} style={{ fontSize: '3rem' }}></i>
              </div>
              
              {/* Slide Title */}
              <h4 className="text-white fw-bold mb-3">{slides[activeSlideIdx].title}</h4>

              {/* Dynamic content rendering based on Slide Index */}
              {activeSlideIdx === 0 && (
                <div className="max-w-md mx-auto">
                  <p className="text-muted small mb-0 fs-6 leading-relaxed">
                    {project.problem}
                  </p>
                  <div className="d-flex justify-content-center gap-2 mt-3">
                    <span className="badge bg-danger bg-opacity-10 text-danger border border-danger border-opacity-25 px-3.5 py-1.5 rounded-pill small">
                      <i className="bi bi-x-circle me-1"></i> Core Pain Point
                    </span>
                  </div>
                </div>
              )}

              {activeSlideIdx === 1 && (
                <div className="max-w-md mx-auto">
                  <p className="text-muted small mb-0 fs-6 leading-relaxed">
                    {project.solution}
                  </p>
                  <div className="d-flex justify-content-center gap-2 mt-3">
                    <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3.5 py-1.5 rounded-pill small">
                      <i className="bi bi-check-circle me-1"></i> Engineering Solution
                    </span>
                  </div>
                </div>
              )}

              {activeSlideIdx === 2 && (
                <div className="max-w-md mx-auto">
                  <ul className="list-unstyled text-muted small text-start d-inline-block mx-auto mb-0 fs-6">
                    {project.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="mb-2 d-flex align-items-start gap-2">
                        <i className="bi bi-caret-right-fill text-info mt-1 small"></i>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeSlideIdx === 3 && (
                <div className="max-w-md mx-auto">
                  <p className="text-muted small mb-3">Engineered using the following framework libraries:</p>
                  <div className="d-flex flex-wrap justify-content-center gap-2">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="badge bg-primary bg-opacity-10 text-info border border-info border-opacity-25 px-3 py-1.5 rounded-pill small">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* AI generated tag overlay */}
        <div className="position-absolute top-3 left-3 bg-dark bg-opacity-70 text-info border border-info border-opacity-25 px-2.5 py-1 rounded small z-2 d-flex align-items-center gap-1.5">
          <span className="spinner-grow spinner-grow-sm text-info" style={{ animationDuration: '2s' }} role="status"></span>
          <span className="fw-semibold font-monospace" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>AI-GENERATED PRESENTATION VIDEO</span>
        </div>

        {/* Slide Tracker Navigation Tabs */}
        <div className="position-absolute top-3 right-3 bg-dark bg-opacity-65 p-1 rounded d-flex gap-1 z-2">
          {slides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentTime(idx * 15)}
              className={`btn btn-sm py-1 px-2 border-0 rounded font-monospace small ${activeSlideIdx === idx ? 'bg-primary text-white' : 'text-muted'}`}
              style={{ fontSize: '0.65rem' }}
            >
              Slide {idx + 1}
            </button>
          ))}
        </div>

        {/* Voiceover Transcription Subtitle Box */}
        <div className="position-absolute bottom-3 left-0 w-100 px-4 text-center z-2">
          <div className="bg-dark bg-opacity-80 border border-secondary border-opacity-20 px-3 py-2.5 rounded-3 d-inline-flex align-items-center gap-2 max-w-lg shadow-lg">
            <div className="d-flex align-items-center">
              <i className="bi bi-soundwave text-secondary fs-5 pulse-animation"></i>
            </div>
            <div className="text-start">
              <TypewriterText text={project.voiceScripts[activeSlideIdx]} isPlaying={isPlaying} />
            </div>
          </div>
        </div>
      </div>

      {/* Video Custom Media Player Controls */}
      <div className="p-3 border-top border-secondary border-opacity-20 bg-dark bg-opacity-40">
        {/* Scrubber Timeline */}
        <div 
          onClick={handleTimelineClick}
          className="w-100 bg-secondary bg-opacity-25 rounded-pill mb-3 position-relative cursor-pointer"
          style={{ height: '6px' }}
        >
          <div 
            className="bg-info h-100 rounded-pill position-relative" 
            style={{ width: `${(currentTime / 60) * 100}%` }}
          >
            <div 
              className="position-absolute bg-white rounded-circle border border-info" 
              style={{ width: '12px', height: '12px', right: '-6px', top: '-3px', boxShadow: '0 0 6px var(--color-secondary)' }}
            ></div>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="btn btn-link text-white p-0 border-0"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              <i className={`bi ${isPlaying ? 'bi-pause-fill' : 'bi-play-fill'} fs-4`}></i>
            </button>
            
            <div className="d-flex align-items-center gap-1.5">
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="btn btn-link text-white p-0 border-0"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                <i className={`bi ${isMuted ? 'bi-volume-mute-fill' : volume > 50 ? 'bi-volume-up-fill' : 'bi-volume-down-fill'} fs-5`}></i>
              </button>
              <input 
                type="range" 
                min="0" 
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value))
                  setIsMuted(false)
                }}
                className="form-range d-none d-sm-inline-block" 
                style={{ width: '60px', height: '3px' }}
              />
            </div>

            <span className="text-muted font-monospace small">
              {formatTime(currentTime)} / 01:00
            </span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button 
              onClick={() => setCurrentTime(0)} 
              className="btn btn-sm btn-outline-secondary rounded px-2.5 py-1 text-white border-secondary border-opacity-35"
              style={{ fontSize: '0.75rem' }}
            >
              <i className="bi bi-arrow-counterclockwise me-1"></i> Restart Demo
            </button>
            <i className="bi bi-fullscreen text-muted fs-6 ms-2 cursor-pointer"></i>
          </div>
        </div>
      </div>

      <style>{`
        .pulse-animation {
          animation: pulse 1.5s infinite ease-in-out;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); color: var(--color-secondary); }
        }
        @keyframes scrollCode {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
      `}</style>
    </div>
  )
}

// Modal Video Player with automatic fallback to AI presentation simulator
const ModalVideoPlayer = ({ project }) => {
  const [videoError, setVideoError] = useState(false)
  const videoUrl = `/portfolio/videos/${project.videoName}`

  return (
    <div>
      {!videoError ? (
        <div className="video-container mb-2 no-print">
          <video
            src={videoUrl}
            controls
            autoPlay
            className="w-100 rounded-3 shadow"
            onError={() => setVideoError(true)}
            style={{ maxHeight: '420px', width: '100%', objectFit: 'contain', background: '#000' }}
          />
          <div className="text-center mt-2 no-print">
            <span className="badge bg-success bg-opacity-15 text-success border border-success border-opacity-25 px-3 py-1.5 rounded-pill small">
              <i className="bi bi-play-btn me-1"></i> Playing Your Walkthrough Video
            </span>
            <button 
              onClick={() => setVideoError(true)} 
              className="btn btn-link text-info btn-sm ms-3 p-0"
              style={{ fontSize: '0.85rem' }}
            >
              Switch to AI Slides Deck
            </button>
          </div>
        </div>
      ) : (
        <div>
          <AIVideoSimulator project={project} />
          <div className="text-center mt-2 no-print">
            <button 
              onClick={() => setVideoError(false)} 
              className="btn btn-link text-info btn-sm p-0"
              style={{ fontSize: '0.85rem' }}
            >
              <i className="bi bi-arrow-left-right me-1"></i> Try Loading Walkthrough Video Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// Framer Motion variants for cascading/staggered reveal in the project modal
const modalStaggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
}

const modalFadeItem = {
  hidden: { opacity: 0, y: 15 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  }
}

function Projects() {
  const [filter, setFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const projectsData = [
    {
      id: 1,
      title: 'FitBit - AI-Powered Fitness & Wellness',
      category: 'mobile',
      image: fitbitImg,
      videoName: 'fitbit_demo.mp4',
      tech: ['Flutter', 'Dart', 'Google Gemini AI', 'Supabase', 'Riverpod', 'REST APIs'],
      problem: 'Traditional fitness trackers offer generic, static insights and require tedious manual logs, leading to low user compliance. Posture analysis and rep counting usually require expensive, specialized hardware.',
      solution: 'Integrated Google Gemini AI for bespoke workout plans and dietary suggestions. Designed real-time posture check and rep counting using mobile camera vision. Uses Supabase for secure cloud sync and Riverpod for state management.',
      features: [
        'Gemini AI workout & diet counseling',
        'Real-time posture detection & rep counter using mobile camera',
        'Unified analytics dashboard with historical logs',
        'Robust state management via Riverpod for smooth performance'
      ],
      voiceScripts: [
        "Traditional fitness trackers provide raw data without context. Users struggle to maintain correct posture during workouts, leading to injuries, and manually logging exercise reps is slow and error-prone.",
        "FitBit AI bridges this gap by integrating Google Gemini AI to generate customized workout regimens. It utilizes the device camera and computer vision to analyze posture and automatically count exercise repetitions in real time.",
        "This is ideal for home workouts where personal trainers aren't available, providing immediate feedback to beginners and automated activity logs for fitness enthusiasts.",
        "We engineered this cross-platform application in Flutter and Dart, incorporating Google Gemini API for intelligence, Riverpod for state management, and Supabase for cloud sync."
      ],
      links: { github: 'https://github.com/ankitj1105', live: '#' }
    },
    // New card for Dailyfy repository
    {
      id: 6,
      title: 'Dailyfy - AI-Powered Daily Planner',
      category: 'web',
      image: dalifyImg, // reusing Dalify image as placeholder
      videoName: 'dailyfy_demo.mp4', // assume video may not exist; fallback to image
      tech: ['React', 'Node.js', 'Express', 'MongoDB'],
      problem: 'People struggle to keep daily tasks organized and aligned with long‑term goals.',
      solution: 'An AI‑enhanced planner that suggests daily priorities based on user goals and habits.',
      features: [
        'AI task recommendation',
        'Goal tracking dashboard',
        'Cross‑device sync',
        'Customizable reminders'
      ],
      voiceScripts: [],
      links: { github: 'https://github.com/ankitj1105/dailyfy', live: '#' }
    },
    // New card for Engagement Tracker (if not already covered)
    {
      id: 7,
      title: 'Engagement Tracker',
      category: 'web',
      image: studentTrackerImg, // reuse existing image as placeholder
      videoName: 'engagement_tracker_demo.mp4',
      tech: ['ASP.NET MVC', 'React', 'SQL Server'],
      problem: 'Instructors lack real‑time insight into student engagement during hybrid sessions.',
      solution: 'A live dashboard that aggregates interaction metrics, attendance, and quiz results.',
      features: [
        'Real‑time engagement index',
        'Automated attendance reports',
        'Role‑based access'
      ],
      voiceScripts: [],
      links: { github: 'https://github.com/ankitj1105/FitBit', live: 'https://engagement-tracker-ankit-egeeghd0gjbaa9hk.centralindia-01.azurewebsites.net/' }
    },
    {
      id: 2,
      title: 'Student RealTime Engagement Tracker',
      category: 'web',
      image: studentTrackerImg,
      videoName: 'student_tracker_demo.mp4',
      tech: ['C#', 'ASP.NET MVC', 'React.js', 'SQL Server', 'Vanilla JS'],
      problem: 'Instructors lack immediate insight into student engagement levels during hybrid or large classrooms, delaying timely academic interventions.',
      solution: 'Built an analytics dashboard that tracks real-time engagement, attendance metrics, and test scores. Deployed a C# ASP.NET MVC backend with SQL Server optimization and a React frontend for live data visualization.',
      features: [
        'Role-based authorization (Instructor vs. Student accounts)',
        'Normalized SQL schema for rapid query execution',
        'Interactive metrics dashboard showing engagement indices',
        'Automated classroom attendance reports'
      ],
      voiceScripts: [
        "Instructors in large or virtual classrooms face a major blindspot—they cannot gauge student interest or identify struggling students in real time, leading to delayed academic intervention.",
        "Our Student RealTime Engagement Tracker monitors classroom metrics, quiz performance, and active interactions, combining them into a unified, live engagement index for the teacher dashboard.",
        "Professors use this to flag disengaged students during lectures, track overall classroom attentiveness, and generate automated, normalized attendance reports.",
        "The architecture leverages a C# ASP.NET MVC backend, Microsoft SQL Server for optimized data indexing, React for the live instructor portal, and custom tracking scripts."
      ],
      links: { github: 'https://github.com/ankitj1105', live: '#' }
    },
    {
      id: 3,
      title: 'DeepShield - AI Detector & Fake News Sentinel',
      category: 'ai',
      image: deepshieldImg,
      videoName: 'deepshield_demo.mp4',
      tech: ['Python', 'PyTorch', 'Computer Vision', 'NLP', 'Tkinter'],
      problem: 'The rise of AI deepfakes and filter-heavy posts on Instagram fuel misinformation and trust deficits across social feeds.',
      solution: 'Engineered a Python engine combining CNNs (for deepfake detection) and NLP Transformers (for text fake-news analysis). Inspects media uploads and social posts to flag manipulated imagery or false claims.',
      features: [
        'Instagram media post deepfake classifier',
        'NLP textual analysis matching claims with databases',
        'Interactive Tkinter/Web GUI for file inspects',
        'Realistic dashboard charting manipulation scores'
      ],
      voiceScripts: [
        "Social media platforms are saturated with doctored imagery, deepfakes, and biased posts, creating a massive trust deficit and driving the rapid spread of digital misinformation.",
        "DeepShield solves this by combining custom convolutional neural networks for visual deepfake detection and NLP transformers to cross-reference text claims.",
        "Fact-checking teams, newsrooms, and social platform moderators deploy DeepShield to verify user-generated media and flag manipulated content before it goes viral.",
        "Built entirely in Python, using PyTorch for neural network models, OpenCV for frame processing, Hugging Face transformers for NLP, and Tkinter for the inspector GUI."
      ],
      links: { github: 'https://github.com/ankitj1105', live: '#' }
    },
    {
      id: 4,
      title: 'Dalify - AI To-Do & Goal Tracking App',
      category: 'mobile',
      image: dalifyImg,
      videoName: 'dalify_demo.mp4',
      tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'JSON Modeling'],
      problem: 'Users struggle to connect daily to-do lists with long-term goals, resulting in lost productivity and disjointed habits.',
      solution: 'Designed a mobile-first app in Flutter that groups daily tasks under overarching goals. Leveraged Firebase for instant cross-device database updates and secure authentication.',
      features: [
        'Secure Firebase authentication',
        'Real-time Firestore JSON modeling CRUD operations',
        'Goal progress tracking meters',
        'Offline caching capabilities'
      ],
      voiceScripts: [
        "People list daily tasks and long-term goals in separate apps. Without a unified linkage, daily activities fail to align with larger aspirations, leading to lost motivation and inconsistent habits.",
        "Dalify bridges this gap by dynamically nesting task logs under high-level goal progress meters. Changes sync instantly across devices using a secure real-time cloud database.",
        "Perfect for students, remote workers, and self-improvers wanting to maintain daily habits while keeping their long-term milestones in clear visual perspective.",
        "Developed in Flutter and Dart, using Firebase Authentication for secure user logins and Cloud Firestore for real-time JSON-modeled CRUD transactions."
      ],
      links: { github: 'https://github.com/ankitj1105', live: '#' }
    },
    {
      id: 5,
      title: 'GLA Mobile Modules',
      category: 'mobile',
      image: glaModulesImg,
      videoName: 'gla_modules_demo.mp4',
      tech: ['Flutter', 'Dart', 'Clean Architecture', 'Git Workflow'],
      problem: 'University administrative tasks and course metrics are scattered across outdated portals, making mobile access difficult for students.',
      solution: 'Created a unified, production-ready mobile portal using Clean Architecture. Built high-fidelity UI components that reduce development redundancy by 30% and load data instantly.',
      features: [
        'Clean architecture folder organization',
        'Modular state management for quick load times',
        'Reusable dashboard cards and grade grids',
        'Integrated campus announcement feed'
      ],
      voiceScripts: [
        "University administrative tasks, course grades, and lecture schedules are scattered across multiple clunky, desktop-only portals, making quick mobile access extremely slow for students.",
        "We built the GLA Mobile Modules as a unified, production-ready app. Using Flutter clean architecture, we optimized data loading and reduced development redundancy by 30%.",
        "Students use this on-the-go to register for exams, check grade lists instantly, view schedules, and receive urgent university announcements.",
        "Crafted using Flutter and Dart with provider-based state management, clean architecture principles, and Git-based version control workflows."
      ],
      links: { github: 'https://github.com/ankitj1105', live: '#' }
    }
  ]

  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter)

  // Sub-component to handle video error fallback gracefully (Grid preview)
  const ProjectMedia = ({ videoPath, imagePath, title, isLoop }) => {
    const [hasError, setHasError] = useState(false)
    const publicVideoUrl = `/portfolio/videos/${videoPath}`

    if (!hasError && videoPath) {
      return (
        <video
          src={publicVideoUrl}
          autoPlay={isLoop}
          loop={isLoop}
          muted
          controls={!isLoop}
          playsInline
          onError={() => setHasError(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )
    }

    return (
      <img 
        src={imagePath} 
        alt={title} 
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    )
  }

  return (
    <section className="py-5">
      <div className="container-fluid">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-white">Projects</h2>
        </motion.div>

        {/* Filter Navigation */}
        <div className="d-flex flex-wrap gap-2 mb-4 no-print">
          {['all', 'mobile', 'web', 'ai'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`filter-btn text-capitalize ${filter === cat ? 'active' : ''}`}
            >
              {cat === 'ai' ? 'AI / ML' : cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="row g-4 mt-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-md-6 col-lg-4">
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="glass-panel project-card h-100"
                >
                  {/* Loop video container / image fallback */}
                  <div className="project-preview-wrapper">
                    <ProjectMedia 
                      videoPath={project.videoName} 
                      imagePath={project.image} 
                      title={project.title}
                      isLoop={true}
                    />
                    
                    <div className="project-overlay">
                      <h4 className="text-white mb-2 fs-5">{project.title}</h4>
                      <p className="small text-info mb-3">
                        {project.tech.slice(0, 3).join(' • ')}
                      </p>
                      <button 
                        onClick={() => setSelectedProject(project)}
                        className="btn btn-primary btn-sm rounded-pill px-3 py-1.5 shadow"
                      >
                        <i className="bi bi-play-circle-fill me-1"></i> Watch Demo / Details
                      </button>
                    </div>
                  </div>

                  <div className="p-3">
                    <h3 className="h5 text-white mb-2 text-truncate" title={project.title}>
                      {project.title}
                    </h3>
                    <p className="small text-muted line-clamp-2 mb-0">
                      {project.problem}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Detail Modal Overlay */}
      {selectedProject && (
        <div className="modal fade show d-block modal-dark no-print" tabIndex="-1" role="dialog" style={{ background: 'rgba(5, 7, 12, 0.9)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title text-info">{selectedProject.title}</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setSelectedProject(null)} 
                  aria-label="Close"
                ></button>
              </div>
              
              <div className="modal-body">
                {/* AI-Generated Presentation Video Simulator */}
                <div className="mb-4">
                  <ModalVideoPlayer project={selectedProject} />
                </div>

                <motion.div
                  variants={modalStaggerContainer}
                  initial="hidden"
                  animate="show"
                >
                  <motion.div variants={modalFadeItem} className="mb-4">
                    <span className="small text-white-50 d-block mb-2">Technologies Used:</span>
                    <div>
                      {selectedProject.tech.map((t, idx) => (
                        <span key={idx} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div variants={modalFadeItem} className="row gy-3">
                    <div className="col-md-6">
                      <div className="bg-dark bg-opacity-25 border border-secondary border-opacity-10 p-3 rounded-3 h-100">
                        <h6 className="text-secondary fw-semibold mb-2">
                          <i className="bi bi-exclamation-circle text-danger me-1"></i> What It Solves (The Problem)
                        </h6>
                        <p className="small text-light mb-0" style={{ opacity: 0.85, lineHeight: '1.5' }}>
                          {selectedProject.problem}
                        </p>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="bg-dark bg-opacity-25 border border-secondary border-opacity-10 p-3 rounded-3 h-100">
                        <h6 className="text-secondary fw-semibold mb-2">
                          <i className="bi bi-lightbulb text-success me-1"></i> How It Solves (The Solution)
                        </h6>
                        <p className="small text-light mb-0" style={{ opacity: 0.85, lineHeight: '1.5' }}>
                          {selectedProject.solution}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={modalFadeItem} className="mt-4">
                    <h6 className="text-secondary fw-semibold mb-2">Key Engineering Highlights:</h6>
                    <ul className="small text-light ps-3" style={{ opacity: 0.85 }}>
                      {selectedProject.features.map((f, idx) => (
                        <li key={idx} className="mb-1">{f}</li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              </div>
              
              <div className="modal-footer border-top border-secondary border-opacity-10 py-3">
                <a
                  href={selectedProject.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-secondary text-white rounded-pill px-3 py-1.5 me-2"
                >
                  <i className="bi bi-github"></i> Codebase
                </a>
                {selectedProject.links.live && selectedProject.links.live !== '#'
                  ? (
                    <a
                      href={selectedProject.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-success text-white rounded-pill px-3 py-1.5 me-2"
                    >
                      <i className="bi bi-box-arrow-up-right"></i> Live Demo
                    </a>
                  )
                  : null}
                <button
                  type="button"
                  className="btn btn-sm btn-primary rounded-pill px-3 py-1.5"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Projects
