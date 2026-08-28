import Reveal from '../../components/Reveal'
import { disciplines } from '../../data/studio'

export default function WhatWeDo() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32">
      <Reveal>
        <h3 className="section-label">
          <span className="mr-6 font-mono text-[12px]">1.3</span>What We Do
        </h3>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {disciplines.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.1}>
            <h4 className="section-label mb-4">{d.title}</h4>
            <div className="overflow-hidden group">
              <img
                src={d.image}
                alt={d.caption}
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <p className="kicker mt-2 normal-case tracking-normal text-[12px]">{d.caption}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
