import { motion } from 'framer-motion'
import { Chevron } from '../Icons.jsx'

const ACTIONS = [
  { icon: '🗑️', label: 'Waste sorted', sub: 'Today · 2:14 PM', pts: 10, color: '#5AC8FA' },
  { icon: '🎓', label: 'Workshop attended', sub: 'Yesterday · 5:00 PM', pts: 25, color: '#AF52DE' },
  { icon: '🌳', label: 'Tree planted', sub: '2 days ago', pts: 50, color: '#34C759' },
  { icon: '♻️', label: 'Recycling drive', sub: 'Last weekend', pts: 30, color: '#007AFF' },
]

export default function ActionLog() {
  return (
    <div className="list">
      {ACTIONS.map((a, i) => (
        <motion.button
          key={a.label}
          className="list-row"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 + i * 0.07 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="icon-tile" style={{ background: a.color }}>{a.icon}</div>
          <div className="row-body">
            <div className="row-title">{a.label}</div>
            <div className="row-sub">{a.sub}</div>
          </div>
          <div className="row-trail">
            <span style={{ color: 'var(--ios-green)', fontWeight: 600, fontSize: 15, fontVariantNumeric: 'tabular-nums' }}>
              +{a.pts}
            </span>
            <Chevron className="chevron" />
          </div>
        </motion.button>
      ))}
    </div>
  )
}
