import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { costLabels, simulations, type CostKey } from '@/content'
import { formatBRL, sum } from '@/lib/format'
import { RevealLines } from '../ui/RevealLines'
import { RollingNumber } from '../ui/RollingNumber'
import { WhatsAppButton } from '../ui/WhatsAppButton'
import './simulation.css'

const keys: CostKey[] = ['product', 'shipping', 'taxes', 'fee']
const ease = [0.22, 1, 0.36, 1] as const

export function Simulation() {
  const [index, setIndex] = useState(0)
  const panelRef = useRef<HTMLDivElement>(null)
  const inView = useInView(panelRef, { once: true, margin: '0px 0px -20% 0px' })
  const sim = simulations[index]
  const total = sum(keys.map((k) => sim.costs[k]))

  return (
    <section id="simulacao" className="section simulation" aria-labelledby="sim-title">
      <div className="wrap simulation__grid">
        <div className="section-head simulation__head">
          <p className="eyebrow">Simulação</p>
          <RevealLines id="sim-title" className="h2" lines={['O total aparece', 'antes de você decidir.']} />
          <p className="intro">
            Cada orçamento separa o que é produto, frete, impostos e intermediação. Escolha um exemplo para ver como o
            total se forma.
          </p>
          <WhatsAppButton label="Calcular o meu produto" className="simulation__cta" />
        </div>

        <motion.div
          ref={panelRef}
          className="panel"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="panel__tabs" role="group" aria-label="Exemplo de simulação">
            {simulations.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="panel__tab"
              >
                {i === index && (
                  <motion.span layoutId="tab-pill" className="panel__pill" transition={{ duration: 0.45, ease }} />
                )}
                <span className="panel__tab-label">{s.label}</span>
              </button>
            ))}
          </div>

          <div className="panel__total">
            <p className="panel__label">Total estimado até o Brasil</p>
            <RollingNumber value={total} active={inView} className="panel__value" />
          </div>

          <div className="panel__bar" aria-hidden="true">
            {keys.map((k, i) => (
              <span
                key={k}
                style={{
                  width: inView ? `${(sim.costs[k] / total) * 100}%` : '0%',
                  background: `var(--cost-${i + 1})`,
                  transitionDelay: `${i * 60}ms`,
                }}
              />
            ))}
          </div>

          <dl className="panel__list">
            {keys.map((k, i) => (
              <div key={k} className="panel__row">
                <dt>
                  <span className="panel__swatch" style={{ background: `var(--cost-${i + 1})` }} aria-hidden="true" />
                  {costLabels[k]}
                </dt>
                <dd className="tnum">
                  <span className="panel__pct">{Math.round((sim.costs[k] / total) * 100)}%</span>
                  {formatBRL(sim.costs[k])}
                </dd>
              </div>
            ))}
          </dl>

          <p className="panel__note">
            Valores ilustrativos. O orçamento real depende do produto, do fornecedor, do peso e da tributação vigente.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
