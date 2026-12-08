import { RotateCcw } from 'lucide-react'
import { motion } from 'framer-motion'
import { birthdayConfig } from '../config/birthday'
import { FloralCorner, FloralDivider } from './FloralOrnament'

interface Scene05FinalMessageProps {
  onReplay: () => void
  reducedMotion: boolean
}

export function Scene05FinalMessage({ onReplay, reducedMotion }: Scene05FinalMessageProps) {
  return (
    <section
      aria-label="Pesan Penutup Ulang Tahun"
      className="min-h-screen-dvh safe-bottom-pad relative z-10 flex w-full flex-col items-center justify-center px-5 pt-20 text-center sm:px-8"
    >
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-md overflow-hidden rounded-xl border border-[#C6AA83]/45 bg-[#FFFDF9]/95 px-6 py-10 shadow-[0_14px_34px_-18px_rgba(89,70,74,0.2)] sm:px-10 sm:py-12"
      >
        <FloralCorner className="pointer-events-none absolute top-1 left-1 h-12 w-12 opacity-65" />
        <FloralCorner className="pointer-events-none absolute right-1 bottom-1 h-12 w-12 rotate-180 opacity-65" />

        <div className="relative z-10 flex flex-col items-center">
          <FloralDivider />

          <h1 className="mt-5 font-serif text-[clamp(1.75rem,6.5vw,2.45rem)] leading-[1.2] font-semibold text-[#59464A]">
            {birthdayConfig.scene05.heading}
          </h1>

          <div className="mt-6 space-y-4 text-[0.95rem] leading-[1.82] text-[#59464A] sm:text-base">
            {birthdayConfig.scene05.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <p className="mt-6 font-serif text-xl font-semibold text-[#8E5A63] sm:text-2xl">
            {birthdayConfig.scene05.closingGreeting}
          </p>

          <div className="mt-5 flex flex-col items-center">
            <span className="font-script text-4xl leading-none text-[#59464A]">
              {birthdayConfig.signature}
            </span>
            <span className="mt-2 text-xs font-medium tracking-[0.18em] text-[#856540] uppercase">
              {birthdayConfig.dateEn}
            </span>
          </div>

          <p className="mt-6 border-t border-[#C6AA83]/35 pt-5 text-xs leading-relaxed tracking-wide text-[#73555A] italic sm:text-sm">
            {birthdayConfig.scene05.smallQuote}
          </p>

          <button
            type="button"
            onClick={onReplay}
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#59464A] bg-transparent px-6 py-3 text-sm font-medium text-[#59464A] transition-colors hover:bg-[#59464A] hover:text-[#FFF9F0] active:scale-[0.98]"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{birthdayConfig.scene05.replayButtonLabel}</span>
          </button>
        </div>
      </motion.div>
    </section>
  )
}
