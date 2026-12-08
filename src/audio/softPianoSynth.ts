interface PianoNote {
  freq: number
  startBeat: number
  durationBeats: number
  velocity: number
}

// Gentle F-major "Happy Birthday" arrangement (warm felt-piano register)
const TEMPO_BPM = 78
const BEAT_SEC = 60 / TEMPO_BPM
const TOTAL_BEATS = 26

const MELODY_AND_CHORDS: PianoNote[] = [
  // Phrase 1: Happy Birthday to You (F major)
  { freq: 261.63, startBeat: 0.0, durationBeats: 0.75, velocity: 0.55 }, // C4
  { freq: 261.63, startBeat: 0.75, durationBeats: 0.35, velocity: 0.5 }, // C4
  { freq: 293.66, startBeat: 1.1, durationBeats: 1.0, velocity: 0.68 }, // D4
  { freq: 261.63, startBeat: 2.1, durationBeats: 1.0, velocity: 0.65 }, // C4
  { freq: 349.23, startBeat: 3.1, durationBeats: 1.0, velocity: 0.72 }, // F4
  { freq: 329.63, startBeat: 4.1, durationBeats: 2.0, velocity: 0.66 }, // E4
  // Warm Fmaj7 -> C7 accompaniment
  { freq: 174.61, startBeat: 1.1, durationBeats: 3.0, velocity: 0.28 }, // F3
  { freq: 220.0, startBeat: 1.6, durationBeats: 2.4, velocity: 0.22 }, // A3
  { freq: 130.81, startBeat: 4.1, durationBeats: 2.2, velocity: 0.28 }, // C3
  { freq: 196.0, startBeat: 4.6, durationBeats: 1.8, velocity: 0.22 }, // G3

  // Phrase 2: Happy Birthday to You (C7 -> F)
  { freq: 261.63, startBeat: 6.3, durationBeats: 0.75, velocity: 0.55 }, // C4
  { freq: 261.63, startBeat: 7.05, durationBeats: 0.35, velocity: 0.5 }, // C4
  { freq: 293.66, startBeat: 7.4, durationBeats: 1.0, velocity: 0.68 }, // D4
  { freq: 261.63, startBeat: 8.4, durationBeats: 1.0, velocity: 0.65 }, // C4
  { freq: 392.0, startBeat: 9.4, durationBeats: 1.0, velocity: 0.75 }, // G4
  { freq: 349.23, startBeat: 10.4, durationBeats: 2.0, velocity: 0.68 }, // F4
  // Accompaniment
  { freq: 130.81, startBeat: 7.4, durationBeats: 3.0, velocity: 0.28 }, // C3
  { freq: 196.0, startBeat: 7.9, durationBeats: 2.4, velocity: 0.22 }, // G3
  { freq: 174.61, startBeat: 10.4, durationBeats: 2.2, velocity: 0.28 }, // F3
  { freq: 220.0, startBeat: 10.9, durationBeats: 1.8, velocity: 0.22 }, // A3

  // Phrase 3: Happy Birthday dear Ayuk (F -> Bbmaj7)
  { freq: 261.63, startBeat: 12.6, durationBeats: 0.75, velocity: 0.58 }, // C4
  { freq: 261.63, startBeat: 13.35, durationBeats: 0.35, velocity: 0.52 }, // C4
  { freq: 523.25, startBeat: 13.7, durationBeats: 1.0, velocity: 0.78 }, // C5
  { freq: 440.0, startBeat: 14.7, durationBeats: 1.0, velocity: 0.72 }, // A4
  { freq: 349.23, startBeat: 15.7, durationBeats: 1.0, velocity: 0.68 }, // F4
  { freq: 329.63, startBeat: 16.7, durationBeats: 1.0, velocity: 0.64 }, // E4
  { freq: 293.66, startBeat: 17.7, durationBeats: 1.6, velocity: 0.66 }, // D4
  // Accompaniment
  { freq: 174.61, startBeat: 13.7, durationBeats: 2.8, velocity: 0.28 }, // F3
  { freq: 220.0, startBeat: 14.2, durationBeats: 2.2, velocity: 0.22 }, // A3
  { freq: 116.54, startBeat: 16.7, durationBeats: 2.8, velocity: 0.28 }, // Bb2
  { freq: 174.61, startBeat: 17.2, durationBeats: 2.2, velocity: 0.22 }, // F3

  // Phrase 4: Happy Birthday to You (Bb -> F -> C7 -> F)
  { freq: 466.16, startBeat: 19.5, durationBeats: 0.75, velocity: 0.66 }, // Bb4
  { freq: 466.16, startBeat: 20.25, durationBeats: 0.35, velocity: 0.58 }, // Bb4
  { freq: 440.0, startBeat: 20.6, durationBeats: 1.0, velocity: 0.72 }, // A4
  { freq: 349.23, startBeat: 21.6, durationBeats: 1.0, velocity: 0.68 }, // F4
  { freq: 392.0, startBeat: 22.6, durationBeats: 1.0, velocity: 0.7 }, // G4
  { freq: 349.23, startBeat: 23.6, durationBeats: 2.2, velocity: 0.72 }, // F4
  // Final warm cadence
  { freq: 174.61, startBeat: 20.6, durationBeats: 2.0, velocity: 0.28 }, // F3
  { freq: 130.81, startBeat: 22.6, durationBeats: 1.0, velocity: 0.26 }, // C3
  { freq: 174.61, startBeat: 23.6, durationBeats: 2.4, velocity: 0.3 }, // F3
  { freq: 220.0, startBeat: 23.9, durationBeats: 2.1, velocity: 0.22 }, // A3
  { freq: 261.63, startBeat: 24.2, durationBeats: 1.8, velocity: 0.2 }, // C4
]

