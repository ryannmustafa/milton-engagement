import { motion } from 'framer-motion'
import Header from '../Header.jsx'
import BottomNav from '../BottomNav.jsx'
import PostCard from './PostCard.jsx'

const POSTS = [
  {
    user: 'milton.youth',
    initial: 'M',
    caption: 'Eco-Challenge this weekend 🌱',
    gradient: 'linear-gradient(160deg, #006B54, #C4C820)',
    likes: 312,
    comments: 24,
    hasPoll: false,
  },
  {
    user: 'after.school.hub',
    initial: 'A',
    caption: 'Join the after-school basketball fundraiser 🏀',
    gradient: 'linear-gradient(160deg, #E8512F, #A8005C)',
    likes: 189,
    comments: 41,
    hasPoll: true,
  },
  {
    user: 'town.ambassador',
    initial: 'T',
    caption: 'New mural unveiled downtown 🎨',
    gradient: 'linear-gradient(160deg, #00AEEF, #005DA0)',
    likes: 542,
    comments: 88,
    hasPoll: false,
  },
  {
    user: 'milton.studio',
    initial: 'S',
    caption: 'Open mic night Friday — sign up now 🎤',
    gradient: 'linear-gradient(160deg, #D4007A, #E8512F)',
    likes: 233,
    comments: 17,
    hasPoll: false,
  },
]

export default function YouthScreen({ onHome }) {
  return (
    <>
      <Header title="YOUTH HUB" onHome={onHome} />
      <div className="phone-content">
        <div className="youth-wrap">
          {POSTS.map((p, i) => (
            <motion.div
              key={p.user}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
            >
              <PostCard {...p} />
            </motion.div>
          ))}
          <motion.div
            className="overlay-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.95 }}
            transition={{ delay: 1 }}
          >
            “Engagement starts where youth already are.”
          </motion.div>
        </div>
      </div>
      <BottomNav active="info" />
    </>
  )
}
