import { useEffect, useState } from 'react'

interface UseTypewriterOptions {
  text: string
  speedMs: number
  startDelayMs?: number
  enabled?: boolean
  instant?: boolean
}

export function useTypewriter({
  text,
  speedMs,
  startDelayMs = 0,
  enabled = true,
  instant = false,
}: UseTypewriterOptions) {
  const [visibleCount, setVisibleCount] = useState(instant ? text.length : 0)

  useEffect(() => {
    if (!enabled) {
      setVisibleCount(0)
      return
    }

    if (instant) {
      setVisibleCount(text.length)
      return
    }

    setVisibleCount(0)
    let intervalId: number | null = null

    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setVisibleCount((prev) => {
          if (prev >= text.length) {
            if (intervalId !== null) window.clearInterval(intervalId)
            return prev
          }
          return prev + 1
        })
      }, speedMs)
    }, startDelayMs)

    return () => {
      window.clearTimeout(timeoutId)
      if (intervalId !== null) window.clearInterval(intervalId)
    }
  }, [enabled, instant, speedMs, startDelayMs, text])

  const displayedText = text.slice(0, visibleCount)
  const isDone = visibleCount >= text.length

  return { displayedText, isDone }
}
