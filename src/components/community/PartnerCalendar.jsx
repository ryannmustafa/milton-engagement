import { motion } from 'framer-motion'
import { Chevron } from '../Icons.jsx'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const EVENT_DAYS = { 4: 'alt', 9: '', 14: 'alt2', 18: 'alt', 23: '', 27: 'alt2' }
const TODAY = 22

const PARTNERS = [
  { name: 'Craig Kielburger SS', sub: '4 active programs', color: '#007AFF' },
  { name: 'Elsie MacGill SS', sub: '3 active programs', color: '#FF9500' },
  { name: 'Milton District HS', sub: '5 active programs', color: '#34C759' },
  { name: 'Bishop Reding CSS', sub: '2 active programs', color: '#AF52DE' },
  { name: 'E.C. Drury HS', sub: '3 active programs', color: '#FF2D55' },
]

export default function PartnerCalendar() {
  const days = Array.from({ length: 30 }, (_, i) => i + 1)

  return (
    <>
      <div className="list">
        <div className="calendar">
          <div className="calendar-month">March 2026</div>
          <div className="calendar-grid">
            {DAYS.map((d, i) => (
              <div key={i} className="day-name">{d}</div>
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={'pad' + i} />
            ))}
            {days.map((d) => {
              const ev = EVENT_DAYS[d]
              const isToday = d === TODAY
              const cls = `day ${ev !== undefined ? `has-event ${ev}` : ''} ${isToday ? 'today' : ''}`.trim()
              return <div key={d} className={cls}>{d}</div>
            })}
          </div>
        </div>
      </div>

      <div className="section-header">School Partners</div>
      <div className="list">
        {PARTNERS.map((p, i) => (
          <motion.button
            key={p.name}
            className="list-row"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.12 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="icon-tile" style={{ background: p.color }}>🏫</div>
            <div className="row-body">
              <div className="row-title">{p.name}</div>
              <div className="row-sub">{p.sub}</div>
            </div>
            <Chevron className="chevron" />
          </motion.button>
        ))}
      </div>
    </>
  )
}
