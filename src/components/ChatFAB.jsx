import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChatFillIcon } from './Icons.jsx'

export default function ChatFAB() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-bubble"
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 300, damping: 26 }}
          >
            👋 Hi! How can the Town of Milton help you today?
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        className="chat-fab"
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open chat"
      >
        <ChatFillIcon />
      </motion.button>
    </>
  )
}
