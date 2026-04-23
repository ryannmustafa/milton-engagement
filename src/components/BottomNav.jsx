const ITEMS = [
  { id: 'info', label: 'Info', icon: 'i' },
  { id: 'phone', label: 'Phone', icon: '☏' },
  { id: 'doc', label: 'Doc', icon: '▤' },
]

export default function BottomNav({ active = 'info', onChange }) {
  return (
    <div className="bottom-nav">
      {ITEMS.map((item) => (
        <button
          key={item.id}
          className={`nav-item ${active === item.id ? 'active' : ''}`}
          onClick={() => onChange?.(item.id)}
          aria-label={item.label}
        >
          {item.icon}
        </button>
      ))}
    </div>
  )
}
