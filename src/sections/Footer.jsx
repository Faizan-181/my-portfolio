import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaArrowUp } from 'react-icons/fa'
import './Footer.css'

const socials = [
  { icon: <FaGithub />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FaFacebook />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/92XXXXXXXXXX', label: 'WhatsApp' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__line" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="grad footer__logo">FA</span>
          <span className="footer__sub">Full Stack Web Developer</span>
        </div>
        <div className="footer__socials">
          {socials.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="footer__sl" aria-label={s.label}>{s.icon}</a>
          ))}
        </div>
        <p className="footer__copy">© 2026 <span className="grad">Faizan Ahmad</span>. All Rights Reserved.</p>
      </div>
      <motion.button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} whileHover={{ y: -3 }} aria-label="Back to top">
        <FaArrowUp />
      </motion.button>
    </footer>
  )
}
