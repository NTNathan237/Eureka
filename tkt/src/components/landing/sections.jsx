import { useEffect, useRef, useState } from 'react'
import { useTypewriter } from '@/hooks/useTypewriter'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export function useInView({ once = true, threshold = 0.3 } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (once && entry.isIntersecting) observer.disconnect()
    }, { threshold })
    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold])
  return [ref, inView]
}

export function TypewriterTitle({ text, align = 'left' }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const displayed = useTypewriter(text, inView)
  const alignClass = align === 'right' ? 'text-right' : align === 'center' ? 'text-center' : 'text-left'
  return <h2 ref={ref} aria-label={text} className={`min-h-11 text-3xl font-bold text-main md:text-4xl ${alignClass}`}><span aria-hidden="true">{displayed || (!inView ? text : '')}</span></h2>
}

export function Reveal({ children, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  return <div ref={ref} className={`transition-opacity duration-700 ${inView ? 'opacity-100' : 'opacity-80'} ${className}`}>{children}</div>
}

export function AdvantagesCarousel({ slides }) {
  const ref = useRef(null)
  function defiler(direction) {
    const el = ref.current
    if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <div>
    <div ref={ref} className="flex snap-x gap-4 overflow-x-auto pb-4">
      {slides.map(({ title, texte, Icon }) => <article key={title} className="min-w-0 shrink-0 basis-full snap-start rounded-xl bg-main-50 p-6 md:basis-1/2 lg:basis-1/3">
        <Icon className="mb-4 size-10 text-main" aria-hidden />
        <h3 className="text-lg font-semibold text-main">{title}</h3>
        <p className="mt-2 text-sm text-gray-700">{texte}</p>
      </article>)}
    </div>
    <div className="mt-2 flex justify-end gap-2">
      <button type="button" aria-label="Avantage précédent" onClick={() => defiler(-1)} className="rounded-full border border-main p-2 text-main"><ChevronLeft /></button>
      <button type="button" aria-label="Avantage suivant" onClick={() => defiler(1)} className="rounded-full border border-main p-2 text-main"><ChevronRight /></button>
    </div>
  </div>
}