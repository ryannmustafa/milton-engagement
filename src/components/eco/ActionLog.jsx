import { motion } from 'framer-motion'

const ACTIONS = [
  { icon: '🗑️', label: 'Waste sorted', pts: 10 },
  { icon: '🎓', label: 'Workshop attended', pts: 25 },
  { icon: '🌳', label: 'Tree planted', pts: 50 },
  { icon: '♻️', label: 'Recycling drive', pts: 30 },
]

export default function ActionLog() {
  return (
    <div className="card action-log">
      {ACTIONS.map((a, i) => (
        <motion.div
          key={a.label}
          className="row"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 + i * 0.12 }}
        >
          <span>
            <span style={{ marginRight: 8 }}>{a.icon}</span>
            {a.label}
          </span>
          <span className="pts">+{a.pts} pts</span>
        </motion.div>
      ))}
    </div>
  )
}
