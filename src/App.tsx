import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { AmbientLayer } from './components/AmbientLayer'
import { Scene01Envelope } from './components/Scene01Envelope'
import { Scene02HappyBirthday } from './components/Scene02HappyBirthday'
import { Scene03Reminder } from './components/Scene03Reminder'
import { Scene04MakeAWish } from './components/Scene04MakeAWish'
import { Scene05FinalMessage } from './components/Scene05FinalMessage'
import { birthdayConfig, type SceneId } from './config/birthday'
import { useBackgroundAudio } from './hooks/useBackgroundAudio'

const TOTAL_SCENES = 5

export function App() {
  const [scene, setScene] = useState<SceneId>(1)
  const [replayKey, setReplayKey] = useState(0)
  const systemReducedMotion = useReducedMotion()
  const reducedMotion = Boolean(systemReducedMotion)

  const audio = useBackgroundAudio()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }, [scene, replayKey, reducedMotion])

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1)
    setScene(1)
  }

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div
        data-motion={reducedMotion ? 'paused' : 'running'}
        className="paper-surface min-h-screen-dvh relative w-full overflow-x-clip text-[#59464A]"
      >
        <AmbientLayer intensity={scene === 4 || scene === 5 ? 'celebration' : 'calm'} />

        <header>
          {scene > 1 && (
            <div
              role="status"
              aria-live="polite"
              aria-label={`Halaman ${scene} dari ${TOTAL_SCENES}`}
              className="safe-top-left fixed z-40 flex h-11 items-center rounded-full border border-[#C6AA83]/45 bg-[#FFF9F0]/90 px-3.5 text-xs font-medium tracking-wider text-[#856540] backdrop-blur-sm"
            >
              <span>
                {scene} / {TOTAL_SCENES}
              </span>
            </div>
          )}
        </header>

        <main className="relative z-10 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${replayKey}-${scene}`}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: reducedMotion ? 0.15 : 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {scene === 1 && (
                <Scene01Envelope
                  onStartMusic={audio.startFromGesture}
                  onOpenComplete={() => setScene(2)}
                  reducedMotion={reducedMotion}
                />
              )}

              {scene === 2 && (
                <Scene02HappyBirthday
                  onNext={() => setScene(3)}
                  reducedMotion={reducedMotion}
                />
              )}

              {scene === 3 && (
                <Scene03Reminder
                  onNext={() => setScene(4)}
                  reducedMotion={reducedMotion}
                />
              )}

              {scene === 4 && (
                <Scene04MakeAWish
                  onNext={() => setScene(5)}
                  reducedMotion={reducedMotion}
                />
              )}

              {scene === 5 && (
                <Scene05FinalMessage
                  onReplay={handleReplay}
                  reducedMotion={reducedMotion}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="sr-only">
          Ucapan ulang tahun untuk {birthdayConfig.recipientName} dari {birthdayConfig.senderName},{' '}
          {birthdayConfig.dateEn}.
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
