import { motion } from 'framer-motion'
import { FaCode, FaServer, FaMobileAlt, FaLayerGroup, FaBriefcase, FaGlobe } from 'react-icons/fa'
import { fadeUp, stagger, cardV, vp } from '../hooks/anim'
import './Services.css'

const svcs = [
  { icon: <FaCode />, title: 'Frontend Development', desc: 'Fast, responsive, visually stunning interfaces with React.js, HTML5, CSS3 and Bootstrap.', badge: 'React · HTML · CSS', c: 'cyan' },
  { icon: <FaServer />, title: 'Backend API Development', desc: 'Secure, scalable REST APIs built with Node.js, Express, PHP — well-structured and documented.', badge: 'Node · Express · PHP', c: 'purple' },
  { icon: <FaBriefcase />, title: 'Laravel Applications', desc: 'Full-featured apps with auth, CRUD, file uploads and more using Laravel and MySQL.', badge: 'Laravel · MySQL', c: 'cyan' },
  { icon: <FaLayerGroup />, title: 'MERN Stack Apps', desc: 'Complete full stack apps using MongoDB, Express, React and Node with seamless integration.', badge: 'MERN Stack', c: 'purple' },
  { icon: <FaMobileAlt />, title: 'Responsive Web Design', desc: 'Mobile-first designs that look great on every device — from desktop to smartphone.', badge: 'Mobile-First', c: 'cyan' },
  { icon: <FaGlobe />, title: 'Portfolio & Business Sites', desc: 'Custom portfolio and landing pages with modern design, animations and fast performance.', badge: 'Custom Design', c: 'purple' },
]

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          <h2 className="section-title">My Services</h2>
          <div className="section-divider" />
          <p className="section-sub">What I can build for you</p>
        </motion.div>
        <motion.div className="svcs__grid" variants={stagger} initial="hidden" whileInView="visible" viewport={vp}>
          {svcs.map(s => (
            <motion.div key={s.title} className={`svc glass svc--${s.c}`} variants={cardV} whileHover={{ y: -6 }}>
              <div className={`svc__ico svc__ico--${s.c}`}>{s.icon}</div>
              <h3 className="svc__title">{s.title}</h3>
              <p className="svc__desc">{s.desc}</p>
              <span className={`svc__badge svc__badge--${s.c}`}>{s.badge}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
