import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { nav } from '@/content'
import { onAnchorClick } from '@/lib/scroll'
import { Logo } from './Logo'
import { WhatsAppButton } from './WhatsAppButton'
import './header.css'

export function Header() {
  const [current, setCurrent] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, restDelta: 0.0005 })

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))

    const sentinel = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting))
    const top = document.getElementById('topo-sentinela')
    if (top) sentinel.observe(top)
    return () => {
      io.disconnect()
      sentinel.disconnect()
    }
  }, [])

  const closeMenu = () => dialogRef.current?.close()

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="wrap header__bar">
        <a className="header__logo" href="#inicio" onClick={onAnchorClick} aria-label="JIN, voltar ao início">
          <Logo />
        </a>
        <nav className="header__nav" aria-label="Principal">
          <ul>
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={onAnchorClick}
                  aria-current={current === item.id ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__actions">
          <WhatsAppButton className="header__cta" label="Pedir orçamento" />
          <button
            type="button"
            className="header__menu-btn"
            aria-label="Abrir menu"
            aria-haspopup="dialog"
            onClick={() => dialogRef.current?.showModal()}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
      <motion.div className="header__progress" style={{ scaleX: progress }} aria-hidden="true" />

      <dialog
        ref={dialogRef}
        className="menu"
        aria-label="Menu"
        onClick={(e) => e.target === dialogRef.current && closeMenu()}
      >
        <div className="menu__top">
          <Logo />
          <button type="button" className="header__menu-btn" aria-label="Fechar menu" onClick={closeMenu}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Menu móvel">
          <ul className="menu__list">
            {nav.map((item, i) => (
              <li key={item.id} style={{ ['--i' as string]: i }}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    closeMenu()
                    onAnchorClick(e)
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <WhatsAppButton label="Pedir orçamento no WhatsApp" />
      </dialog>
    </header>
  )
}
