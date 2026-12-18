import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { steps } from '@/content'
import { RevealLines } from '../ui/RevealLines'
import './steps.css'

const ease = [0.22, 1, 0.36, 1] as const

export function Steps() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[data-step]') ?? [])
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
      },
      { rootMargin: '-48% 0px -48% 0px' },
    )
    items.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="como-funciona" className="section steps" aria-labelledby="steps-title">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Como funciona</p>
          <RevealLines id="steps-title" className="h2" lines={['Do pedido ao endereço,', 'em quatro passos.']} />
        </div>

        <div className="steps__grid">
          <div className="steps__media" aria-hidden="true">
            <div className="steps__frame">
              {steps.map((s, i) => (
                <img
                  key={s.image}
                  src={s.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={1024}
                  height={1024}
                  className={i === active ? 'is-active' : i < active ? 'is-past' : ''}
                />
              ))}
              <div className="steps__counter tnum">
                <span className="steps__counter-window">
                  <span style={{ transform: `translateY(${-active * 25}%)` }}>
                    {steps.map((_, i) => (
                      <span key={i}>{String(i + 1).padStart(2, '0')}</span>
                    ))}
                  </span>
                </span>
                <span>/ {String(steps.length).padStart(2, '0')}</span>
              </div>
            </div>
            <p className="steps__caption">{steps[active].caption}</p>
          </div>

          <ol className="steps__list" ref={listRef}>
            {steps.map((s, i) => (
              <motion.li
                key={s.title}
                data-step={i}
                className={`step ${i === active ? 'is-active' : ''}`}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.7, ease }}
              >
                <img className="step__mobile-img" src={s.image} alt="" loading="lazy" width={1024} height={1024} />
                <span className="step__dot" aria-hidden="true" />
                <h3 className="h3">{s.title}</h3>
                <p>{s.body}</p>
                <p className="step__mobile-caption">{s.caption}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
