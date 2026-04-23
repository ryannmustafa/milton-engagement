import { useState } from 'react'
import { motion } from 'framer-motion'

const ROWS = [
  { date: 'Wed · Mar 5', times: ['10:15 AM', '3:30 PM', '5:30 PM'] },
  { date: 'Thu · Mar 6', times: ['11:15 AM', '2:15 PM', '4:15 PM'] },
  { date: 'Fri · Mar 7', times: ['9:15 AM', '3:15 PM', '5:30 PM'] },
  { date: 'Sat · Mar 8', times: ['11:15 AM', '4:15 PM', '6:15 PM'] },
]

export default function InterviewSlots() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="list">
      {ROWS.map((row, i) => (
        <motion.div
          key={row.date}
          className="slot-card"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 + i * 0.06 }}
          style={{ borderTop: i === 0 ? 'none' : '0.5px solid var(--ios-separator)' }}
        >
          <div className="slot-date">{row.date}</div>
          <div className="slot-times">
            {row.times.map((t) => {
              const key = `${row.date}-${t}`
              return (
                <motion.button
                  key={key}
                  className={`chip ${selected === key ? 'selected' : ''}`}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSelected(key)}
                >
                  {t}
                </motion.button>
              )
            })}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
