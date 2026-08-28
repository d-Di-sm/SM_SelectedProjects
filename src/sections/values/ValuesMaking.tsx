import Reveal from '../../components/Reveal'
import { values, valuesIntro } from '../../data/studio'

export default function ValuesMaking() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-3">
          <h3 className="section-label">
            <span className="mr-6 font-mono text-[12px]">2.1</span>Values & Making
          </h3>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-6 md:col-start-5">
          <p className="text-xl md:text-2xl leading-relaxed">{valuesIntro}</p>
        </Reveal>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14 mt-24">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={(i % 3) * 0.1}>
            <div className="border-t border-ink pt-4">
              <span className="font-mono text-[11px] text-brick">0{i + 1}</span>
              <h4 className="section-label mt-2">{v.title}</h4>
              <p className="mt-4 text-sm md:text-base leading-relaxed text-ink-soft">{v.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
