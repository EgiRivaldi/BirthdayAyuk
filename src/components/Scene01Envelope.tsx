import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { birthdayConfig } from '../config/birthday'
import { FloralDivider, WaxSealFloral } from './FloralOrnament'

interface Scene01EnvelopeProps {
  onOpenComplete: () => void
  onStartMusic: () => void
  reducedMotion: boolean
}

const BURST_PETALS = [
  { id: 1, x: -78, y: -64, rotate: -38, color: '#D9A6AD' },
  { id: 2, x: 76, y: -70, rotate: 42, color: '#C6AA83' },
  { id: 3, x: -96, y: -12, rotate: -55, color: '#F5DCE0' },
  { id: 4, x: 96, y: -16, rotate: 52, color: '#D9A6AD' },
  { id: 5, x: -52, y: -96, rotate: -24, color: '#C6AA83' },
  { id: 6, x: 54, y: -94, rotate: 28, color: '#F5DCE0' },
]

export function Scene01Envelope({
  onOpenComplete,
  onStartMusic,
  reducedMotion,
}: Scene01EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    onStartMusic()
    setIsOpening(true)

    const delay = reducedMotion ? 220 : birthdayConfig.animation.envelopeOpenDurationMs
    timerRef.current = window.setTimeout(() => {
      onOpenComplete()
    }, delay)
  }

  return (
    <section
      aria-label="Amplop Kejutan Ulang Tahun"
      className="min-h-screen-dvh safe-bottom-pad relative z-10 flex w-full flex-col items-center justify-center px-5 pt-20 text-center sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-sans text-xs font-medium tracking-[0.2em] text-[#856540] uppercase sm:text-sm"
        >
          {birthdayConfig.scene01.dateLabel}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="mt-3 font-serif text-[clamp(1.9rem,7vw,2.75rem)] leading-[1.18] font-semibold text-[#59464A]"
        >
          {birthdayConfig.scene01.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-[#73555A] sm:text-base"
        >
          {birthdayConfig.scene01.subtitle}
        </motion.p>

        <FloralDivider className="mt-5 opacity-85" />

        {/* Interactive 3D Dusty Rose Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={
            isOpening
              ? { opacity: 1, scale: 1.02, y: 0 }
              : reducedMotion
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 1, scale: 1, y: [0, -7, 0] }
          }
          transition={
            isOpening || reducedMotion
              ? { duration: 0.55, ease: 'easeOut' }
              : {
                  opacity: { duration: 0.7, delay: 0.28 },
                  scale: { duration: 0.7, delay: 0.28 },
                  y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
                }
          }
          className="envelope-scene relative mt-9 mb-8 w-full max-w-[300px] sm:max-w-[330px]"
        >
          {/* Petal & sparkle burst on open */}
          {isOpening && !reducedMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
              {BURST_PETALS.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                  animate={{ opacity: [0, 1, 0], x: p.x, y: p.y, scale: [0.5, 1.1, 0.8], rotate: p.rotate }}
                  transition={{ duration: 1.2, ease: 'easeOut', delay: 0.25 }}
                  className="absolute top-1/2 left-1/2 h-3.5 w-2.5 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label={birthdayConfig.scene01.envelopeAriaLabel}
            className="group relative block aspect-[1.48/1] w-full rounded-xl bg-[#D9A6AD] text-left shadow-[0_18px_38px_-14px_rgba(89,70,74,0.34)] transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
          >
            {/* Subtle paper texture inside envelope */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-xl opacity-30"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,249,240,0.65) 1px, transparent 0)',
                backgroundSize: '14px 14px',
              }}
            />

            {/* Sliding cream letter card inside */}
            <motion.div
              aria-hidden="true"
              initial={{ y: 12, opacity: 0.92 }}
              animate={isOpening ? { y: -88, opacity: 1 } : { y: 12, opacity: 0.92 }}
              transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-lg border border-[#C6AA83]/50 bg-[#FFFDF9] px-4 py-3 text-center shadow-sm"
            >
              <span className="font-script text-xl text-[#8E5A63]">
                {birthdayConfig.scene01.sealNote}
              </span>
              <span className="mt-1.5 h-px w-16 bg-[#C6AA83]/60" />
              <span className="mt-2 h-1.5 w-24 rounded-full bg-[#F5DCE0]" />
              <span className="mt-1.5 h-1.5 w-16 rounded-full bg-[#F5DCE0]/80" />
            </motion.div>

            {/* Decorative vertical & horizontal soft-gold ribbons */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-3 -translate-y-1/2 bg-[#C6AA83]/35"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-3 -translate-x-1/2 bg-[#C6AA83]/35"
            />

            {/* Envelope side & bottom folds (SVG for crisp geometry at every width) */}
            <svg
              viewBox="0 0 320 216"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full rounded-xl"
            >
              <path d="M0 10L160 116L0 216V10Z" fill="#CFA0A7" />
              <path d="M320 10L160 116L320 216V10Z" fill="#C998A0" />
              <path d="M0 216L160 108L320 216H0Z" fill="#DFB0B6" />
              <path
                d="M1 215L160 108L319 215"
                stroke="#FFF9F0"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            </svg>

            {/* 3D Animated Top Flap */}
            <motion.div
              aria-hidden="true"
              initial={{ rotateX: 0 }}
              animate={isOpening ? { rotateX: -172 } : { rotateX: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: [0.4, 0, 0.2, 1] }}
              className="envelope-flap pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%] w-full"
            >
              <svg viewBox="0 0 320 122" fill="none" className="h-full w-full drop-shadow-sm">
                <path
                  d="M0 12C0 5.37 5.37 0 12 0H308C314.63 0 320 5.37 320 12L160 118L0 12Z"
                  fill="#E4BAC0"
                />
                <path
                  d="M2 12L160 116L318 12"
                  stroke="#FFF9F0"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>

            {/* Floral Wax Seal */}
            <motion.span
              aria-hidden="true"
              initial={{ scale: 1, opacity: 1 }}
              animate={isOpening ? { scale: 1.22, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.32 }}
              className="pointer-events-none absolute top-[50%] left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition-transform duration-300 group-hover:scale-105"
            >
              <WaxSealFloral className="h-12 w-12" />
            </motion.span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="flex flex-col items-center gap-2.5"
        >
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="inline-flex min-h-12 min-w-[190px] items-center justify-center rounded-lg bg-[#59464A] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F0] transition-all hover:bg-[#46363A] active:scale-[0.98] disabled:opacity-75"
          >
            {isOpening ? 'Membuka Surat...' : birthdayConfig.scene01.ctaLabel}
          </button>
          <p className="text-xs text-[#73555A]">
            Ketuk amplop atau tombol di atas untuk membuka
          </p>
        </motion.div>
      </div>
    </section>
  )
}
