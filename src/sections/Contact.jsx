import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaPaperPlane } from 'react-icons/fa'
import { fadeUp, stagger, cardV, vp } from '../hooks/anim'
import './Contact.css'

const info = [
  { icon: <FaEnvelope />, label: 'Email', val: 'your-email@example.com', href: 'mailto:your-email@example.com', c: 'cyan' },
  { icon: <FaPhone />, label: 'Phone', val: '+92 XXX XXXXXXX', href: 'tel:+92XXXXXXXXXX', c: 'purple' },
  { icon: <FaMapMarkerAlt />, label: 'Location', val: 'Pakistan', href: null, c: 'cyan' },
]
const socials = [
  { icon: <FaGithub />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FaFacebook />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaWhatsapp />, href: 'https://wa.me/92XXXXXXXXXX', label: 'WhatsApp' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = e => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          <h2 className="section-title">Let's Work Together</h2>
          <div className="section-divider" />
          <p className="section-sub">Have a project in mind? Let's build something amazing together.</p>
        </motion.div>

        <div className="contact__grid">
          {/* Info */}
          <motion.div className="contact__left" variants={stagger} initial="hidden" whileInView="visible" viewport={vp}>
            {info.map(it => (
              <motion.div key={it.label} className={`cinfo glass cinfo--${it.c}`} variants={cardV}>
                <div className={`cinfo__ico cinfo__ico--${it.c}`}>{it.icon}</div>
                <div>
                  <p className="cinfo__label">{it.label}</p>
                  {it.href
                    ? <a href={it.href} className="cinfo__val">{it.val}</a>
                    : <span className="cinfo__val">{it.val}</span>}
                </div>
              </motion.div>
            ))}
            <motion.div className="contact__socials" variants={fadeUp}>
              <p className="cs-label">Follow Me</p>
              <div className="cs-row">
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="cs-link" aria-label={s.label}>{s.icon}</a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div className="contact__form glass" variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
            <h3 className="cf-title">Send a Message</h3>
            {sent && <div className="cf-success">✓ Message sent! I'll get back to you soon.</div>}
            <form onSubmit={onSubmit} className="cf">
              <div className="cf-row">
                <div className="cf-group">
                  <label className="cf-label">Your Name</label>
                  <input name="name" value={form.name} onChange={onChange} className="cf-input" placeholder="John Doe" required />
                </div>
                <div className="cf-group">
                  <label className="cf-label">Email Address</label>
                  <input type="email" name="email" value={form.email} onChange={onChange} className="cf-input" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="cf-group">
                <label className="cf-label">Subject</label>
                <input name="subject" value={form.subject} onChange={onChange} className="cf-input" placeholder="Project Inquiry" required />
              </div>
              <div className="cf-group">
                <label className="cf-label">Message</label>
                <textarea name="message" value={form.message} onChange={onChange} className="cf-input cf-ta" placeholder="Tell me about your project..." rows={5} required />
              </div>
              <button type="submit" className="btn btn-cyan"><FaPaperPlane /> Send Message</button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
