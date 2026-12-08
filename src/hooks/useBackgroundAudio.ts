import { useCallback, useEffect, useRef, useState } from 'react'
import { getSoftPianoWavUrl } from '../audio/softPianoSynth'
import { birthdayConfig } from '../config/birthday'

export type AudioStatus = 'idle' | 'playing' | 'paused' | 'blocked'

export function useBackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeTimerRef = useRef<number | null>(null)
  const isPlayingRef = useRef(false)
  const [status, setStatus] = useState<AudioStatus>('idle')

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }, [])

  const fadeInAudio = useCallback(
    (audio: HTMLAudioElement) => {
      clearFade()
      // Clearly audible warm volume (0.55 for generated piano, or config volume)
      const target = Math.max(0.55, birthdayConfig.audio.targetVolume)
      const duration = 1400
      const stepMs = 70
      const steps = Math.max(1, Math.floor(duration / stepMs))
      let currentStep = 0

      try {
        audio.volume = 0.08
      } catch {
        // Mobile Safari ignores volume assignment; plays at system volume
        return
      }

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1
        const nextVol = Math.min(target, 0.08 + ((target - 0.08) * currentStep) / steps)
        try {
          audio.volume = nextVol
        } catch {
          clearFade()
          return
        }
        if (currentStep >= steps) {
          clearFade()
        }
      }, stepMs)
    },
    [clearFade],
  )

  const ensureAudioElement = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(getSoftPianoWavUrl())
      audio.loop = birthdayConfig.audio.loop
      audio.preload = 'auto'
      audio.setAttribute('playsinline', 'true')
      audioRef.current = audio
    }
    return audioRef.current
  }, [])

  const tryPlaySync = useCallback(() => {
    const audio = ensureAudioElement()
    if (!audio.paused && isPlayingRef.current) return

    const playPromise = audio.play()
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          isPlayingRef.current = true
          setStatus('playing')
          fadeInAudio(audio)
        })
        .catch(() => {
          isPlayingRef.current = false
          setStatus('blocked')
        })
    } else {
      isPlayingRef.current = true
      setStatus('playing')
      fadeInAudio(audio)
    }
  }, [ensureAudioElement, fadeInAudio])

  const startFromGesture = useCallback(() => {
    tryPlaySync()
  }, [tryPlaySync])

  useEffect(() => {
    let active = true
    const audio = ensureAudioElement()

    // Check if user placed a custom public/music/birthday.mp3; if so, swap source cleanly
    fetch(birthdayConfig.assets.musicPath, { method: 'HEAD' })
      .then((res) => {
        if (!active) return
        const ct = res.headers.get('content-type') || ''
        if (res.ok && (ct.includes('audio') || ct.includes('octet-stream'))) {
          const wasPlaying = !audio.paused
          audio.src = birthdayConfig.assets.musicPath
          audio.load()
          if (wasPlaying) {
            void audio.play().catch(() => {})
          }
        }
      })
      .catch(() => {
        // Keep built-in soft piano WAV
      })

    // 1. Try immediate autoplay on load
    tryPlaySync()

    // 2. Keep gesture listeners active across click, touchend, pointerdown, keydown
    //    until playback ACTUALLY starts (crucial for iOS Safari & mobile WhatsApp WebView)
    const unlock = () => {
      if (isPlayingRef.current) {
        cleanupListeners()
        return
      }
      tryPlaySync()
    }

    const cleanupListeners = () => {
      window.removeEventListener('click', unlock, true)
      window.removeEventListener('touchend', unlock, true)
      window.removeEventListener('pointerdown', unlock, true)
      window.removeEventListener('keydown', unlock, true)
    }

    window.addEventListener('click', unlock, true)
    window.addEventListener('touchend', unlock, true)
    window.addEventListener('pointerdown', unlock, true)
    window.addEventListener('keydown', unlock, true)

    return () => {
      active = false
      cleanupListeners()
      clearFade()
      audio.pause()
    }
  }, [clearFade, ensureAudioElement, tryPlaySync])

  return {
    status,
    startFromGesture,
  }
}
