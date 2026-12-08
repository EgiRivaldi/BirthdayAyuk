import { useState } from 'react'
import { motion } from 'framer-motion'
import { birthdayConfig } from '../config/birthday'
import { useTypewriter } from '../hooks/useTypewriter'
import { FloralCorner, FloralDivider } from './FloralOrnament'

interface Scene02HappyBirthdayProps {
  onNext: () => void
  reducedMotion: boolean
}

export function Scene02HappyBirthday({ onNext, reducedMotion }: Scene02HappyBirthdayProps) {
  const [skipAll, setSkipAll] = useState(false)
  const [photoLoaded, setPhotoLoaded] = useState(false)
  const [photoError, setPhotoError] = useState(false)

  const instant = reducedMotion || skipAll

  const title = useTypewriter({
    text: birthdayConfig.scene02.heading,
    speedMs: birthdayConfig.animation.typewriterTitleSpeedMs,
    startDelayMs: 200,
    instant,
  })

  const fullGreeting = birthdayConfig.scene02.openingParagraphs.join('\n\n')

  const body = useTypewriter({
    text: fullGreeting,
    speedMs: birthdayConfig.animation.typewriterBodySpeedMs,
    startDelayMs: 260,
    enabled: title.isDone,
    instant,
  })

  const visibleParagraphs = body.displayedText.split('\n\n')
  const allDone = title.isDone && body.isDone

  return (
    <section
      aria-label="Ucapan Selamat Ulang Tahun untuk Ayuk"
      className="min-h-screen-dvh safe-bottom-pad relative z-10 flex w-full flex-col items-center justify-center px-5 pt-20 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-lg flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-medium tracking-[0.2em] text-[#856540] uppercase sm:text-sm"
        >
          {birthdayConfig.scene02.eyebrow}
        </motion.p>

        <h1 className="mt-2.5 min-h-[2.6rem] font-serif text-[clamp(1.85rem,6.8vw,2.85rem)] leading-[1.18] font-semibold text-[#59464A]">
          {title.displayedText}
          {!title.isDone && <span className="typewriter-cursor" aria-hidden="true" />}
        </h1>

        {/* Single Aesthetic Polaroid Frame */}
        <motion.figure
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 w-full max-w-[276px] sm:max-w-[308px]"
        >
          <FloralCorner className="pointer-events-none absolute -top-5 -left-5 z-20 h-14 w-14 opacity-90" />
          <FloralCorner className="pointer-events-none absolute -right-5 -bottom-4 z-20 h-14 w-14 rotate-180 opacity-85" />

          <div className="relative rounded-md border border-[#C6AA83]/35 bg-[#FFFDF9] p-3 pb-5 shadow-[0_18px_36px_-16px_rgba(89,70,74,0.28)]">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#F5DCE0]/55">
              {!photoError ? (
                <>
                  {!photoLoaded && (
                    <div
                      aria-live="polite"
                      className="absolute inset-0 flex items-center justify-center bg-[#FAF2E8] text-xs text-[#73555A]"
                    >
                      Memuat foto...
                    </div>
                  )}
                  <img
                    src={birthdayConfig.assets.photoPath}
                    alt={birthdayConfig.assets.photoAlt}
                    width={600}
                    height={750}
                    fetchPriority="high"
                    decoding="async"
                    onLoad={() => setPhotoLoaded(true)}
                    onError={() => setPhotoError(true)}
                    className={`h-full w-full object-cover object-[50%_18%] transition-opacity duration-500 ${
                      photoLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center px-6 text-center">
                  <FloralDivider className="mb-3 w-28" />
                  <p className="font-serif text-lg font-medium text-[#59464A]">
                    {birthdayConfig.recipientName}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#73555A]">
                    Tambahkan foto di public/images/ayuk.jpg untuk menampilkannya di sini.
                  </p>
                </div>
              )}
            </div>

            <figcaption className="mt-3.5 flex items-center justify-between px-1">
              <span className="font-script text-xl text-[#59464A]">
                {birthdayConfig.recipientName}
              </span>
              <span className="text-xs tracking-wider text-[#856540]">
                {birthdayConfig.dateEn}
              </span>
            </figcaption>
          </div>
        </motion.figure>

        {/* Opening Typewriter Greeting */}
        <div
          aria-live="polite"
          className="mt-7 w-full max-w-md space-y-3.5 text-left text-[0.95rem] leading-[1.78] text-[#59464A] sm:text-center sm:text-base"
        >
          {visibleParagraphs.map((paragraph, index) => {
            const isLastVisible = index === visibleParagraphs.length - 1
            return (
              <p key={index} className={index === 0 ? 'font-medium text-[#59464A]' : ''}>
                {paragraph}
                {isLastVisible && title.isDone && !body.isDone && (
                  <span className="typewriter-cursor" aria-hidden="true" />
                )}
              </p>
            )
          })}
        </div>

        {/* Controls: Skip typewriter OR Next */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {!allDone ? (
            <button
              type="button"
              onClick={() => setSkipAll(true)}
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#8E5A63]/55 bg-[#FFF9F0] px-5 py-2.5 text-sm font-medium text-[#59464A] transition-colors hover:border-[#59464A] hover:bg-[#F5DCE0]/55 active:scale-[0.98]"
            >
              {birthdayConfig.scene02.skipTypewriterLabel}
            </button>
          ) : (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              onClick={onNext}
              className="inline-flex min-h-12 min-w-[176px] items-center justify-center rounded-lg bg-[#59464A] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F0] transition-all hover:bg-[#46363A] active:scale-[0.98]"
            >
              {birthdayConfig.scene02.nextButtonLabel}
            </motion.button>
          )}
        </div>
      </div>
    </section>
  )
}
