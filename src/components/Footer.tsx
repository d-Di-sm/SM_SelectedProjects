export default function Footer() {
  return (
    <footer className="bg-cream border-t border-line px-6 md:px-10 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <img
          src="/logos/sordomadaleno_logoW.png"
          alt="Sordo Madaleno"
          className="w-[200px] md:w-[260px] h-auto brightness-0"
        />
        <div className="flex flex-col gap-1">
          <span className="kicker">Mexico City — London</span>
          <a
            href="https://sordomadaleno.com"
            target="_blank"
            rel="noreferrer"
            className="kicker hover:text-terra transition-colors"
          >
            sordomadaleno.com
          </a>
        </div>
        <span className="kicker">Selected Projects — 2026</span>
      </div>
    </footer>
  )
}
