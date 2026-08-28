import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'

interface SectionDividerProps {
  id?: string
  number: string
  title: string
  image: string
}

export default function SectionDivider({ id, number, title, image }: SectionDividerProps) {
  const root = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        img.current,
        { yPercent: -12, scale: 1.15 },
        {
          yPercent: 12,
          scale: 1.15,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id={id} ref={root} className="relative h-[70vh] md:h-[92vh] overflow-hidden">
      <div
        ref={img}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-ink/25" />
      <div className="absolute top-6 left-6 md:top-10 md:left-10 font-sans text-cream text-2xl md:text-3xl">
        {number}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <h2 className="section-label text-cream text-2xl md:text-4xl tracking-[0.04em]">{title}</h2>
      </div>
      <div className="absolute bottom-4 left-6 md:left-10 kicker text-cream/80">
        Sordo Madaleno — Selected Projects
      </div>
      <div className="absolute bottom-4 right-6 md:right-10 kicker text-cream/80">2026</div>
    </section>
  )
}
