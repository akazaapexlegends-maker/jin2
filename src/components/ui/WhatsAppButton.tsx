import { ArrowRight } from 'lucide-react'
import { whatsappUrl } from '@/content'

type Props = {
  label?: string
  variant?: 'primary' | 'inverse'
  className?: string
}

export function WhatsAppButton({ label = 'Falar no WhatsApp', variant = 'primary', className = '' }: Props) {
  return (
    <a
      className={`btn ${variant === 'inverse' ? 'btn--inverse' : ''} ${className}`}
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label}
      <span className="sr-only"> (abre em nova aba)</span>
      <span className="btn__icon" aria-hidden="true">
        <ArrowRight size={16} strokeWidth={2.25} />
      </span>
    </a>
  )
}
