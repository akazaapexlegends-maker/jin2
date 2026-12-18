import { formatBRL } from '@/lib/format'
import './rolling-number.css'

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Cada dígito tem sua própria janela; separadores ficam fixos. Só o valor final é anunciado. */
export function RollingNumber({ value, active = true, className = '' }: { value: number; active?: boolean; className?: string }) {
  const text = formatBRL(active ? value : 0)
  const chars = text.split('')

  return (
    <span className={`roll tnum ${className}`}>
      <span className="sr-only" aria-live="polite">
        {formatBRL(value)}
      </span>
      <span className="roll__visual" aria-hidden="true">
        {chars.map((char, i) => {
          const fromRight = chars.length - i
          if (!/\d/.test(char)) {
            return (
              <span className="roll__sep" key={`s${fromRight}`}>
                {char === ' ' ? '\u00a0' : char}
              </span>
            )
          }
          return (
            <span className="roll__window" key={`d${fromRight}`}>
              <span
                className="roll__column"
                style={{ transform: `translateY(${-Number(char) * 10}%)`, transitionDelay: `${fromRight * 28}ms` }}
              >
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}
