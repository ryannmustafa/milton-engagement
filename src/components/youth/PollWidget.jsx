import { useState } from 'react'
import { motion } from 'framer-motion'

export default function PollWidget() {
  const [voted, setVoted] = useState(null)
  const counts = { a: 64, b: 36 }

  return (
    <div className="poll-widget">
      <div className="q">Best after-school program?</div>
      {[
        { id: 'a', label: 'Basketball League' },
        { id: 'b', label: 'Robotics Club' },
      ].map((opt) => {
        const pct = voted ? counts[opt.id] : 0
        return (
          <div
            key={opt.id}
            className="poll-option"
            onClick={() => !voted && setVoted(opt.id)}
          >
            <motion.div
              className="fill"
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            />
            <div className="text">
              <span>{opt.label}</span>
              <span className="pct">{voted ? `${counts[opt.id]}%` : '–'}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
