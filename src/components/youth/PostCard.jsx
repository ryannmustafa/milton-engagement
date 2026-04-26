import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HeartIcon, HeartFillIcon, CommentIcon, ShareIcon, PollIcon } from '../Icons.jsx'
import PollWidget from './PollWidget.jsx'

export default function PostCard({ user, initial, time, caption, image, gradient, avatarColor, likes, comments, hasPoll }) {
  const [liked, setLiked] = useState(false)
  const [bursts, setBursts] = useState([])
  const [imgLoaded, setImgLoaded] = useState(false)

  const onLike = () => {
    setLiked((l) => !l)
    if (!liked) {
      const id = Math.random()
      setBursts((b) => [...b, id])
      setTimeout(() => setBursts((b) => b.filter((x) => x !== id)), 700)
    }
  }

  return (
    <motion.div className="post-card" whileTap={{ scale: 0.995 }}>
      <div className="post-header">
        <div className="avatar" style={{ background: avatarColor }}>{initial}</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span className="name">{user}</span>
          <span className="time">{time}</span>
        </div>
        <span className="more">···</span>
      </div>
      <div className="post-media" style={{ background: gradient }}>
        {image && (
          <img
            className={`post-image ${imgLoaded ? 'loaded' : ''}`}
            src={image}
            alt=""
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
          />
        )}
        <div className="post-overlay" />
        <span className="caption">{caption}</span>
      </div>
      <div className="post-actions">
        <div className="a" onClick={onLike}>
          <motion.span
            animate={liked ? { scale: [1, 1.3, 1] } : {}}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            style={{ color: liked ? 'var(--ios-red)' : 'var(--ios-label)', display: 'flex', position: 'relative' }}
          >
            {liked ? <HeartFillIcon /> : <HeartIcon />}
            <AnimatePresence>
              {bursts.map((id) => (
                <motion.span
                  key={id}
                  className="heart-burst"
                  initial={{ y: 0, opacity: 1, scale: 0.5 }}
                  animate={{ y: -38, opacity: 0, scale: 1.6 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  style={{ color: 'var(--ios-red)' }}
                >
                  <HeartFillIcon />
                </motion.span>
              ))}
            </AnimatePresence>
          </motion.span>
          <span>{liked ? likes + 1 : likes}</span>
        </div>
        <div className="a">
          <CommentIcon />
          <span>{comments}</span>
        </div>
        <div className="a">
          <ShareIcon />
        </div>
        <div className="spacer" />
        {hasPoll && (
          <div className="a">
            <PollIcon />
          </div>
        )}
      </div>
      {hasPoll && <PollWidget />}
    </motion.div>
  )
}
