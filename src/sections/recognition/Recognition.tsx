import Reveal from '../../components/Reveal'
import { awards } from '../../data/awards'

export default function Recognition() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32">
      <Reveal>
        <h3 className="section-label">
          <span className="mr-6 font-mono text-[12px]">4.1</span>Recent Awards & Recognition
        </h3>
        <p className="kicker mt-3 normal-case tracking-normal">
          +200 design awards and nominations — MCHAP, WAF, Dezeen, Domus, and international
          competitions across four continents.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 mt-14">
        {awards.map((a, i) => (
          <Reveal key={`${a.date}-${a.text}`} delay={(i % 3) * 0.06}>
            <div className="border-t border-ink/50 py-4 h-full">
              <span className="font-mono text-[11px] text-brick">{a.date}</span>
              <p className="mt-2 text-sm md:text-base leading-snug">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
