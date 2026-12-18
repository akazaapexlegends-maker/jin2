import { motion } from 'motion/react'
import type { ElementType } from 'react'

type Props = {
  lines: string[]
  as?: ElementType
  className?: string
  delay?: number
  /** true: anima na montagem (abertura). false: anima ao entrar na tela. */
  onMount?: boolean
  id?: string
}

const ease = [0.22, 1, 0.36, 1] as const

export function RevealLines({ lines, as: Tag = 'h2', className, delay = 0, onMount = false, id }: Props) {
  const trigger = onMount
    ? { initial: 'hidden', animate: 'shown' }
    : { initial: 'hidden', whileInView: 'shown', viewport: { once: true, margin: '0px 0px -12% 0px' } }

  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{lines.join(' ')}</span>
      <motion.span aria-hidden="true" style={{ display: 'block' }} {...trigger}>
        {lines.map((line, i) => (
          <span className="line-mask" key={line}>
            <motion.span
              variants={{
                hidden: { y: '108%' },
                shown: { y: '0%', transition: { duration: 0.72, ease, delay: delay + i * 0.08 } },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
