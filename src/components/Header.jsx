import Logo from './Logo.jsx'

export default function Header({ title, onHome }) {
  return (
    <div className="app-header">
      <Logo size={36} />
      <span className="title">{title}</span>
      {onHome && (
        <button className="home-btn" onClick={onHome} aria-label="Home">
          ⌂
        </button>
      )}
    </div>
  )
}
