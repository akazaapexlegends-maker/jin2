import { useRef } from 'react'
import { motion, useMotionTemplate, useScroll, useTransform } from 'motion/react'
import { RevealLines } from '../ui/RevealLines'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import './closing.css'

export function Closing() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.25'] })
  const inset = useTransform(scrollYProgress, [0, 1], [6, 0])
  const radius = useTransform(scrollYProgress, [0, 1], [48, 0])
  const clip = useMotionTemplate`inset(0 ${inset}vw round ${radius}px)`

  return (
    <section ref={ref} className="closing" aria-labelledby="closing-title">
      <motion.div className="closing__band on-dark" style={{ clipPath: clip }}>
        <div className="wrap closing__inner">
          <RevealLines
            id="closing-title"
            className="closing__title"
            lines={['Antes de comprar,', 'descubra se', 'vale a pena.']}
          />
          <div className="closing__side">
            <p>O orçamento é gratuito. Você só paga se decidir comprar.</p>
            <WhatsAppButton variant="inverse" label="Pedir orçamento grátis" />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
