import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaArrowDown, FaDownload } from 'react-icons/fa'
import './Hero.css'

const ROLES = ['Full Stack Developer', 'MERN Stack Developer', 'Laravel Developer', 'React Developer']

function useTyping(words, spd = 80, pause = 1800) {
  const [idx, setIdx] = useState(0)
  const [sub, setSub] = useState(0)
  const [del, setDel] = useState(false)
  const [txt, setTxt] = useState('')

  useEffect(() => {
    const cur = words[idx]
    if (!del && sub === cur.length) {
      const t = setTimeout(() => setDel(true), pause)
      return () => clearTimeout(t)
    }
    if (del && sub === 0) { setDel(false); setIdx(p => (p + 1) % words.length); return }
    const t = setTimeout(() => {
      setSub(p => p + (del ? -1 : 1))
      setTxt(cur.substring(0, sub + (del ? -1 : 1)))
    }, del ? spd / 2 : spd)
    return () => clearTimeout(t)
  }, [sub, del, idx, words])

  return txt
}

export default function Hero() {
  const typed = useTyping(ROLES)
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="hero">
      {/* Glow blobs */}
      <div className="hero-blob hero-blob--l" />
      <div className="hero-blob hero-blob--r" />

      <div className="hero__wrap container">
        {/* ── LEFT ── */}
        <div className="hero__left">
          <motion.p className="hero__eyebrow"
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}>
            &lt; Welcome to my portfolio /&gt;
          </motion.p>

          <motion.h1 className="hero__name"
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}>
            Hi, I'm <span className="grad hero__highlight">Faizan Ahmad</span>
          </motion.h1>

          <motion.div className="hero__role"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}>
            <span className="role-pre">I am a </span>
            <span className="role-typed">{typed}</span>
            <span className="role-cur">|</span>
          </motion.div>

          <motion.p className="hero__desc"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}>
            I build modern, responsive, and scalable web applications using
            frontend and backend technologies. From elegant UIs to powerful
            APIs — I craft the full picture.
          </motion.p>

          <motion.div className="hero__btns"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}>
            <button className="btn btn-cyan" onClick={() => go('projects')}>View Projects</button>
            <a className="btn btn-outline" href="/cv.pdf" download><FaDownload /> Download CV</a>
            <button className="btn btn-purple" onClick={() => go('contact')}>Contact Me</button>
          </motion.div>

          <motion.div className="hero__socials"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          </motion.div>
        </div>

        {/* ── RIGHT — 3D Orb ── */}
        <motion.div className="hero__right"
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}>
          <div className="orb">
            <div className="orb__ring orb__ring--1" />
            <div className="orb__ring orb__ring--2" />
            <div className="orb__ring orb__ring--3" />
            <div className="orb__core">
              <span className="orb__word">FULL</span>
              <span className="orb__word orb__word--c">STACK</span>
              <span className="orb__word orb__word--sm">DEV</span>
            </div>
            <span className="badge badge--tl">React</span>
            <span className="badge badge--tr">Node.js</span>
            <span className="badge badge--bl">Laravel</span>
            <span className="badge badge--br">MongoDB</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div className="hero__scroll"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        <FaArrowDown className="scroll-ico" />
        <span>Scroll Down</span>
      </motion.div>
    </section>
  )
}
