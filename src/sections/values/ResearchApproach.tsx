import Reveal from '../../components/Reveal'
import { researchIntro, researchStreams } from '../../data/studio'
import SpiralDiagram from './diagrams/SpiralDiagram'
import ResearchFlowDiagram from './diagrams/ResearchFlowDiagram'

export default function ResearchApproach() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-4">
          <h3 className="section-label">
            <span className="mr-6 font-mono text-[12px]">2.3</span>Research-Led Approach
          </h3>
        </Reveal>
        <div className="md:col-span-6 md:col-start-6 space-y-5">
          {researchIntro.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-base md:text-lg leading-relaxed text-ink-soft">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-20 text-ink">
        <SpiralDiagram />
      </Reveal>

      <div className="grid sm:grid-cols-3 gap-10 mt-24">
        {researchStreams.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12}>
            <h4 className="section-label border-t border-ink pt-4">{s.title}</h4>
            <p className="font-mono text-[11px] text-brick mt-1">{s.keywords.join(' · ')}</p>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-ink-soft">{s.text}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-24 text-ink">
        <ResearchFlowDiagram />
      </Reveal>
    </section>
  )
}
