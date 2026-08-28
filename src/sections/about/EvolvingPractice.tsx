import { useLayoutEffect, useRef } from 'react'
import Reveal from '../../components/Reveal'
import { evolvingPractice, legacyWorks } from '../../data/studio'
import { gsap } from '../../lib/gsap'

export default function EvolvingPractice() {
  const trackRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        trackRef.current,
        { x: 0 },
        {
          x: () => {
            const el = trackRef.current
            if (!el) return 0
            return -(el.scrollWidth - el.clientWidth)
          },
          ease: 'none',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 85%',
            end: 'bottom 15%',
            scrub: 1,
          },
        },
      )
    }, trackRef)
    return () => ctx.revert()
  }, [])

  return (
    <section className="px-6 md:px-10 py-24 md:py-32 bg-cream-deep">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-3">
          <h3 className="section-label">
            <span className="mr-6 font-mono text-[12px]">1.2</span>An Evolving Practice
          </h3>
        </Reveal>
        <div className="md:col-span-7 md:col-start-6 space-y-6">
          {evolvingPractice.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-base md:text-lg leading-relaxed text-ink-soft">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-20 overflow-hidden">
        <Reveal>
          <h4 className="kicker border-b border-ink pb-2 mb-8">
            Nine decades — inheritance and invention combined
          </h4>
        </Reveal>
        <div ref={trackRef} className="flex gap-6 will-change-transform w-max">
          {legacyWorks.map((w) => (
            <article
              key={`${w.name}-${w.year}`}
              className="w-56 shrink-0 border-t-2 border-brick pt-3"
            >
              <span className="font-sans text-2xl font-medium text-brick">{w.year}</span>
              <h5 className="font-sans text-sm font-medium mt-2 uppercase tracking-wide">
                {w.name}
              </h5>
              <p className="kicker mt-1 normal-case tracking-normal">{w.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
