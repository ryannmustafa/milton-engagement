import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ChatFAB() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-bubble"
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
          >
            👋 Hi! How can the Town of Milton help you today?
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        className="chat-fab"
        whileTap={{ scale: 0.94 }}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="icon">💬</span>
        24/7 Chat
      </motion.button>
    </>
  )
}
