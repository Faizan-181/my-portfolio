import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import './Navbar.css'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const ids = links.map(l => l.href.slice(1))
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${ids[i]}`); break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (href) => {
    setOpen(false); setActive(href)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav__inner">
        <a className="nav__logo" href="#home" onClick={e => { e.preventDefault(); go('#home') }}>
          <span className="logo-txt">FA</span>
          <span className="logo-dot" />
        </a>

        <ul className="nav__links">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`nav__a ${active === l.href ? 'nav__a--on' : ''}`}
                onClick={e => { e.preventDefault(); go(l.href) }}
              >
                {l.label}
                <span className="nav__line" />
              </a>
            </li>
          ))}
        </ul>

        <a className="nav__cta" href="#contact" onClick={e => { e.preventDefault(); go('#contact') }}>
          Hire Me
        </a>

        <button className="nav__burger" onClick={() => setOpen(!open)} aria-label="menu">
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav__mob"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
          >
            <ul>
              {links.map((l, i) => (
                <motion.li key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <a
                    href={l.href}
                    className={`mob-a ${active === l.href ? 'mob-a--on' : ''}`}
                    onClick={e => { e.preventDefault(); go(l.href) }}
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
