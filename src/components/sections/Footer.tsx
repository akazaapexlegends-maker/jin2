import { nav } from '@/content'
import { onAnchorClick } from '@/lib/scroll'
import { Logo } from '../ui/Logo'
import './footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__brand">
          <Logo />
          <p>Intermediação de compras na China, com orçamento completo antes da decisão.</p>
        </div>
        <nav aria-label="Rodapé">
          <ul className="footer__nav">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={onAnchorClick}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap footer__legal">
        <p>{`© ${new Date().getFullYear()} JIN. Todos os direitos reservados.`}</p>
        <p>Imagens ilustrativas.</p>
      </div>
    </footer>
  )
}
