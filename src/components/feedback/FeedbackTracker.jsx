import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckIcon, StarIcon, ClipboardIcon, HandshakeIcon, InboxIcon } from '../Icons.jsx'

const STAGES = [
  { label: 'Received', date: 'Feb 24', Icon: InboxIcon },
  { label: 'Review', date: 'Feb 26', Icon: StarIcon },
  { label: 'Assessment', date: 'Mar 1', Icon: ClipboardIcon },
  { label: 'Resolution', date: 'Mar 4', Icon: HandshakeIcon },
]

export default function FeedbackTracker() {
  const [filled, setFilled] = useState(0)
  const [showNotif, setShowNotif] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setFilled(1), 350)
    const t2 = setTimeout(() => setFilled(2), 800)
    const t3 = setTimeout(() => setFilled(3), 1250)
    const t4 = setTimeout(() => setShowNotif(true), 1700)
    const t5 = setTimeout(() => setShowNotif(false), 4200)
    return () => [t1, t2, t3, t4, t5].forEach(clearTimeout)
  }, [])

  return (
    <div className="list">
      <div className="tracker-card">
        <div className="tracker-banner">
          <span className="pill-dot" />
          Financial Aid Concern · Submitted Feb 24
        </div>
        <div className="timeline">
          <div className="line" />
          {STAGES.map((stage, i) => {
            const I = stage.Icon
            return (
              <motion.div
                key={stage.label}
                className={`stage ${i < filled ? 'filled' : ''}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + i * 0.08 }}
              >
                <motion.div
                  className="icon-circle"
                  animate={i < filled ? { scale: [1, 1.18, 1] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <I />
                </motion.div>
                <span className="stage-label">{stage.label}</span>
                <span className="stage-date">{stage.date}</span>
              </motion.div>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {showNotif && (
          <motion.div
            className="notification-popup"
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
          >
            <span className="check"><CheckIcon style={{ width: 14, height: 14 }} /></span>
            Your request has been addressed
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
