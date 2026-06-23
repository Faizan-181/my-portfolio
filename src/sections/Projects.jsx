import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { fadeUp, stagger, cardV, vp } from '../hooks/anim'
import './Projects.css'

const projects = [
  { id: 1, title: 'Portfolio Website', cat: 'Frontend', tech: ['React', 'Vite', 'Framer Motion'], desc: 'A futuristic animated portfolio with interactive particles background, glassmorphism cards and smooth animations.', c: 'cyan', g: 'linear-gradient(135deg,rgba(0,229,255,0.15),rgba(176,0,255,0.08))' },
  { id: 2, title: 'Laravel Management System', cat: 'Backend', tech: ['PHP', 'Laravel', 'MySQL', 'Bootstrap'], desc: 'Backend-powered management system with full authentication, role-based access and CRUD operations.', c: 'purple', g: 'linear-gradient(135deg,rgba(176,0,255,0.15),rgba(0,229,255,0.08))' },
  { id: 3, title: 'MERN Stack Web App', cat: 'Full Stack', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], desc: 'Full stack application with JWT auth, REST APIs, dynamic React frontend and responsive modern UI.', c: 'cyan', g: 'linear-gradient(135deg,rgba(0,229,255,0.12),rgba(176,0,255,0.12))' },
  { id: 4, title: 'Business Website', cat: 'Frontend', tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], desc: 'Responsive business landing page with modern design, smooth animations, contact form and fast load times.', c: 'purple', g: 'linear-gradient(135deg,rgba(176,0,255,0.12),rgba(0,229,255,0.08))' },
]
const filters = ['All', 'Frontend', 'Backend', 'Full Stack']

export default function Projects() {
  const [f, setF] = useState('All')
  const shown = f === 'All' ? projects : projects.filter(p => p.cat === f)

  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          <h2 className="section-title">My Projects</h2>
          <div className="section-divider" />
          <p className="section-sub">A selection of things I've built</p>
        </motion.div>

        {/* Filter */}
        <motion.div className="proj__filters" variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          {filters.map(fl => (
            <button key={fl} className={`flt ${f === fl ? 'flt--on' : ''}`} onClick={() => setF(fl)}>{fl}</button>
          ))}
        </motion.div>

        <motion.div className="proj__grid" variants={stagger} initial="hidden" whileInView="visible" viewport={vp}>
          <AnimatePresence mode="popLayout">
            {shown.map(p => (
              <motion.div key={p.id} layout className={`pcard glass pcard--${p.c}`}
                variants={cardV} initial="hidden" animate="visible" exit={{ opacity: 0, scale: 0.9 }}>
                {/* Banner */}
                <div className="pcard__img" style={{ background: p.g }}>
                  <span className="pcard__cat">{p.cat}</span>
                  <div className="mock">
                    <div className="mock__bar"><span /><span /><span /></div>
                    <div className="mock__body">
                      <div className="mock__line" />
                      <div className="mock__line mock__line--s" />
                      <div className="mock__line" />
                    </div>
                  </div>
                </div>
                {/* Body */}
                <div className="pcard__body">
                  <h3 className="pcard__title">{p.title}</h3>
                  <p className="pcard__desc">{p.desc}</p>
                  <div className="pcard__tech">
                    {p.tech.map(t => <span key={t} className={`tbadge tbadge--${p.c}`}>{t}</span>)}
                  </div>
                  <div className="pcard__btns">
                    <a href="#" className={`btn ${p.c === 'cyan' ? 'btn-outline' : 'btn-purple'} btn-sm`}><FaExternalLinkAlt /> Live Demo</a>
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm"><FaGithub /> GitHub</a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
