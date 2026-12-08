interface PianoNote {
  freq: number
  startBeat: number
  durationBeats: number
  velocity: number
}

// Gentle F-major "Happy Birthday" soft piano arrangement
const TEMPO_BPM = 78
const BEAT_SEC = 60 / TEMPO_BPM
const TOTAL_BEATS = 27.5
const SAMPLE_RATE = 22050

const MELODY_AND_CHORDS: PianoNote[] = [
  // Phrase 1: Happy Birthday to You (F major -> C7)
  { freq: 261.63, startBeat: 0.2, durationBeats: 0.75, velocity: 0.72 }, // C4
  { freq: 261.63, startBeat: 0.95, durationBeats: 0.35, velocity: 0.66 }, // C4
  { freq: 293.66, startBeat: 1.3, durationBeats: 1.0, velocity: 0.85 }, // D4
  { freq: 261.63, startBeat: 2.3, durationBeats: 1.0, velocity: 0.8 }, // C4
  { freq: 349.23, startBeat: 3.3, durationBeats: 1.0, velocity: 0.9 }, // F4
  { freq: 329.63, startBeat: 4.3, durationBeats: 2.0, velocity: 0.84 }, // E4
  // Warm accompaniment
  { freq: 174.61, startBeat: 1.3, durationBeats: 3.0, velocity: 0.38 }, // F3
  { freq: 220.0, startBeat: 1.8, durationBeats: 2.4, velocity: 0.3 }, // A3
  { freq: 130.81, startBeat: 4.3, durationBeats: 2.2, velocity: 0.38 }, // C3
  { freq: 196.0, startBeat: 4.8, durationBeats: 1.8, velocity: 0.3 }, // G3

  // Phrase 2: Happy Birthday to You (C7 -> F)
  { freq: 261.63, startBeat: 6.5, durationBeats: 0.75, velocity: 0.72 }, // C4
  { freq: 261.63, startBeat: 7.25, durationBeats: 0.35, velocity: 0.66 }, // C4
  { freq: 293.66, startBeat: 7.6, durationBeats: 1.0, velocity: 0.85 }, // D4
  { freq: 261.63, startBeat: 8.6, durationBeats: 1.0, velocity: 0.8 }, // C4
  { freq: 392.0, startBeat: 9.6, durationBeats: 1.0, velocity: 0.92 }, // G4
  { freq: 349.23, startBeat: 10.6, durationBeats: 2.0, velocity: 0.86 }, // F4
  // Accompaniment
  { freq: 130.81, startBeat: 7.6, durationBeats: 3.0, velocity: 0.38 }, // C3
  { freq: 196.0, startBeat: 8.1, durationBeats: 2.4, velocity: 0.3 }, // G3
  { freq: 174.61, startBeat: 10.6, durationBeats: 2.2, velocity: 0.38 }, // F3
  { freq: 220.0, startBeat: 11.1, durationBeats: 1.8, velocity: 0.3 }, // A3

  // Phrase 3: Happy Birthday dear Ayuk Desmi (F -> Bbmaj7)
  { freq: 261.63, startBeat: 12.8, durationBeats: 0.75, velocity: 0.75 }, // C4
  { freq: 261.63, startBeat: 13.55, durationBeats: 0.35, velocity: 0.68 }, // C4
  { freq: 523.25, startBeat: 13.9, durationBeats: 1.0, velocity: 0.96 }, // C5
  { freq: 440.0, startBeat: 14.9, durationBeats: 1.0, velocity: 0.88 }, // A4
  { freq: 349.23, startBeat: 15.9, durationBeats: 1.0, velocity: 0.84 }, // F4
  { freq: 329.63, startBeat: 16.9, durationBeats: 1.0, velocity: 0.8 }, // E4
  { freq: 293.66, startBeat: 17.9, durationBeats: 1.6, velocity: 0.84 }, // D4
  // Accompaniment
  { freq: 174.61, startBeat: 13.9, durationBeats: 2.8, velocity: 0.38 }, // F3
  { freq: 220.0, startBeat: 14.4, durationBeats: 2.2, velocity: 0.3 }, // A3
  { freq: 116.54, startBeat: 16.9, durationBeats: 2.8, velocity: 0.38 }, // Bb2
  { freq: 174.61, startBeat: 17.4, durationBeats: 2.2, velocity: 0.3 }, // F3

  // Phrase 4: Happy Birthday to You (Bb -> F -> C7 -> F)
  { freq: 466.16, startBeat: 19.7, durationBeats: 0.75, velocity: 0.84 }, // Bb4
  { freq: 466.16, startBeat: 20.45, durationBeats: 0.35, velocity: 0.75 }, // Bb4
  { freq: 440.0, startBeat: 20.8, durationBeats: 1.0, velocity: 0.88 }, // A4
  { freq: 349.23, startBeat: 21.8, durationBeats: 1.0, velocity: 0.85 }, // F4
  { freq: 392.0, startBeat: 22.8, durationBeats: 1.0, velocity: 0.86 }, // G4
  { freq: 349.23, startBeat: 23.8, durationBeats: 2.6, velocity: 0.9 }, // F4
  // Final warm cadence
  { freq: 174.61, startBeat: 20.8, durationBeats: 2.0, velocity: 0.38 }, // F3
  { freq: 130.81, startBeat: 22.8, durationBeats: 1.0, velocity: 0.35 }, // C3
  { freq: 174.61, startBeat: 23.8, durationBeats: 2.8, velocity: 0.42 }, // F3
  { freq: 220.0, startBeat: 24.1, durationBeats: 2.5, velocity: 0.32 }, // A3
  { freq: 261.63, startBeat: 24.4, durationBeats: 2.2, velocity: 0.28 }, // C4
]

