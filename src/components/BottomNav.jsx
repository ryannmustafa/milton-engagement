import {
  HomeIcon, HomeFillIcon,
  ChatIcon, ChatFillIcon,
  PlayIcon, PlayFillIcon,
  LeafIcon, LeafFillIcon,
  PeopleIcon, PeopleFillIcon,
} from './Icons.jsx'

const TABS = [
  { id: 'home', label: 'Home', Icon: HomeIcon, IconFill: HomeFillIcon },
  { id: 'youth', label: 'Youth', Icon: PlayIcon, IconFill: PlayFillIcon },
  { id: 'feedback', label: 'Feedback', Icon: ChatIcon, IconFill: ChatFillIcon },
  { id: 'eco', label: 'Eco', Icon: LeafIcon, IconFill: LeafFillIcon },
  { id: 'community', label: 'Community', Icon: PeopleIcon, IconFill: PeopleFillIcon },
]

export default function BottomNav({ active, onChange }) {
  return (
    <nav className="tab-bar">
      {TABS.map((t) => {
        const Active = active === t.id
        const I = Active ? t.IconFill : t.Icon
        return (
          <button
            key={t.id}
            className={`tab-item ${Active ? 'active' : ''}`}
            onClick={() => onChange(t.id)}
          >
            <I />
            <span>{t.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
