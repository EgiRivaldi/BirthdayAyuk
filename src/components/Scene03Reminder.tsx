import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { birthdayConfig } from '../config/birthday'
import { useTypewriter } from '../hooks/useTypewriter'
import { FloralCorner, FloralDivider } from './FloralOrnament'

interface Scene03ReminderProps {
  onNext: () => void
  reducedMotion: boolean
}

export function Scene03Reminder({ onNext, reducedMotion }: Scene03ReminderProps) {
  const quoteRef = useRef<HTMLDivElement | null>(null)
  const quoteInView = useInView(quoteRef, { once: true, amount: 0.35 })

  const quote = useTypewriter({
    text: birthdayConfig.scene03.motivationalQuote,
    speedMs: birthdayConfig.animation.typewriterQuoteSpeedMs,
    startDelayMs: 180,
    enabled: quoteInView,
    instant: reducedMotion,
  })

  return (
    <section
      aria-label="Surat Pengingat untuk Ayuk"
      className="min-h-screen-dvh safe-bottom-pad relative z-10 flex w-full flex-col items-center px-4 pt-20 sm:px-8"
    >
      <div className="mx-auto w-full max-w-xl">
        <article className="letter-paper relative overflow-hidden rounded-xl border border-[#C6AA83]/45 px-5 py-9 shadow-[0_14px_34px_-18px_rgba(89,70,74,0.22)] sm:px-10 sm:py-12">
          <FloralCorner className="pointer-events-none absolute top-1 left-1 h-14 w-14 opacity-70 sm:h-16 sm:w-16" />
          <FloralCorner className="pointer-events-none absolute right-1 bottom-1 h-14 w-14 rotate-180 opacity-70 sm:h-16 sm:w-16" />

          <header className="relative z-10 text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-[#856540] uppercase">
              {birthdayConfig.scene03.eyebrow}
            </p>
            <h1 className="mt-2.5 font-serif text-[clamp(1.65rem,6vw,2.35rem)] leading-[1.22] font-semibold text-[#59464A]">
              {birthdayConfig.scene03.heading}
            </h1>
            <div className="mt-4 flex justify-center">
              <FloralDivider />
            </div>
          </header>

          {/* Progressive scroll-revealed paragraphs */}
          <div className="relative z-10 mt-7 space-y-5 text-[0.95rem] leading-[1.85] text-[#59464A] sm:text-[1.02rem]">
            {birthdayConfig.scene03.paragraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="pt-1 font-medium text-[#59464A]"
            >
              {birthdayConfig.scene03.closingPrayer}
            </motion.p>

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="font-serif text-lg font-medium text-[#8E5A63]"
            >
              {birthdayConfig.scene03.closingNote}
            </motion.p>
          </div>

          {/* Highlighted motivational quote with typewriter + single focal soft-gold glow */}
          <div
            ref={quoteRef}
            className="relative z-10 mt-7 border-y border-[#C6AA83]/35 py-5 text-center"
          >
            <p className="quote-glow min-h-[3.2rem] font-serif text-base leading-relaxed text-[#59464A] italic sm:text-lg">
              {quote.displayedText}
              {quoteInView && !quote.isDone && (
                <span className="typewriter-cursor" aria-hidden="true" />
              )}
            </p>
          </div>

          {/* Handwritten signature & date */}
          <motion.footer
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative z-10 mt-7 flex flex-col items-end text-right"
          >
            <span className="font-script text-3xl leading-none text-[#59464A] sm:text-4xl">
              {birthdayConfig.signature}
            </span>
            <span className="mt-2 text-xs tracking-wider text-[#856540]">
              {birthdayConfig.dateId}
            </span>
          </motion.footer>
        </article>

        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onNext}
            className="inline-flex min-h-12 min-w-[205px] items-center justify-center rounded-lg bg-[#59464A] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F0] transition-all hover:bg-[#46363A] active:scale-[0.98]"
          >
            {birthdayConfig.scene03.nextButtonLabel}
          </button>
        </div>
      </div>
    </section>
  )
}
