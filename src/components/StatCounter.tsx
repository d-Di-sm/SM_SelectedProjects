import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import type { Stat } from '../data/studio'

export default function StatCounter({ stat }: { stat: Stat }) {
  const numRef = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = numRef.current
    if (!el) return
    const isFloat = !Number.isInteger(stat.value)
    const counter = { v: 0 }
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        v: stat.value,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => {
          el.textContent = `${stat.prefix ?? ''}${isFloat ? counter.v.toFixed(1) : Math.round(counter.v)}${stat.suffix}`
        },
      })
    })
    return () => ctx.revert()
  }, [stat])

  return (
    <div className="border-t border-ink/60 py-3">
      <span ref={numRef} className="font-sans text-3xl md:text-4xl font-medium block">
        {stat.prefix ?? ''}0{stat.suffix}
      </span>
      <span className="kicker mt-1 block normal-case tracking-normal text-[12px]">{stat.label}</span>
    </div>
  )
}
