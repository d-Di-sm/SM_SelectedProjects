import { motion } from 'framer-motion'

const inputs = [
  { title: 'TERRAINS', keywords: ['ecologies', 'atmospheres', 'materials'], y: 90 },
  { title: 'TRADITION', keywords: ['typology', 'craft', 'technique'], y: 200 },
  { title: 'MEMORY', keywords: ['rituals', 'ancestral practice'], y: 310 },
]

const draw = (delay: number) => ({
  initial: { pathLength: 0 },
  whileInView: { pathLength: 1 },
  viewport: { once: true, margin: '-60px' as const },
  transition: { duration: 1.6, delay, ease: 'easeInOut' as const },
})

export default function ResearchFlowDiagram() {
  return (
    <figure>
      <svg
        viewBox="0 0 1000 400"
        className="w-full"
        role="img"
        aria-label="Research and design loop diagram: terrains, tradition and memory feed a research-design cycle producing intuitive architecture"
      >
        {/* input labels */}
        {inputs.map((input, i) => (
          <motion.g
            key={input.title}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
          >
            <text x={20} y={input.y} fontSize={13} fontFamily="Archivo, sans-serif" fontWeight={500} fill="currentColor">
              {input.title}
            </text>
            {input.keywords.map((k, j) => (
              <text key={k} x={20} y={input.y + 20 + j * 15} fontSize={11} className="font-mono" fill="currentColor" opacity={0.6}>
                {k}
              </text>
            ))}
          </motion.g>
        ))}

        {/* converging curves */}
        <motion.path d="M 130 86 C 240 86, 260 196, 350 196" fill="none" stroke="currentColor" strokeWidth={1} {...draw(0.3)} />
        <motion.path d="M 130 196 L 350 196" fill="none" stroke="currentColor" strokeWidth={1} {...draw(0.4)} />
        <motion.path d="M 130 306 C 240 306, 260 196, 350 196" fill="none" stroke="currentColor" strokeWidth={1} {...draw(0.5)} />
        <motion.path d="M 350 196 L 395 196 l -8 -5 m 8 5 l -8 5" fill="none" stroke="currentColor" strokeWidth={1} {...draw(0.7)} />

        {/* outer loop */}
        <motion.circle
          cx={560}
          cy={196}
          r={130}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 2, delay: 0.8, ease: 'easeInOut' }}
        />

        {/* inner cycle arrows */}
        <motion.path d="M 490 156 A 80 80 0 0 1 630 156" fill="none" stroke="currentColor" strokeWidth={1} {...draw(1.2)} />
        <motion.path d="M 630 236 A 80 80 0 0 1 490 236" fill="none" stroke="currentColor" strokeWidth={1} {...draw(1.4)} />
        <motion.path d="M 630 156 l -10 -4 m 10 4 l -11 3" fill="none" stroke="currentColor" strokeWidth={1} {...draw(1.7)} />
        <motion.path d="M 490 236 l 10 4 m -10 -4 l 11 -3" fill="none" stroke="currentColor" strokeWidth={1} {...draw(1.7)} />

        <text x={488} y={200} fontSize={13} fontFamily="Archivo, sans-serif" fontWeight={500} fill="currentColor" textAnchor="middle">
          RESEARCH
        </text>
        <text x={636} y={200} fontSize={13} fontFamily="Archivo, sans-serif" fontWeight={500} fill="currentColor" textAnchor="middle">
          DESIGN
        </text>

        {/* output */}
        <motion.path d="M 690 196 L 800 196 l -8 -5 m 8 5 l -8 5" fill="none" stroke="currentColor" strokeWidth={1} {...draw(1.9)} />
        <motion.text
          x={815}
          y={200}
          fontSize={13}
          fontFamily="Archivo, sans-serif"
          fontWeight={500}
          fill="currentColor"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.3, duration: 0.8 }}
        >
          INTUITIVE ARCHITECTURE
        </motion.text>
      </svg>
      <figcaption className="kicker mt-4 normal-case tracking-normal text-[12px]">
        Terrains, tradition, and memory converge into a continuous research–design cycle whose
        product is intuitive architecture.
      </figcaption>
    </figure>
  )
}