export class SoftPianoSynth {
  private ctx: AudioContext | null = null
  private masterGain: GainNode | null = null
  private loopTimer: number | null = null
  private isPlaying = false

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null

    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)
      this.masterGain.connect(this.ctx.destination)
    }
    return this.ctx
  }

  private scheduleNote(ctx: AudioContext, dest: AudioNode, note: PianoNote, baseTime: number) {
    const start = baseTime + note.startBeat * BEAT_SEC
    const duration = Math.max(0.45, note.durationBeats * BEAT_SEC * 1.15)

    // Warm lowpass filter gives a felt-piano tone
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1550, start)
    filter.frequency.exponentialRampToValueAtTime(620, start + duration)

    const noteGain = ctx.createGain()
    const peak = note.velocity * 0.42
    noteGain.gain.setValueAtTime(0.0001, start)
    noteGain.gain.linearRampToValueAtTime(peak, start + 0.022)
    noteGain.gain.exponentialRampToValueAtTime(peak * 0.36, start + duration * 0.45)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, start + duration)

    // Fundamental warm triangle wave
    const osc1 = ctx.createOscillator()
    osc1.type = 'triangle'
    osc1.frequency.setValueAtTime(note.freq, start)

    // Soft overtone sine wave
    const osc2 = ctx.createOscillator()
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(note.freq * 2, start)
    const harmonicGain = ctx.createGain()
    harmonicGain.gain.setValueAtTime(0.14, start)

    osc1.connect(filter)
    osc2.connect(harmonicGain)
    harmonicGain.connect(filter)
    filter.connect(noteGain)
    noteGain.connect(dest)

    osc1.start(start)
    osc2.start(start)
    osc1.stop(start + duration + 0.05)
    osc2.stop(start + duration + 0.05)
  }

  private schedulePhraseLoop() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return
    const now = this.ctx.currentTime + 0.06
    for (const note of MELODY_AND_CHORDS) {
      this.scheduleNote(this.ctx, this.masterGain, note, now)
    }

    const phraseMs = (TOTAL_BEATS + 1.6) * BEAT_SEC * 1000
    this.loopTimer = window.setTimeout(() => {
      this.schedulePhraseLoop()
    }, phraseMs)
  }

  async start(targetVolume = 0.3): Promise<boolean> {
    const ctx = this.ensureContext()
    if (!ctx || !this.masterGain) return false

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
    } catch {
      return false
    }

    if (ctx.state !== 'running') {
      return false
    }

    const now = ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.linearRampToValueAtTime(Math.min(0.45, targetVolume * 1.1), now + 1.8)

    if (!this.isPlaying) {
      this.isPlaying = true
      this.schedulePhraseLoop()
    }
    return true
  }

  pause() {
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer)
      this.loopTimer = null
    }
    this.isPlaying = false
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend()
    }
  }

  dispose() {
    this.pause()
    if (this.ctx) {
      void this.ctx.close()
      this.ctx = null
      this.masterGain = null
    }
  }
}
