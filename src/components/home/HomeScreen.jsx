import { useRef } from 'react'
import { motion } from 'framer-motion'
import NavBar from '../NavBar.jsx'
import { Chevron } from '../Icons.jsx'

const TILES = [
  { id: 'youth', label: 'Youth Hub', desc: 'Stories from local youth', icon: '🎬', color: '#FF2D55' },
  { id: 'feedback', label: 'Feedback', desc: 'Surveys & request status', icon: '💬', color: '#007AFF' },
  { id: 'eco', label: 'Eco Action', desc: 'Earn community points', icon: '🌿', color: '#34C759' },
  { id: 'community', label: 'Community', desc: 'Partners & inclusion', icon: '🤝', color: '#FF9500' },
]

const SHORTCUTS = [
  { id: 'feedback', label: 'Track my request', sub: 'Financial aid · 24/02', color: '#FF3B30', icon: '📋' },
  { id: 'eco', label: 'Today\'s eco-challenge', sub: '+50 pts available', color: '#34C759', icon: '🌳' },
  { id: 'community', label: 'Community info booth', sub: 'Resources near you', color: '#5AC8FA', icon: 'ⓘ' },
]

export default function HomeScreen({ onNavigate }) {
  const scrollRef = useRef(null)

  return (
    <div className="screen">
      <NavBar title="Milton" scrollRef={scrollRef} />
      <div className="screen-content" ref={scrollRef}>
        <motion.div
          className="hero-card"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        >
          <span className="eyebrow">Town of Milton</span>
          <h2>Welcome to your community</h2>
          <p>Engage with local services, share feedback, and take action together.</p>
        </motion.div>

        <div className="section-header">Sections</div>
        <div className="tile-grid">
          {TILES.map((t, i) => (
            <motion.button
              key={t.id}
              className="tile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, type: 'spring', stiffness: 240, damping: 22 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate(t.id)}
            >
              <div className="icon-tile" style={{ background: t.color }}>{t.icon}</div>
              <div className="tile-title">{t.label}</div>
              <div className="tile-desc">{t.desc}</div>
            </motion.button>
          ))}
        </div>

        <div className="section-header">Quick actions</div>
        <div className="list">
          {SHORTCUTS.map((s) => (
            <button key={s.id + s.label} className="list-row" onClick={() => onNavigate(s.id)}>
              <div className="icon-tile" style={{ background: s.color }}>{s.icon}</div>
              <div className="row-body">
                <div className="row-title">{s.label}</div>
                <div className="row-sub">{s.sub}</div>
              </div>
              <Chevron className="chevron" />
            </button>
          ))}
        </div>

        <div className="section-footer">
          Information shown is for demonstration only. The Town of Milton community engagement platform is a school project mockup.
        </div>
      </div>
    </div>
  )
}
