import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import confetti from 'canvas-confetti'
import { motion } from 'framer-motion'
import { birthdayConfig } from '../config/birthday'
import { FloralDivider } from './FloralOrnament'

interface Scene04MakeAWishProps {
  onNext: () => void
  reducedMotion: boolean
}

const CANDLES = [
  { id: 'left', leftPct: 33, delay: '0s', smokeX: '-12px' },
  { id: 'center', leftPct: 50, delay: '0.16s', smokeX: '6px' },
  { id: 'right', leftPct: 67, delay: '0.08s', smokeX: '14px' },
]

export function Scene04MakeAWish({ onNext, reducedMotion }: Scene04MakeAWishProps) {
  const [isBlown, setIsBlown] = useState(false)
  const [showWarmGlow, setShowWarmGlow] = useState(false)
  const glowTimerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (glowTimerRef.current !== null) {
        window.clearTimeout(glowTimerRef.current)
      }
    }
  }, [])

  const fireCelebrationConfetti = () => {
    if (reducedMotion) return
    const colors = ['#F5DCE0', '#D9A6AD', '#C6AA83', '#FFF9F0', '#8E5A63']

    confetti({
      particleCount: 42,
      angle: 62,
      spread: 56,
      origin: { x: 0.04, y: 0.68 },
      colors,
      ticks: 180,
      scalar: 0.9,
      disableForReducedMotion: true,
    })

    confetti({
      particleCount: 42,
      angle: 118,
      spread: 56,
      origin: { x: 0.96, y: 0.68 },
      colors,
      ticks: 180,
      scalar: 0.9,
      disableForReducedMotion: true,
    })

    window.setTimeout(() => {
      confetti({
        particleCount: 26,
        angle: 90,
        spread: 70,
        origin: { x: 0.5, y: 0.55 },
        colors,
        ticks: 160,
        scalar: 0.85,
        disableForReducedMotion: true,
      })
    }, 320)
  }

  const handleBlowCandles = () => {
    if (isBlown) return
    setIsBlown(true)
    setShowWarmGlow(true)
    fireCelebrationConfetti()

    glowTimerRef.current = window.setTimeout(() => {
      setShowWarmGlow(false)
    }, 2800)
  }

  return (
    <section
      aria-label="Make a Wish dengan Kue Ulang Tahun"
      className="min-h-screen-dvh safe-bottom-pad relative z-10 flex w-full flex-col items-center justify-center px-5 pt-20 text-center sm:px-8"
    >
      {/* Temporary warm celebration background glow right after blowing candles */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showWarmGlow ? 0.85 : 0 }}
        transition={{ duration: 0.9 }}
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(198, 170, 131, 0.36) 0%, rgba(245, 220, 224, 0.24) 44%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center">
        <p className="text-xs font-medium tracking-[0.2em] text-[#856540] uppercase">
          Make a Birthday Wish
        </p>

        <h1 className="mt-2.5 font-serif text-[clamp(1.85rem,6.8vw,2.7rem)] leading-[1.18] font-semibold text-[#59464A]">
          {isBlown ? birthdayConfig.scene04.afterHeading : birthdayConfig.scene04.heading}
        </h1>

        {!isBlown && (
          <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-[#73555A] sm:text-base">
            {birthdayConfig.scene04.subtitle}
          </p>
        )}

        {/* Interactive Layered Birthday Cake */}
        <div
          className="relative mt-8 mb-7 w-full max-w-[268px] sm:max-w-[296px]"
          role="img"
          aria-label={
            isBlown
              ? 'Ilustrasi kue ulang tahun dengan lilin yang sudah ditiup dan kepulan asap lembut'
              : 'Ilustrasi kue ulang tahun berwarna cream, blush pink, dan soft gold dengan tiga lilin menyala'
          }
        >
          {/* Candles positioned cleanly above top tier */}
          <div className="relative mx-auto h-20 w-[72%]">
            {CANDLES.map((candle) => (
              <div
                key={candle.id}
                className="absolute bottom-0 -translate-x-1/2"
                style={{ left: `${candle.leftPct}%` }}
              >
                {/* Flame */}
                {!isBlown && (
                  <span
                    aria-hidden="true"
                    className="candle-flame absolute -top-7 left-1/2 block h-7 w-4"
                  >
                    <svg viewBox="0 0 18 28" fill="none" className="h-full w-full">
                      <path
                        d="M9 1C9 1 16 10.5 16 17.5C16 22.4 12.9 26 9 26C5.1 26 2 22.4 2 17.5C2 10.5 9 1 9 1Z"
                        fill="#E5B971"
                      />
                      <path
                        d="M9 8.5C9 8.5 13 14.2 13 18.5C13 21.3 11.2 23.2 9 23.2C6.8 23.2 5 21.3 5 18.5C5 14.2 9 8.5 9 8.5Z"
                        fill="#FFF6DE"
                      />
                    </svg>
                  </span>
                )}

                {/* Gentle rising smoke wisps after blowing */}
                {isBlown && !reducedMotion && (
                  <>
                    <span
                      aria-hidden="true"
                      className="candle-smoke absolute -top-3 left-1/2 block h-3 w-3 rounded-full bg-[#B9A4A8]/65 blur-[2px]"
                      style={
                        {
                          '--smoke-delay': candle.delay,
                          '--smoke-x': candle.smokeX,
                        } as CSSProperties
                      }
                    />
                    <span
                      aria-hidden="true"
                      className="candle-smoke absolute -top-2 left-1/2 block h-2.5 w-2.5 rounded-full bg-[#C6AA83]/45 blur-[2px]"
                      style={
                        {
                          '--smoke-delay': '0.32s',
                          '--smoke-x': '0px',
                        } as CSSProperties
                      }
                    />
                  </>
                )}

                {/* Wick */}
                <span className="mx-auto block h-2 w-0.5 rounded-full bg-[#59464A]" />

                {/* Candle stick */}
                <div className="h-11 w-3.5 rounded-t-sm border border-[#59464A]/35 bg-[#FFFDF9] shadow-xs">
                  <div className="mt-2 h-1.5 w-full bg-[#D9A6AD]/75" />
                  <div className="mt-2 h-1.5 w-full bg-[#C6AA83]/75" />
                </div>
              </div>
            ))}
          </div>

          {/* Two-tier Cake SVG */}
          <svg viewBox="0 0 280 166" fill="none" className="-mt-1 h-auto w-full">
            {/* Cake stand plate */}
            <ellipse cx="140" cy="146" rx="116" ry="12" fill="#F2E6D8" stroke="#C6AA83" strokeWidth="1.5" />
            <ellipse cx="140" cy="142" rx="104" ry="8" fill="#FFFDF9" />

            {/* Bottom tier */}
            <rect
              x="44"
              y="78"
              width="192"
              height="62"
              rx="10"
              fill="#F5DCE0"
              stroke="#59464A"
              strokeWidth="1.6"
            />
            {/* Bottom frosting scallop */}
            <path
              d="M44 92C54 92 54 103 64 103C74 103 74 92 84 92C94 92 94 103 104 103C114 103 114 92 124 92C134 92 134 103 144 103C154 103 154 92 164 92C174 92 174 103 184 103C194 103 194 92 204 92C214 92 214 103 224 103C230 103 233 98 236 94V86C236 81.6 232.4 78 228 78H52C47.6 78 44 81.6 44 86V92Z"
              fill="#FFF9F0"
            />
            {/* Soft gold ribbon band on bottom tier */}
            <rect x="45" y="124" width="190" height="7" fill="#C6AA83" opacity="0.72" />

            {/* Top tier */}
            <rect
              x="76"
              y="22"
              width="128"
              height="56"
              rx="9"
              fill="#FFF9F0"
              stroke="#59464A"
              strokeWidth="1.6"
            />
            {/* Top tier dusty rose icing drips */}
            <path
              d="M76 34C85 34 85 45 94 45C103 45 103 34 112 34C121 34 121 45 130 45C139 45 139 34 148 34C157 34 157 45 166 45C175 45 175 34 184 34C193 34 193 43 204 41V30C204 25.6 200.4 22 196 22H84C79.6 22 76 25.6 76 30V34Z"
              fill="#D9A6AD"
            />
            {/* Gold pearls */}
            <circle cx="96" cy="60" r="2.6" fill="#C6AA83" />
            <circle cx="118" cy="60" r="2.6" fill="#C6AA83" />
            <circle cx="140" cy="60" r="2.6" fill="#C6AA83" />
            <circle cx="162" cy="60" r="2.6" fill="#C6AA83" />
            <circle cx="184" cy="60" r="2.6" fill="#C6AA83" />

            {/* Small floral dots on bottom tier */}
            <circle cx="80" cy="113" r="3" fill="#D9A6AD" />
            <circle cx="110" cy="113" r="3" fill="#C6AA83" />
            <circle cx="140" cy="113" r="3" fill="#D9A6AD" />
            <circle cx="170" cy="113" r="3" fill="#C6AA83" />
            <circle cx="200" cy="113" r="3" fill="#D9A6AD" />
          </svg>
        </div>

        {/* Action OR Post-Wish Message */}
        {!isBlown ? (
          <button
            type="button"
            onClick={handleBlowCandles}
            className="inline-flex min-h-12 min-w-[196px] items-center justify-center rounded-lg bg-[#59464A] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F0] transition-all hover:bg-[#46363A] active:scale-[0.98]"
          >
            {birthdayConfig.scene04.blowButtonLabel}
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            aria-live="polite"
            className="flex flex-col items-center"
          >
            <FloralDivider className="mb-4" />
            <p className="max-w-sm text-[0.95rem] leading-[1.8] text-[#59464A] sm:text-base">
              {birthdayConfig.scene04.afterMessage}
            </p>
            <p className="mt-2 font-serif text-lg font-semibold text-[#8E5A63]">
              {birthdayConfig.scene04.afterPrayer}
            </p>

            <button
              type="button"
              onClick={onNext}
              className="mt-7 inline-flex min-h-12 min-w-[190px] items-center justify-center rounded-lg bg-[#59464A] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F0] transition-all hover:bg-[#46363A] active:scale-[0.98]"
            >
              {birthdayConfig.scene04.nextButtonLabel}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
