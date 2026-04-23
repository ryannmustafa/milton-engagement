import { motion } from 'framer-motion'

export default function ProgressBar({ value = 1250, goal = 2000 }) {
  const pct = Math.min((value / goal) * 100, 100)
  return (
    <div className="progress-card">
      <div className="lbl-row">
        <span className="strong">Community goal</span>
        <span className="sub">{value.toLocaleString()} / {goal.toLocaleString()} pts</span>
      </div>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  )
}
