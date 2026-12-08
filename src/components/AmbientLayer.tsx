import type { CSSProperties } from 'react'
import { ButterflyMark } from './FloralOrnament'

interface AmbientLayerProps {
  intensity?: 'calm' | 'celebration'
}

const PETALS = [
  { id: 'p1', left: '8%', size: 12, duration: '16s', delay: '-2s', driftX: '24px', spin: '175deg' },
  { id: 'p2', left: '24%', size: 10, duration: '19s', delay: '-9s', driftX: '-18px', spin: '-150deg' },
  { id: 'p3', left: '46%', size: 13, duration: '17s', delay: '-5s', driftX: '26px', spin: '210deg' },
  { id: 'p4', left: '72%', size: 11, duration: '20s', delay: '-12s', driftX: '-22px', spin: '-190deg' },
  { id: 'p5', left: '89%', size: 12, duration: '15s', delay: '-7s', driftX: '-16px', spin: '160deg' },
]

const TWINKLES = [
  { id: 't1', top: '14%', left: '16%', duration: '4.5s', delay: '0s' },
  { id: 't2', top: '26%', left: '84%', duration: '5.2s', delay: '-1.8s' },
  { id: 't3', top: '68%', left: '12%', duration: '4.8s', delay: '-2.6s' },
  { id: 't4', top: '76%', left: '86%', duration: '5.5s', delay: '-0.9s' },
]

export function AmbientLayer({ intensity = 'calm' }: AmbientLayerProps) {
  const visiblePetals = intensity === 'celebration' ? PETALS : PETALS.slice(0, 4)

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Floating flower petals */}
      {visiblePetals.map((petal) => (
        <span
          key={petal.id}
          className="ambient-petal absolute -top-6 block"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${petal.size * 1.35}px`,
              '--duration': petal.duration,
              '--delay': petal.delay,
              '--drift-x': petal.driftX,
              '--spin': petal.spin,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 14 20" fill="none" className="h-full w-full">
            <path
              d="M7 1C11 4.5 13 10.5 10.5 16C9 18.8 5 18.8 3.5 16C1 10.5 3 4.5 7 1Z"
              fill="#E7BCC2"
              opacity="0.72"
            />
          </svg>
        </span>
      ))}

      {/* Two gentle butterflies */}
      <div
        className="ambient-butterfly absolute top-[18%] left-[7%] w-7 opacity-65 sm:left-[12%] sm:w-8"
        style={{ '--duration': '12s', '--delay': '-2s' } as CSSProperties}
      >
        <ButterflyMark className="h-auto w-full" />
      </div>
      <div
        className="ambient-butterfly absolute right-[9%] bottom-[22%] w-6 opacity-60 sm:right-[14%] sm:w-7"
        style={{ '--duration': '14s', '--delay': '-6s' } as CSSProperties}
      >
        <ButterflyMark className="h-auto w-full" />
      </div>

      {/* Subtle golden four-point star glints */}
      {TWINKLES.map((star) => (
        <span
          key={star.id}
          className="ambient-twinkle absolute block h-3 w-3 text-[#C6AA83]"
          style={
            {
              top: star.top,
              left: star.left,
              '--duration': star.duration,
              '--delay': star.delay,
            } as CSSProperties
          }
        >
          <svg viewBox="0 0 16 16" fill="currentColor" className="h-full w-full">
            <path d="M8 0L9.4 6.6L16 8L9.4 9.4L8 16L6.6 9.4L0 8L6.6 6.6L8 0Z" />
          </svg>
        </span>
      ))}
    </div>
  )
}
