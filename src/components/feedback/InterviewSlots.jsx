import { useState } from 'react'
import { motion } from 'framer-motion'

const ROWS = [
  { date: '5/03/26', times: ['10:15 am', '3:30 pm', '5:30 pm'] },
  { date: '6/03/26', times: ['11:15 am', '2:15 pm', '4:15 pm'] },
  { date: '7/03/26', times: ['09:15 am', '3:15 pm', '5:30 pm'] },
  { date: '8/03/26', times: ['11:15 am', '4:15 pm', '6:15 pm'] },
]

export default function InterviewSlots() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="card slots-card">
      {ROWS.map((row, i) => (
        <motion.div
          key={row.date}
          className="slot-row"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 + i * 0.08 }}
        >
          <span className="date">{row.date}</span>
          <div className="times">
            {row.times.map((t) => {
              const key = `${row.date}-${t}`
              return (
                <button
                  key={key}
                  className={`slot-chip ${selected === key ? 'selected' : ''}`}
                  onClick={() => setSelected(key)}
                >
                  {t}
                </button>
              )
            })}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
