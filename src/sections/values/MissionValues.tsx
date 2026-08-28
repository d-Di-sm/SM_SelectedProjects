import Reveal from '../../components/Reveal'
import { missionText } from '../../data/studio'

export default function MissionValues() {
  return (
    <section className="px-6 md:px-10 py-24 md:py-32 bg-cream-deep">
      <div className="grid md:grid-cols-12 gap-10 items-start">
        <Reveal className="md:col-span-3">
          <h3 className="section-label">
            <span className="mr-6 font-mono text-[12px]">2.2</span>Mission & Values
          </h3>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-8 md:col-start-4">
          <p className="text-2xl md:text-4xl leading-snug font-light">{missionText}</p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-12 gap-10 mt-16">
        <Reveal delay={0.2} className="md:col-span-5 md:col-start-4">
          <img
            src="/images/mission-models.jpg"
            alt="Physical models and tactile investigations in the studio"
            className="w-full object-cover"
          />
          <p className="kicker mt-3 normal-case tracking-normal text-[12px]">
            The hand over the screen — models, sketches, and tactile investigations shape every
            project before the screen does.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
