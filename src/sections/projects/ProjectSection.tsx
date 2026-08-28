import Reveal from '../../components/Reveal'
import type { Project, ProjectImage } from '../../data/projects'

const mediaClass = 'w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]'

function Media({ item }: { item: ProjectImage }) {
  const isVideo = /\.(mp4|webm|mov)$/i.test(item.src)

  return (
    <div className="overflow-hidden group">
      {isVideo ? (
        <video
          src={item.src}
          className={mediaClass}
          autoPlay
          loop
          muted
          playsInline
          aria-label={item.caption}
        />
      ) : (
        <img src={item.src} alt={item.caption} className={mediaClass} />
      )}
    </div>
  )
}

function FactRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[90px_1fr] border-t border-ink/50 py-1.5">
      <span className="font-mono text-[11px] text-ink-soft">{label}:</span>
      <span className="font-mono text-[11px]">{value}</span>
    </div>
  )
}

export default function ProjectSection({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <article id={project.id} className={`px-6 md:px-10 py-24 md:py-32 ${flip ? 'bg-cream-deep' : ''}`}>
      {/* header */}
      <div className="grid md:grid-cols-12 gap-10">
        <Reveal className="md:col-span-6">
          <span className="font-mono text-[12px] text-brick">{project.index}</span>
          <h3 className="section-label text-2xl md:text-4xl mt-2">{project.title}</h3>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5 md:col-start-8">
          <FactRow label="Location" value={project.location} />
          <FactRow label="Type" value={project.type} />
          <FactRow label="Client" value={project.client} />
          <FactRow label="Status" value={project.status} />
          <FactRow label="Size" value={project.size} />
        </Reveal>
      </div>

      {/* hero + intro */}
      <div className="grid md:grid-cols-12 gap-10 mt-16 items-start">
        <Reveal className={`md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
          <Media item={project.hero} />
          <p className="kicker mt-3 normal-case tracking-normal text-[12px]">{project.hero.caption}</p>
        </Reveal>
        <div className={`md:col-span-6 space-y-5 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
          {project.intro.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.08}>
              <p className="text-lg md:text-xl leading-relaxed">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* themes */}
      <div className="grid md:grid-cols-2 gap-x-14 gap-y-12 mt-20">
        {project.themes.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.1}>
            <h4 className="section-label border-t border-ink pt-4">{t.title}</h4>
            <p className="mt-4 text-sm md:text-base leading-relaxed text-ink-soft">{t.text}</p>
          </Reveal>
        ))}
      </div>

      {/* gallery */}
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-14 mt-20">
        {project.gallery.map((img, i) => (
          <Reveal key={img.src} delay={(i % 2) * 0.12} className={img.wide ? 'md:col-span-2' : ''}>
            <Media item={img} />
            <p className="kicker mt-3 max-w-xl normal-case tracking-normal text-[12px]">{img.caption}</p>
          </Reveal>
        ))}
      </div>

      {project.quote && (
        <Reveal className="mt-20">
          <blockquote className="max-w-4xl mx-auto text-center text-xl md:text-3xl leading-snug font-light italic">
            {project.quote}
          </blockquote>
        </Reveal>
      )}
    </article>
  )
}
