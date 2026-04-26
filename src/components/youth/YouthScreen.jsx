import { useRef } from 'react'
import { motion } from 'framer-motion'
import NavBar from '../NavBar.jsx'
import PostCard from './PostCard.jsx'

const IMG = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=75`

const POSTS = [
  {
    user: 'milton.youth',
    initial: 'M',
    avatarColor: '#34C759',
    time: '2h ago',
    caption: 'Eco-Challenge this weekend 🌱',
    image: IMG('1542601906990-b4d3fb778b09'),
    gradient: 'linear-gradient(160deg, #006B54, #C4C820)',
    likes: 312,
    comments: 24,
    hasPoll: false,
  },
  {
    user: 'after.school.hub',
    initial: 'A',
    avatarColor: '#FF9500',
    time: '5h ago',
    caption: 'Join the after-school basketball fundraiser 🏀',
    image: IMG('1577471488278-16eec37ffcc2'),
    gradient: 'linear-gradient(160deg, #E8512F, #A8005C)',
    likes: 189,
    comments: 41,
    hasPoll: true,
  },
  {
    user: 'town.ambassador',
    initial: 'T',
    avatarColor: '#007AFF',
    time: 'Yesterday',
    caption: 'New mural unveiled downtown 🎨',
    image: IMG('1536924940846-227afb31e2a5'),
    gradient: 'linear-gradient(160deg, #00AEEF, #005DA0)',
    likes: 542,
    comments: 88,
    hasPoll: false,
  },
  {
    user: 'milton.studio',
    initial: 'S',
    avatarColor: '#FF2D55',
    time: '2d ago',
    caption: 'Open mic night Friday — sign up now 🎤',
    image: IMG('1453738773917-9c3eff1db985'),
    gradient: 'linear-gradient(160deg, #D4007A, #E8512F)',
    likes: 233,
    comments: 17,
    hasPoll: false,
  },
]

export default function YouthScreen() {
  const scrollRef = useRef(null)
  return (
    <div className="screen">
      <NavBar title="Youth Hub" scrollRef={scrollRef} />
      <div className="screen-content" ref={scrollRef}>
        <div className="section-header">For you</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {POSTS.map((p, i) => (
            <motion.div
              key={p.user}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i, type: 'spring', stiffness: 220, damping: 24 }}
            >
              <PostCard {...p} />
            </motion.div>
          ))}
        </div>
        <div className="section-footer" style={{ textAlign: 'center', paddingTop: 20 }}>
          Engagement starts where youth already are.
        </div>
      </div>
    </div>
  )
}
