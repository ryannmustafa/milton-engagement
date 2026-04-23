import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STAGES = [
  { label: 'Received', date: '24/02', icon: '✊' },
  { label: 'Review', date: '26/02', icon: '★' },
  { label: 'Assessment', date: '30/02', icon: '📋' },
  { label: 'Resolution', date: '4/03', icon: '🤝' },
]

export default function FeedbackTracker() {
  const [filled, setFilled] = useState(0)
  const [showNotif, setShowNotif] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setFilled(1), 400)
    const t2 = setTimeout(() => setFilled(2), 900)
    const t3 = setTimeout(() => setFilled(3), 1400)
    const t4 = setTimeout(() => setShowNotif(true), 1900)
    const t5 = setTimeout(() => setShowNotif(false), 4200)
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout)
  }, [])

  return (
    <div className="card tracker-card">
      <div className="banner">Feedback: Financial Aid Concern · 24/02/26</div>
      <div className="timeline">
        <div className="line" />
        {STAGES.map((stage, i) => (
          <motion.div
            key={stage.label}
            className={`stage ${i < filled ? 'filled' : ''}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 + i * 0.1 }}
          >
            <motion.div
              className="icon-circle"
              animate={i < filled ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.4 }}
            >
              {stage.icon}
            </motion.div>
            <span className="label">{stage.label}</span>
            <span className="date">{stage.date}</span>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {showNotif && (
          <motion.div
            className="notification-popup"
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
          >
            <span>✓</span> Your request has been addressed
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
