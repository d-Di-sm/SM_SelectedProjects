import { motion } from 'framer-motion'

// Archimedean spiral path — each orbit represents inherited knowledge
// transported into new architectural and urban conditions over time.
function spiralPath(cx: number, cy: number, turns: number, maxR: number): string {
  const steps = Math.round(turns * 60)
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns * Math.PI * 2
    const r = (t / (turns * Math.PI * 2)) * maxR
    const x = cx + r * Math.cos(t)
    const y = cy + r * Math.sin(t)
    d += i === 0 ? `M ${x.toFixed(1)} ${y.toFixed(1)}` : ` L ${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d
}

const spirals = [
  { cx: 120, cy: 210, turns: 2.5, maxR: 62, label: 'a' },
  { cx: 330, cy: 200, turns: 3.2, maxR: 82, label: 'b' },
  { cx: 570, cy: 195, turns: 3.8, maxR: 100, label: 'c' },
  { cx: 840, cy: 190, turns: 4.2, maxR: 118, label: 'd' },
]

export default function SpiralDiagram() {
  return (
    <figure>
      <svg viewBox="0 0 990 400" className="w-full" role="img" aria-label="Non-linear process diagram of expanding orbits">
        {spirals.map((s, i) => (
          <g key={s.label}>
            <motion.path
              d={spiralPath(s.cx, s.cy, s.turns, s.maxR)}
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              opacity={1 - i * 0.16}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 2.2, delay: i * 0.35, ease: 'easeInOut' }}
            />
            <text
              x={s.cx}
              y={s.cy + 4}
              textAnchor="middle"
              className="font-mono"
              fontSize={12}
              fill="currentColor"
            >
              {s.label}
            </text>
          </g>
        ))}
        <motion.path
          d="M 60 260 L 950 130"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="6 6"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 2.6, delay: 0.6, ease: 'easeInOut' }}
        />
        <motion.path
          d="M 940 128 l 12 -2 l -8 10"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3 }}
        />
      </svg>
      <figcaption className="kicker mt-4 max-w-md normal-case tracking-normal text-[12px]">
        This diagram illustrates Sordo Madaleno's non-linear process: each orbit represents
        inherited knowledge, transporting what we learn about terrain, tradition, and memory into
        new architectural and urban conditions over time. Our work is a product of inheritance and
        invention combined.
      </figcaption>
    </figure>
  )
}
