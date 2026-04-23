import { motion } from 'framer-motion'
import Header from '../Header.jsx'
import BottomNav from '../BottomNav.jsx'
import Logo from '../Logo.jsx'

const CARDS = [
  {
    id: 'youth',
    label: 'Youth Engagement',
    desc: 'Voices, content, and challenges from local youth',
    icon: '🎬',
    color: '#A8005C',
  },
  {
    id: 'feedback',
    label: 'Feedback & Communication',
    desc: 'Surveys, interviews, and request tracking',
    icon: '💬',
    color: '#0072BC',
  },
  {
    id: 'eco',
    label: 'Environmental Action',
    desc: 'Earn points for sustainable community action',
    icon: '🌱',
    color: '#006B54',
  },
  {
    id: 'community',
    label: 'Partnerships & Inclusion',
    desc: 'Schools, services, and community access',
    icon: '🤝',
    color: '#E8512F',
  },
]

export default function HomeScreen({ onNavigate }) {
  return (
    <>
      <Header title="MILTON" />
      <div className="phone-content">
        <div className="home-wrap">
          <motion.div
            className="big-logo"
            initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 110, damping: 12 }}
          >
            <Logo size={108} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            Town of Milton
          </motion.h1>
          <motion.p
            className="subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ delay: 0.4 }}
          >
            Community Engagement Platform
          </motion.p>

          <div className="home-cards">
            {CARDS.map((c, i) => (
              <motion.button
                key={c.id}
                className="home-card"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 + i * 0.12, type: 'spring', stiffness: 90 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate(c.id)}
              >
                <div className="icon" style={{ background: c.color }}>
                  {c.icon}
                </div>
                <div>
                  <span className="label">{c.label}</span>
                  <span className="desc">{c.desc}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="info" />
    </>
  )
}
