import Lenis from 'lenis'
import { cancelFrame, frame } from 'motion/react'
import type { MouseEvent } from 'react'

let lenis: Lenis | null = null

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Lenis compartilha o ciclo de quadros do Motion: um único rAF para scroll e animações. */
export function startSmoothScroll() {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({ autoRaf: false, lerp: 0.11, smoothWheel: true, syncTouch: false })
  const update = ({ timestamp }: { timestamp: number }) => lenis?.raf(timestamp)
  frame.update(update, true)
  return () => {
    cancelFrame(update)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  const focus = () => {
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }
  if (lenis) {
    lenis.scrollTo(target, { offset: -72, duration: 1.2, onComplete: focus })
  } else {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    focus()
  }
  history.replaceState(null, '', id === 'inicio' ? location.pathname : `#${id}`)
}

export function onAnchorClick(event: MouseEvent<HTMLAnchorElement>) {
  const href = event.currentTarget.getAttribute('href')
  if (!href?.startsWith('#')) return
  event.preventDefault()
  scrollToId(href.slice(1) || 'inicio')
}
