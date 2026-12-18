import { useId, useState } from 'react'
import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { faq } from '@/content'
import { RevealLines } from '../ui/RevealLines'
import './faq.css'

const ease = [0.22, 1, 0.36, 1] as const

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="duvidas" className="section faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div className="section-head">
          <p className="eyebrow">Dúvidas</p>
          <RevealLines id="faq-title" className="h2" lines={['Perguntas', 'frequentes.']} />
        </div>

        <ul className="faq__list">
          {faq.map((item, i) => {
            const isOpen = open === i
            const btnId = `${baseId}-b${i}`
            const panelId = `${baseId}-p${i}`
            return (
              <motion.li
                key={item.q}
                className={`faq__item ${isOpen ? 'is-open' : ''}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.6, ease, delay: i * 0.05 }}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {item.q}
                    <span className="faq__icon" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faq__panel" inert={!isOpen}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
