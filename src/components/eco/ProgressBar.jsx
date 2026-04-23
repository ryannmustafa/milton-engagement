import { motion } from 'framer-motion'

export default function ProgressBar({ value = 1250, goal = 2000 }) {
  const pct = Math.min((value / goal) * 100, 100)
  return (
    <div className="card progress-card">
      <div className="lbl">
        <span>Community Goal</span>
        <span>{value.toLocaleString()} / {goal.toLocaleString()} pts</span>
      </div>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
