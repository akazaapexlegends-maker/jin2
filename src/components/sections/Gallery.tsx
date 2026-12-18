import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { examples } from '@/content'
import { useCinematic, useMedia } from '@/lib/useMedia'
import { RevealLines } from '../ui/RevealLines'
import './gallery.css'

export function Gallery() {
  const cinematic = useCinematic()
  const wide = useMedia('(min-width: 900px)', true)
  const pinned = cinematic && wide
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    if (!pinned) return
    const track = trackRef.current
    if (!track) return
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 36, restDelta: 0.0005 })
  const x = useTransform(smooth, [0, 1], [0, -distance])
  const bar = useTransform(smooth, [0, 1], [0.08, 1])

  return (
    <section
      ref={sectionRef}
      id="exemplos"
      className={`gallery ${pinned ? 'gallery--pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
      aria-labelledby="gallery-title"
    >
      <div className="gallery__stage">
        <div className="wrap gallery__head">
          <div className="section-head">
            <p className="eyebrow">Exemplos</p>
            <RevealLines id="gallery-title" className="h2" lines={['Tecnologia que', 'a gente já pesquisa.']} />
          </div>
          <p className="intro gallery__note">
            Categorias comuns de pedido. Os valores mudam a cada orçamento, por isso nenhum preço aparece aqui.
          </p>
        </div>

        <motion.ul ref={trackRef} className="gallery__track" style={pinned ? { x } : undefined}>
          {examples.map((item, i) => (
            <li key={item.id} className="card">
              <div className="card__media">
                <img src={item.image} alt={item.name} loading="lazy" decoding="async" width={1024} height={1024} />
              </div>
              <div className="card__body">
                <span className="card__index tnum" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="card__cat">{item.category}</p>
                  <h3 className="card__name">{item.name}</h3>
                </div>
              </div>
            </li>
          ))}
        </motion.ul>

        {pinned && (
          <div className="wrap" aria-hidden="true">
            <div className="gallery__bar">
              <motion.span style={{ scaleX: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
