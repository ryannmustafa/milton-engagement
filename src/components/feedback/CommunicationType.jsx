import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TYPES = ['Survey', 'Interview', 'Complaint']

export default function CommunicationType() {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('Survey')

  return (
    <div className="card comm-type-card">
      <div className="label-row">
        <span>Communication Type</span>
        <span className="check">✓</span>
      </div>
      <div className="selected">{type}</div>
      <div className="dropdown" onClick={() => setOpen((o) => !o)}>
        <span>Interview Slots</span>
        <span style={{ transition: 'transform 0.2s', display: 'inline-block', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="dropdown-list"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {TYPES.map((t) => (
              <button
                key={t}
                onClick={() => {
                  setType(t)
                  setOpen(false)
                }}
              >
                {t}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
