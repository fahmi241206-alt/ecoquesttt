let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(v: boolean) { enabled = v }

function getCtx(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!AC) return null
      ctx = new AC()
    }
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch { return null }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'triangle', vol = 0.16, slideTo?: number) {
  const c = getCtx()
  if (!c) return
  const o = c.createOscillator()
  const g = c.createGain()
  o.type = type
  const t0 = c.currentTime + start
  o.frequency.setValueAtTime(freq, t0)
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.015)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  o.connect(g).connect(c.destination)
  o.start(t0)
  o.stop(t0 + dur + 0.05)
}

export type Sfx = 'click' | 'correct' | 'wrong' | 'coin' | 'whoosh' | 'win' | 'badge' | 'drop'

export function sfx(kind: Sfx) {
  if (!enabled) return
  switch (kind) {
    case 'click': tone(520, 0, 0.07, 'sine', 0.12); break
    case 'drop': tone(300, 0, 0.1, 'sine', 0.14, 160); break
    case 'coin': tone(988, 0, 0.08, 'square', 0.07); tone(1319, 0.07, 0.16, 'square', 0.07); break
    case 'correct': tone(523, 0, 0.12); tone(659, 0.09, 0.12); tone(784, 0.18, 0.22); break
    case 'wrong': tone(220, 0, 0.18, 'sawtooth', 0.09, 150); tone(165, 0.14, 0.22, 'sawtooth', 0.09, 110); break
    case 'whoosh': tone(200, 0, 0.3, 'sine', 0.1, 900); break
    case 'badge': [659, 784, 988, 1319].forEach((f, i) => tone(f, i * 0.1, 0.25, 'triangle', 0.14)); break
    case 'win': [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.12, 0.28, 'triangle', 0.15)); break
  }
}
