import { useLayoutEffect, useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { onAnchorClick } from '@/lib/scroll'
import { useCinematic, useMedia } from '@/lib/useMedia'
import { RevealLines } from '../ui/RevealLines'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import './hero.css'

const ease = [0.22, 1, 0.36, 1] as const

/** Posição inicial do círculo e do produto, em unidades de viewport. */
const layouts = {
  wide: { cx: 73, cy: 54, r0: 21, r1: 95, unit: 'vw', tx: 23, ty: 4, s0: 0.62, s1: 0.92, s2: 0.86 },
  narrow: { cx: 50, cy: 72, r0: 19, r1: 95, unit: 'vh', tx: 0, ty: 22, s0: 1.55, s1: 1.5, s2: 1.4 },
} as const

export function Hero() {
  const cinematic = useCinematic()
  const wide = useMedia('(min-width: 900px)', true)
  const ref = useRef<HTMLElement>(null)
  const L = wide ? layouts.wide : layouts.narrow

  const bounds = useRef({ top: 0, range: 1 })
  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current
      if (!el) return
      const top = el.getBoundingClientRect().top + window.scrollY
      bounds.current = { top, range: Math.max(1, el.offsetHeight - window.innerHeight) }
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (ref.current) ro.observe(ref.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [cinematic])

  const { scrollY } = useScroll()
  const p = useTransform(scrollY, (y) => {
    const { top, range } = bounds.current
    return Math.min(1, Math.max(0, (y - top) / range))
  })

  const r = useTransform(p, [0, 0.62], [L.r0, L.r1])
  const cx = useTransform(p, [0, 0.62], [L.cx, 50])
  const cy = useTransform(p, [0, 0.62], [L.cy, 50])
  const clip = useMotionTemplate`circle(${r}${L.unit} at ${cx}% ${cy}%)`

  const imgX = useTransform(p, [0, 0.62], [`${L.tx}vw`, '0vw'])
  const imgY = useTransform(p, [0, 0.62, 1], [`${L.ty}vh`, '-6vh', '-12vh'])
  const imgScale = useTransform(p, [0, 0.62, 1], [L.s0, L.s1, L.s2])

  const copyOpacity = useTransform(p, [0, 0.18], [1, 0])
  const copyY = useTransform(p, [0, 0.22], ['0vh', '-8vh'])
  const copyVisibility = useTransform(p, (v) => (v > 0.2 ? 'hidden' : 'visible'))

  const lineOpacity = useTransform(p, [0.5, 0.64], [0, 1])
  const lineY = useTransform(p, [0.5, 0.7], ['6vh', '0vh'])

  if (!cinematic) return <StaticHero />

  return (
    <section ref={ref} id="inicio" className="hero" aria-labelledby="hero-title">
      <span id="topo-sentinela" className="hero__sentinel" aria-hidden="true" />
      <div className="hero__stage">
        <motion.div className="hero__circle" style={{ clipPath: clip }}>
          <motion.div
            className="hero__product"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
          >
            <motion.picture style={{ x: imgX, y: imgY, scale: imgScale }}>
              <source media="(max-width: 760px)" srcSet="/hero-sm.webp" />
              <img src="/hero.webp" alt="" width={1344} height={756} fetchPriority="high" decoding="async" />
            </motion.picture>
          </motion.div>
        </motion.div>

        <motion.div className="wrap hero__copy" style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}>
          <HeroCopy />
        </motion.div>

        <motion.div className="wrap hero__line on-dark" style={{ opacity: lineOpacity, y: lineY }}>
          <p>
            Você manda o produto. A gente pesquisa, calcula o total até o Brasil e você decide se vale a pena.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

function HeroCopy() {
  return (
    <>
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        Intermediação de compras na China
      </motion.p>
      <RevealLines
        as="h1"
        id="hero-title"
        className="hero__title"
        lines={['Vale a pena', 'importar', 'da China?']}
        onMount
        delay={0.1}
      />
      <motion.div
        className="hero__intro"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.45 }}
      >
        <p className="intro">
          Mande uma foto ou o nome do produto. A gente calcula produto, frete, impostos e intermediação antes de você
          decidir.
        </p>
        <div className="hero__actions">
          <WhatsAppButton label="Pedir orçamento grátis" />
          <a className="text-link" href="#como-funciona" onClick={onAnchorClick}>
            Ver como funciona <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </>
  )
}

function StaticHero() {
  return (
    <section id="inicio" className="hero hero--static" aria-labelledby="hero-title">
      <span id="topo-sentinela" className="hero__sentinel" aria-hidden="true" />
      <div className="wrap hero__static-grid">
        <div className="hero__copy">
          <HeroCopy />
        </div>
        <div className="hero__static-circle">
          <img src="/hero.webp" alt="" width={1344} height={756} fetchPriority="high" />
        </div>
      </div>
    </section>
  )
}
