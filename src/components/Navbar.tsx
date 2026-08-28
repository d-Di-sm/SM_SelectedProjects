import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const links = [
  { href: '#about', label: '1.0 About' },
  { href: '#values', label: '2.0 Values & Making' },
  { href: '#projects', label: '3.0 Projects' },
  { href: '#recognition', label: '4.0 Recognition' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-cream/90 backdrop-blur border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="flex items-center justify-between px-6 md:px-10 h-14">
        <a
          href="#top"
          className={`font-sans font-semibold tracking-[0.28em] text-sm ${
            scrolled ? 'text-ink' : 'text-cream'
          }`}
        >
          SORDO MADALENO
        </a>
        <ul className="hidden md:flex gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`font-mono text-[11px] tracking-[0.14em] uppercase hover:text-terra transition-colors ${
                  scrolled ? 'text-ink-soft' : 'text-cream/90'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <span className={`font-mono text-[11px] md:hidden ${scrolled ? 'text-ink-soft' : 'text-cream/90'}`}>
          2026
        </span>
      </nav>
    </motion.header>
  )
}
