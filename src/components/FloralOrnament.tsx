interface OrnamentProps {
  className?: string
}

export function FloralDivider({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 180 24"
      fill="none"
      aria-hidden="true"
      className={`h-5 w-36 text-[#C6AA83] ${className}`}
    >
      <path d="M8 12H68" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
      <path d="M112 12H172" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
      {/* Center 5-petal blossom */}
      <circle cx="90" cy="12" r="2.2" fill="#8E5A63" />
      <ellipse cx="90" cy="7.2" rx="2.1" ry="3.4" fill="#D9A6AD" opacity="0.9" />
      <ellipse cx="90" cy="16.8" rx="2.1" ry="3.4" fill="#D9A6AD" opacity="0.9" />
      <ellipse cx="85.2" cy="12" rx="3.4" ry="2.1" fill="#D9A6AD" opacity="0.9" />
      <ellipse cx="94.8" cy="12" rx="3.4" ry="2.1" fill="#D9A6AD" opacity="0.9" />
      {/* Side leaves */}
      <path d="M75 12C77 9 80 8.5 82 11.5C79.5 13 77 13.5 75 12Z" fill="#C6AA83" opacity="0.8" />
      <path d="M105 12C103 9 100 8.5 98 11.5C100.5 13 103 13.5 105 12Z" fill="#C6AA83" opacity="0.8" />
    </svg>
  )
}

export function FloralCorner({ className = '' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 68 68" fill="none" aria-hidden="true" className={className}>
      <path
        d="M8 58C10 38 22 20 56 10"
        stroke="#C6AA83"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M17 42C11 38 10 32 15 28C20 31 21 37 17 42Z"
        fill="#F5DCE0"
        stroke="#C6AA83"
        strokeWidth="0.9"
      />
      <path
        d="M32 25C29 19 32 13 38 12C40 17 37 22 32 25Z"
        fill="#F5DCE0"
        stroke="#C6AA83"
        strokeWidth="0.9"
      />
      <circle cx="24" cy="28" r="2.2" fill="#8E5A63" />
      <circle cx="24" cy="23.5" r="2.5" fill="#D9A6AD" opacity="0.88" />
      <circle cx="28.3" cy="27.2" r="2.5" fill="#D9A6AD" opacity="0.88" />
      <circle cx="26.5" cy="32" r="2.5" fill="#D9A6AD" opacity="0.88" />
      <circle cx="21.2" cy="31.8" r="2.5" fill="#D9A6AD" opacity="0.88" />
      <circle cx="19.8" cy="26.8" r="2.5" fill="#D9A6AD" opacity="0.88" />
      <circle cx="24" cy="28" r="1.5" fill="#FFF9F0" />
    </svg>
  )
}

export function WaxSealFloral({ className = '' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 44 44" fill="none" aria-hidden="true" className={className}>
      <circle cx="22" cy="22" r="20" fill="#C6AA83" />
      <circle cx="22" cy="22" r="16.5" stroke="#FFF9F0" strokeWidth="1" strokeDasharray="2 2" opacity="0.75" />
      <g fill="#FFF9F0" opacity="0.92">
        <ellipse cx="22" cy="14.5" rx="2.6" ry="4.4" />
        <ellipse cx="22" cy="29.5" rx="2.6" ry="4.4" />
        <ellipse cx="14.5" cy="22" rx="4.4" ry="2.6" />
        <ellipse cx="29.5" cy="22" rx="4.4" ry="2.6" />
        <ellipse cx="16.8" cy="16.8" rx="2.4" ry="3.8" transform="rotate(-45 16.8 16.8)" />
        <ellipse cx="27.2" cy="27.2" rx="2.4" ry="3.8" transform="rotate(-45 27.2 27.2)" />
        <ellipse cx="27.2" cy="16.8" rx="2.4" ry="3.8" transform="rotate(45 27.2 16.8)" />
        <ellipse cx="16.8" cy="27.2" rx="2.4" ry="3.8" transform="rotate(45 16.8 27.2)" />
      </g>
      <circle cx="22" cy="22" r="3.4" fill="#8E5A63" />
    </svg>
  )
}

export function ButterflyMark({ className = '' }: OrnamentProps) {
  return (
    <svg viewBox="0 0 36 30" fill="none" aria-hidden="true" className={className}>
      <g className="butterfly-wings">
        <path
          d="M18 15C13 6 4 4 3 11C2.3 15.8 8.5 18 14.5 16.8C9.8 18.6 6.5 23.2 9.8 26.2C13 29 17.5 23 18 17.5Z"
          fill="#D9A6AD"
          opacity="0.78"
        />
        <path
          d="M18 15C23 6 32 4 33 11C33.7 15.8 27.5 18 21.5 16.8C26.2 18.6 29.5 23.2 26.2 26.2C23 29 18.5 23 18 17.5Z"
          fill="#EBC4C9"
          opacity="0.82"
        />
      </g>
      <path d="M18 10V23" stroke="#856540" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M18 11C16.8 8.5 15.5 7.4 14.3 7" stroke="#856540" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M18 11C19.2 8.5 20.5 7.4 21.7 7" stroke="#856540" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  )
}
