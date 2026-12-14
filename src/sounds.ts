import { BELLS, type BellSound } from './model'

const elements = new Map<string, HTMLAudioElement>()
// The strikes after the first, and the timers that start them.
const strikes = new Set<HTMLAudioElement>()
const timers = new Set<ReturnType<typeof setTimeout>>()

// Seconds between the strikes of a bell rung more than once.
export const STRIKE_GAP = 4

function audio(src: string): HTMLAudioElement {
  let element = elements.get(src)
  if (!element) {
    element = new Audio(src)
    element.preload = 'auto'
    elements.set(src, element)
  }
  return element
}

export function preloadBells() {
  for (const bell of Object.values(BELLS)) {
    audio(bell.short)
    audio(bell.long)
  }
}

export function stopBells() {
  for (const timer of timers) clearTimeout(timer)
  timers.clear()
  for (const element of [...elements.values(), ...strikes]) {
    element.pause()
    element.currentTime = 0
  }
  strikes.clear()
}

// Rings a bell, struck the given number of times, STRIKE_GAP seconds apart.
// Returns the first strike's element.
export function playBell(
  sound: BellSound,
  long: boolean,
  volume: number,
  times = 1,
) {
  const element = audio(long ? BELLS[sound].long : BELLS[sound].short)
  element.volume = Math.min(1, Math.max(0, volume / 100))
  element.currentTime = 0
  void element.play().catch(() => {})
  for (let strike = 1; strike < times; strike++) {
    const timer = setTimeout(
      () => {
        timers.delete(timer)
        // Each strike has its own element, so it rings over the one before.
        const next = new Audio(element.src)
        next.volume = element.volume
        strikes.add(next)
        next.addEventListener('ended', () => strikes.delete(next))
        void next.play().catch(() => {})
      },
      strike * STRIKE_GAP * 1000,
    )
    timers.add(timer)
  }
  return element
}
