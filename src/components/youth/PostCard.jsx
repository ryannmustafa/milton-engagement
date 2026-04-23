import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import PollWidget from './PollWidget.jsx'

export default function PostCard({ user, initial, caption, gradient, likes, comments, hasPoll }) {
  const [liked, setLiked] = useState(false)
  const [bursts, setBursts] = useState([])

  const onLike = () => {
    setLiked((l) => !l)
    const id = Math.random()
    setBursts((b) => [...b, id])
    setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 700)
  }

  return (
    <motion.div
      className="post-card"
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 200 }}
    >
      <div className="video-area" style={{ background: gradient }}>
        <div className="user-row">
          <div className="avatar">{initial}</div>
          <span className="user-name">@{user}</span>
        </div>
        <span className="caption">{caption}</span>
      </div>
      <div className="actions">
        <div className="a" onClick={onLike} style={{ position: 'relative' }}>
          <motion.span
            className="icon"
            animate={liked ? { scale: [1, 1.6, 1], color: '#E8512F' } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 280 }}
          >
            {liked ? '❤️' : '🤍'}
          </motion.span>
          <span>{liked ? likes + 1 : likes}</span>
          <AnimatePresence>
            {bursts.map((id) => (
              <motion.span
                key={id}
                className="heart-burst"
                initial={{ y: 0, opacity: 1, scale: 0.6 }}
                animate={{ y: -36, opacity: 0, scale: 1.4 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
              >
                ❤️
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
        <div className="a">
          <span className="icon">💬</span>
          <span>{comments}</span>
        </div>
        <div className="a">
          <span className="icon">↗</span>
          <span>Share</span>
        </div>
        <div className="a">
          <span className="icon">📊</span>
          <span>Poll</span>
        </div>
      </div>
      {hasPoll && <PollWidget />}
    </motion.div>
  )
}
