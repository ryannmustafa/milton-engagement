import { useState, useEffect } from 'react'

export default function Logo({ size = 36 }) {
  const [hasPng, setHasPng] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setHasPng(true)
    img.onerror = () => setHasPng(false)
    img.src = `${import.meta.env.BASE_URL}logo.png`
  }, [])

  if (hasPng) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="Town of Milton"
        width={size}
        height={size}
        style={{ display: 'block', objectFit: 'contain' }}
      />
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <defs>
        {/* Right (cyan) arc — open to the left */}
        <mask id="rightArcMask">
          <rect width="200" height="200" fill="black" />
          <path
            d="M 110 30 A 70 70 0 1 1 110 170 L 110 140 A 40 40 0 1 0 110 60 Z"
            fill="white"
          />
        </mask>
        {/* Left (magenta) arc — open to the right, smaller, lower */}
        <mask id="leftArcMask">
          <rect width="200" height="200" fill="black" />
          <path
            d="M 90 70 A 55 55 0 1 0 90 180 L 90 152 A 28 28 0 1 1 90 98 Z"
            fill="white"
          />
        </mask>
      </defs>

      {/* Right arc — cyan body */}
      <g mask="url(#rightArcMask)">
        <rect width="200" height="200" fill="#00AEEF" />
        {/* Dark blue cap at the top of the right arc */}
        <path d="M 80 0 L 200 0 L 200 70 L 80 70 Z" fill="#005DA0" />
      </g>

      {/* Left arc — magenta body with orange-red lower tail */}
      <g mask="url(#leftArcMask)">
        <rect width="200" height="200" fill="#A8005C" />
        {/* Orange-red lower tail */}
        <path d="M 60 130 L 200 130 L 200 200 L 60 200 Z" fill="#E8512F" />
        {/* Pink mid */}
        <path d="M 60 105 L 200 105 L 200 135 L 60 135 Z" fill="#D4007A" />
      </g>

      {/* Yellow-green wedge sitting between the arcs (inside the dark blue cap) */}
      <path
        d="M 110 60 A 40 40 0 0 1 138 75 L 122 92 A 20 20 0 0 0 110 85 Z"
        fill="#C4C820"
      />

      {/* Dark green segment where the magenta-orange meets center */}
      <path
        d="M 90 98 A 28 28 0 0 1 118 126 L 90 152 Z"
        fill="#006B54"
      />
    </svg>
  )
}
