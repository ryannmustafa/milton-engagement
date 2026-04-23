import { motion } from 'framer-motion'

const TILES = [
  { icon: '♿', label: 'Accessibility', color: '#007AFF' },
  { icon: '🌐', label: 'Multilingual', color: '#5AC8FA' },
  { icon: '🤲', label: 'Integration', color: '#FF9500' },
  { icon: '📚', label: 'Learning', color: '#AF52DE' },
  { icon: '🏠', label: 'Housing', color: '#34C759' },
  { icon: '💼', label: 'Employment', color: '#FF2D55' },
]

export default function InclusionGrid() {
  return (
    <div className="inclusion-grid">
      {TILES.map((t, i) => (
        <motion.button
          key={t.label}
          className="inclusion-tile"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 + i * 0.06, type: 'spring', stiffness: 240, damping: 20 }}
          whileTap={{ scale: 0.93 }}
        >
          <div className="icon-tile" style={{ background: t.color }}>{t.icon}</div>
          <div className="lbl">{t.label}</div>
        </motion.button>
      ))}
    </div>
  )
}
