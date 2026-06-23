import { motion } from 'framer-motion'
import { FaCode, FaServer, FaLayerGroup, FaPalette } from 'react-icons/fa'
import { fadeUp, stagger, cardV, vp } from '../hooks/anim'
import './About.css'

const cards = [
  { icon: <FaCode />, title: 'Frontend Development', desc: 'Pixel-perfect, responsive UIs with React, HTML5, CSS3 and Bootstrap.', c: 'cyan' },
  { icon: <FaServer />, title: 'Backend Development', desc: 'Scalable REST APIs and server logic with Node.js, Express, Laravel & PHP.', c: 'purple' },
  { icon: <FaLayerGroup />, title: 'Full Stack Projects', desc: 'End-to-end MERN & Laravel apps — from database design to deployment.', c: 'cyan' },
  { icon: <FaPalette />, title: 'Clean UI/UX', desc: 'Intuitive, modern interfaces that are beautiful and delightful to use.', c: 'purple' },
]
const stats = [
  { v: '10+', l: 'Technologies' },
  { v: '20+', l: 'Projects' },
  { v: '2+', l: 'Years Exp.' },
  { v: '100%', l: 'Dedication' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          <h2 className="section-title">About Me</h2>
          <div className="section-divider" />
        </motion.div>

        <div className="about__grid">
          {/* Bio */}
          <motion.div className="about__bio" variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
            <div className="about__ava">
              <div className="ava-inner"><span className="grad ava-txt">FA</span></div>
              <div className="ava-ring" />
            </div>
            <h3 className="about__name">Faizan Ahmad</h3>
            <p className="about__tag">Full Stack Web Developer</p>
            <p className="about__p">I am a passionate Full Stack Web Developer skilled in building modern, responsive, and user-friendly websites and web applications. I work with HTML, CSS, JavaScript, Bootstrap, PHP, Laravel, and the MERN stack.</p>
            <p className="about__p">I enjoy creating clean interfaces, powerful backend systems, and complete web solutions. My goal is to write code that is not just functional — but elegant, maintainable, and built to last.</p>
            <div className="about__stats">
              {stats.map(s => (
                <div key={s.l} className="stat">
                  <span className="grad stat__v">{s.v}</span>
                  <span className="stat__l">{s.l}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Cards */}
          <motion.div className="about__cards" variants={stagger} initial="hidden" whileInView="visible" viewport={vp}>
            {cards.map(c => (
              <motion.div key={c.title} className={`a-card glass a-card--${c.c}`} variants={cardV}>
                <div className={`a-card__ico a-card__ico--${c.c}`}>{c.icon}</div>
                <h4 className="a-card__title">{c.title}</h4>
                <p className="a-card__desc">{c.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
