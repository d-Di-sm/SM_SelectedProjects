import Reveal from '../../components/Reveal'
import { projects } from '../../data/projects'

export default function ProjectsIndex() {
  return (
    <section className="px-6 md:px-10 py-20 md:py-28">
      <Reveal>
        <h3 className="kicker border-b border-ink pb-2">Index — Eight Selected Works</h3>
      </Reveal>
      <ul className="mt-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.05}>
            <li className="border-b border-line">
              <a
                href={`#${p.id}`}
                className="group grid grid-cols-[44px_1fr_auto] md:grid-cols-[60px_1fr_1fr_auto] items-baseline gap-4 py-4 hover:bg-cream-deep transition-colors px-2 -mx-2"
              >
                <span className="font-mono text-[12px] text-brick">{p.index}</span>
                <span className="section-label group-hover:text-terra transition-colors">
                  {p.title}
                </span>
                <span className="hidden md:block kicker">{p.location}</span>
                <span className="kicker">{p.status}</span>
              </a>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
