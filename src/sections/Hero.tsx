import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="top" className="relative h-screen overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-ink">
        <motion.span
          className="kicker"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          Selected Projects
        </motion.span>
        <motion.h1
          className="mt-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/logos/sordomadaleno_logoW.png"
            alt="Sordo Madaleno"
            className="w-[70vw] max-w-[340px] md:max-w-[640px] h-auto brightness-0"
          />
        </motion.h1>
        <motion.span
          className="kicker mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
        >
          2026
        </motion.span>
      </div>

      <motion.div
        className="absolute bottom-8 inset-x-0 flex justify-center text-ink-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <motion.span
          className="kicker"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2.4, ease: 'easeInOut' }}
        >
          Scroll
        </motion.span>
      </motion.div>
    </section>
  )
}
