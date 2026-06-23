import { motion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaReact, FaPhp, FaNodeJs, FaGitAlt, FaGithub, FaNpm, FaDatabase } from 'react-icons/fa'
import { SiMongodb, SiMysql, SiExpress, SiLaravel, SiVite } from 'react-icons/si'
import { fadeUp, stagger, cardV, vp } from '../hooks/anim'
import './Skills.css'

const groups = [
  {
    cat: 'Frontend', c: 'cyan',
    skills: [
      { name: 'HTML5', icon: <FaHtml5 />, lvl: 95 },
      { name: 'CSS3', icon: <FaCss3Alt />, lvl: 90 },
      { name: 'JavaScript', icon: <FaJs />, lvl: 85 },
      { name: 'Bootstrap', icon: <FaBootstrap />, lvl: 88 },
      { name: 'React.js', icon: <FaReact />, lvl: 82 },
    ],
  },
  {
    cat: 'Backend', c: 'purple',
    skills: [
      { name: 'PHP', icon: <FaPhp />, lvl: 85 },
      { name: 'Laravel', icon: <SiLaravel />, lvl: 80 },
      { name: 'Node.js', icon: <FaNodeJs />, lvl: 78 },
      { name: 'Express.js', icon: <SiExpress />, lvl: 75 },
    ],
  },
  {
    cat: 'Database', c: 'cyan',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, lvl: 78 },
      { name: 'MySQL', icon: <SiMysql />, lvl: 82 },
    ],
  },
  {
    cat: 'Tools', c: 'purple',
    skills: [
      { name: 'Git', icon: <FaGitAlt />, lvl: 85 },
      { name: 'GitHub', icon: <FaGithub />, lvl: 88 },
      { name: 'VS Code', icon: <FaDatabase />, lvl: 95 },
      { name: 'npm', icon: <FaNpm />, lvl: 85 },
      { name: 'Vite', icon: <SiVite />, lvl: 78 },
    ],
  },
]

function Bar({ s, c, i }) {
  return (
    <motion.div className="sbar"
      initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
      viewport={vp} transition={{ delay: i * 0.07 }}>
      <div className="sbar__hd">
        <span className={`sbar__ico sbar__ico--${c}`}>{s.icon}</span>
        <span className="sbar__name">{s.name}</span>
        <span className={`sbar__pct sbar__pct--${c}`}>{s.lvl}%</span>
      </div>
      <div className="sbar__track">
        <motion.div className={`sbar__fill sbar__fill--${c}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${s.lvl}%` }}
          viewport={vp}
          transition={{ duration: 1, delay: 0.2 + i * 0.07, ease: 'easeOut' }} />
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vp}>
          <h2 className="section-title">My Skills</h2>
          <div className="section-divider" />
          <p className="section-sub">Technologies I use to build powerful web solutions</p>
        </motion.div>
        <motion.div className="skills__grid" variants={stagger} initial="hidden" whileInView="visible" viewport={vp}>
          {groups.map(g => (
            <motion.div key={g.cat} className={`sg glass sg--${g.c}`} variants={cardV}>
              <div className={`sg__hd sg__hd--${g.c}`}><span className="sg__cat">{g.cat}</span></div>
              {g.skills.map((s, i) => <Bar key={s.name} s={s} c={g.c} i={i} />)}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
