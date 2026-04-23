import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Chevron } from '../Icons.jsx'

const TYPES = [
  { id: 'survey', label: 'Survey', sub: 'Multi-question form', icon: '📝', color: '#007AFF' },
  { id: 'interview', label: 'Interview', sub: 'Schedule a 1:1 slot', icon: '🎤', color: '#FF9500' },
  { id: 'complaint', label: 'Complaint', sub: 'File a formal request', icon: '⚠️', color: '#FF3B30' },
]

export default function CommunicationType() {
  const [open, setOpen] = useState(false)
  const [type, setType] = useState('survey')
  const current = TYPES.find((t) => t.id === type)

  return (
    <>
      <div className="list">
        <button className="list-row" onClick={() => setOpen((o) => !o)}>
          <div className="icon-tile" style={{ background: current.color }}>{current.icon}</div>
          <div className="row-body">
            <div className="row-title">Communication Type</div>
            <div className="row-sub">{current.label}</div>
          </div>
          <Chevron className="chevron" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: 'hidden' }}
          >
            <div className="dropdown-list">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setType(t.id)
                    setOpen(false)
                  }}
                >
                  <span style={{ marginRight: 12 }}>{t.icon}</span>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span>{t.label}</span>
                    <span style={{ fontSize: 13, color: 'var(--ios-label-2)' }}>{t.sub}</span>
                  </div>
                  {type === t.id && <span className="check">✓</span>}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
