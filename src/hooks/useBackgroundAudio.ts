import { useCallback, useEffect, useRef, useState } from 'react'
import { SoftPianoSynth } from '../audio/softPianoSynth'
import { birthdayConfig } from '../config/birthday'

export type AudioStatus = 'idle' | 'playing' | 'paused' | 'blocked'

export function useBackgroundAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const synthRef = useRef<SoftPianoSynth | null>(null)
  const fadeTimerRef = useRef<number | null>(null)
  const mp3AvailableRef = useRef<boolean | null>(null)
  const userPausedRef = useRef(false)
  const [status, setStatus] = useState<AudioStatus>('idle')

  const clearFade = useCallback(() => {
    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current)
      fadeTimerRef.current = null
    }
  }, [])

  const checkMp3Available = useCallback(async (): Promise<boolean> => {
    if (mp3AvailableRef.current !== null) return mp3AvailableRef.current
    try {
      const response = await fetch(birthdayConfig.assets.musicPath, { method: 'HEAD' })
      const contentType = response.headers.get('content-type') || ''
      const isAudio = response.ok && (contentType.includes('audio') || contentType.includes('octet-stream'))
      mp3AvailableRef.current = isAudio
      return isAudio
    } catch {
      mp3AvailableRef.current = false
      return false
    }
  }, [])

  const fadeInMp3 = useCallback(
    (audio: HTMLAudioElement) => {
      clearFade()
      const target = birthdayConfig.audio.targetVolume
      const duration = birthdayConfig.audio.fadeInDurationMs
      const stepMs = 80
      const steps = Math.max(1, Math.floor(duration / stepMs))
      let currentStep = 0

      try {
        audio.volume = 0.02
      } catch {
        return
      }

      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1
        const nextVol = Math.min(target, (target * currentStep) / steps)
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

  const startSynth = useCallback(async () => {
    if (!synthRef.current) {
      synthRef.current = new SoftPianoSynth()
    }
    const ok = await synthRef.current.start(birthdayConfig.audio.targetVolume)
    if (ok) {
      setStatus('playing')
      return true
    }
    setStatus('blocked')
    return false
  }, [])

  const startPlaybackSync = useCallback(() => {
    if (userPausedRef.current) return

    if (mp3AvailableRef.current === true) {
      if (!audioRef.current) {
        const audio = new Audio(birthdayConfig.assets.musicPath)
        audio.loop = birthdayConfig.audio.loop
        audio.preload = 'auto'
        audioRef.current = audio
      }

      const audio = audioRef.current
      if (!audio.paused) {
        setStatus('playing')
        return
      }

      try {
        audio.volume = 0.02
      } catch {
        // iOS Safari treats volume as read-only
      }

      const playPromise = audio.play()
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            setStatus('playing')
            fadeInMp3(audio)
          })
          .catch(() => {
            void startSynth()
          })
      } else {
        setStatus('playing')
        fadeInMp3(audio)
      }
      return
    }

    void startSynth()
  }, [fadeInMp3, startSynth])

  // Direct gesture entry point (synchronous call chain for iOS/Android)
  const startFromGesture = useCallback(() => {
    userPausedRef.current = false
    startPlaybackSync()
  }, [startPlaybackSync])

  const toggle = useCallback(() => {
    if (status === 'playing') {
      userPausedRef.current = true
      clearFade()
      if (audioRef.current && !audioRef.current.paused) {
        audioRef.current.pause()
      }
      synthRef.current?.pause()
      setStatus('paused')
      return
    }

    userPausedRef.current = false
    startPlaybackSync()
  }, [clearFade, startPlaybackSync, status])

  // Check MP3 availability, attempt automatic playback on load, and unlock on first tap/click/key
  useEffect(() => {
    let active = true

    const attemptAuto = async () => {
      await checkMp3Available()
      if (!active || userPausedRef.current) return
      startPlaybackSync()
    }

    void attemptAuto()

    const handleFirstInteraction = () => {
      if (userPausedRef.current) return
      startPlaybackSync()
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
    }

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true })
    window.addEventListener('keydown', handleFirstInteraction)

    return () => {
      active = false
      window.removeEventListener('pointerdown', handleFirstInteraction)
      window.removeEventListener('keydown', handleFirstInteraction)
      clearFade()
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
      synthRef.current?.dispose()
    }
  }, [checkMp3Available, clearFade, startPlaybackSync])

  return {
    status,
    startFromGesture,
    toggle,
  }
}