let cachedWavUrl: string | null = null

/**
 * Generates a warm, felt-piano "Happy Birthday" instrumental as a standard WAV Blob URL
 * so it plays via native HTML5 <audio> (reliable on iOS Safari, Android Chrome, and WhatsApp WebView).
 */
export function getSoftPianoWavUrl(): string {
  if (cachedWavUrl) return cachedWavUrl

  const totalSamples = Math.floor(TOTAL_BEATS * BEAT_SEC * SAMPLE_RATE)
  const mix = new Float32Array(totalSamples)
  const twoPi = Math.PI * 2

  for (const note of MELODY_AND_CHORDS) {
    const startSample = Math.floor(note.startBeat * BEAT_SEC * SAMPLE_RATE)
    const durSec = Math.max(0.55, note.durationBeats * BEAT_SEC * 1.35)
    const lengthSamples = Math.min(totalSamples - startSample, Math.floor(durSec * SAMPLE_RATE))
    const attackSec = 0.016

    for (let i = 0; i < lengthSamples; i++) {
      const t = i / SAMPLE_RATE

      // Soft hammer attack + natural piano decay
      const attack = t < attackSec ? 0.5 * (1 - Math.cos((Math.PI * t) / attackSec)) : 1
      const decay1 = Math.exp(-t * 2.1)
      const decay2 = Math.exp(-t * 4.2)
      const decay3 = Math.exp(-t * 6.5)

      // Smooth fade at end of note to avoid any click
      const remaining = durSec - t
      const release = remaining < 0.06 ? Math.max(0, remaining / 0.06) : 1

      const phase = twoPi * note.freq * t
      const sample =
        (Math.sin(phase) * decay1 +
          0.26 * Math.sin(phase * 2) * decay2 +
          0.07 * Math.sin(phase * 3) * decay3) *
        attack *
        release *
        note.velocity

      mix[startSample + i] += sample
    }
  }

  // Normalize cleanly to warm, clearly audible peak (0.82)
  let peak = 0
  for (let i = 0; i < totalSamples; i++) {
    const abs = Math.abs(mix[i])
    if (abs > peak) peak = abs
  }
  const scale = peak > 0 ? 0.82 / peak : 1

  // Encode 16-bit mono PCM WAV
  const dataSize = totalSamples * 2
  const buffer = new ArrayBuffer(44 + dataSize)
  const view = new DataView(buffer)

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i))
    }
  }

  writeStr(0, 'RIFF')
  view.setUint32(4, 36 + dataSize, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  view.setUint32(16, 16, true) // PCM chunk size
  view.setUint16(20, 1, true) // PCM format
  view.setUint16(22, 1, true) // Mono
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  writeStr(36, 'data')
  view.setUint32(40, dataSize, true)

  let offset = 44
  for (let i = 0; i < totalSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, mix[i] * scale))
    view.setInt16(offset, Math.round(clamped * 32767), true)
    offset += 2
  }

  const blob = new Blob([buffer], { type: 'audio/wav' })
  cachedWavUrl = URL.createObjectURL(blob)
  return cachedWavUrl
}
