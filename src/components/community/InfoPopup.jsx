import { motion, AnimatePresence } from 'framer-motion'

export default function InfoPopup({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="info-popup"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          transition={{ type: 'spring', stiffness: 160, damping: 16 }}
        >
          <button className="close" onClick={onClose}>✕</button>
          <h4>Community Info Booth</h4>
          <p>Find resources, programs, and support services near you.</p>
          <button className="learn">Learn More</button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
