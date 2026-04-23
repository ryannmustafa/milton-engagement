import { motion } from 'framer-motion'

const TILES = [
  { icon: '♿', label: 'Accessibility' },
  { icon: '🌐', label: 'Multilingual Support' },
  { icon: '🤲', label: 'Community Integration' },
  { icon: '📚', label: 'Learning Resources' },
  { icon: '🏠', label: 'Housing Support' },
  { icon: '💼', label: 'Employment Programs' },
]

export default function InclusionGrid() {
  return (
    <div className="card panel">
      <h3>INCLUSION & ACCESSIBILITY</h3>
      <div className="inclusion-grid">
        {TILES.map((t, i) => (
          <motion.button
            key={t.label}
            className="inclusion-tile"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 + i * 0.07 }}
            whileTap={{ scale: 0.92 }}
          >
            <div className="icon">{t.icon}</div>
            <div className="lbl">{t.label}</div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
