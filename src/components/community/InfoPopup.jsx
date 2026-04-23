import { motion, AnimatePresence } from 'framer-motion'

export default function InfoPopup({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <div className="sheet-handle" />
            <h4>Community Info Booth</h4>
            <p>Find resources, programs, and support services near you. Our team is here to help connect you with what you need.</p>
            <button className="btn-primary" onClick={onClose}>Learn More</button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
