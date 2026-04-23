import { motion } from 'framer-motion'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const EVENT_DAYS = { 4: 'alt', 9: '', 14: 'alt2', 18: 'alt', 23: '', 27: 'alt2' }

const PARTNERS = [
  'Craig Kielburger SS',
  'Elsie MacGill SS',
  'Milton District HS',
  'Bishop Reding CSS',
  'E.C. Drury HS',
]

export default function PartnerCalendar() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1)

  return (
    <div className="card panel">
      <h3>FACILITY & SCHOOL PARTNERSHIPS</h3>
      <div className="calendar-grid">
        {DAYS.map((d, i) => (
          <div key={i} className="day-name">{d}</div>
        ))}
        {days.map((d) => {
          const ev = EVENT_DAYS[d]
          const cls = ev !== undefined ? `day has-event ${ev}` : 'day'
          return (
            <div key={d} className={cls}>{d}</div>
          )
        })}
      </div>
      <div className="partner-list">
        {PARTNERS.map((p, i) => (
          <motion.div
            key={p}
            className="partner-row"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.18 }}
          >
            <span className="dot" />
            {p}
          </motion.div>
        ))}
      </div>
    </div>
  )
}
