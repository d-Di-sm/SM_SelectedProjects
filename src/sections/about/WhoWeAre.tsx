import Reveal from '../../components/Reveal'
import StatCounter from '../../components/StatCounter'
import { stats, whoWeAre } from '../../data/studio'

export default function WhoWeAre() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32">
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-3">
          <h3 className="section-label">
            <span className="mr-6 font-mono text-[12px]">1.1</span>Who We Are
          </h3>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-5 md:col-start-6">
          <p className="text-xl md:text-2xl leading-relaxed">{whoWeAre}</p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-12 gap-10 mt-20">
        <div className="md:col-span-3">
          <Reveal>
            <h4 className="kicker border-b border-ink pb-2">By the Numbers</h4>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-x-6">
              {stats.map((s) => (
                <StatCounter key={s.label} stat={s} />
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="md:col-span-6 md:col-start-6">
          <img
            src="/images/who-we-are-family.jpg"
            alt="Sordo Madaleno family reviewing the Fundación Sordo Madaleno archive"
            className="w-full object-cover"
          />
          <p className="kicker mt-3 max-w-sm normal-case tracking-normal text-[12px]">
            Sordo Madaleno family reviewing the Fundación Sordo Madaleno archive, reflecting on
            legacy, continuity, and decades of shared experience.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
