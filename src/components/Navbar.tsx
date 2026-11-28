import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolioData'
import type { Language, PortfolioCopy } from '../types/portfolio'
import { GitHubIcon } from './BrandIcons'

interface NavbarProps {
  copy: PortfolioCopy['nav']
  language: Language
  onToggleLanguage: (lang: Language) => void
}

const SECTION_IDS = ['home', 'services', 'projects', 'mentoring', 'about'] as const

export function Navbar({ copy, language, onToggleLanguage }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navLinks = [
    { id: 'home', label: copy.home },
    { id: 'services', label: copy.services },
    { id: 'projects', label: copy.projects },
    { id: 'mentoring', label: copy.mentoring },
    { id: 'about', label: copy.about },
  ]

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      const offsets = SECTION_IDS.map((id) => {
        const el = document.getElementById(id)
        if (!el) return { id, top: Number.POSITIVE_INFINITY }
        return { id, top: Math.abs(el.getBoundingClientRect().top - 140) }
      })
      offsets.sort((a, b) => a.top - b.top)
      if (offsets[0]) {
        setActiveSection(offsets[0].id)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.06] bg-[#141414]/90 py-3.5 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#141414]/90 via-[#141414]/50 to-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="group flex items-center gap-1 text-xl font-extrabold tracking-tight text-white"
        >
          <span>Izzatbek</span>
          <span className="text-[#F25C19] transition-transform duration-300 group-hover:scale-125">
            .
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative py-1 text-xs font-semibold tracking-wider transition-colors ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#F25C19] transition-all duration-300 ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center rounded-md border border-white/10 bg-[#1B1B1B] p-0.5 text-[11px] font-bold"
          >
            {(['uz', 'en'] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onToggleLanguage(lang)}
                className={`rounded px-2.5 py-1 uppercase transition-colors cursor-pointer ${
                  language === lang
                    ? 'bg-[#F25C19] text-white'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#1B1B1B] text-neutral-300 transition-colors hover:border-[#F25C19]/60 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            className="rounded-md bg-[#F25C19] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#F25C19]/20 transition-all hover:bg-[#ff6e2e] active:scale-[0.98]"
          >
            {copy.cta}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-[#1B1B1B] text-white md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#161616]/95 px-5 py-5 backdrop-blur-lg md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                className={`rounded-md px-3 py-2 text-sm font-semibold ${
                  activeSection === item.id
                    ? 'bg-[#F25C19]/15 text-[#F25C19]'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#1B1B1B] p-0.5 text-xs font-bold">
              {(['uz', 'en'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onToggleLanguage(lang)}
                  className={`rounded px-3 py-1 uppercase ${
                    language === lang ? 'bg-[#F25C19] text-white' : 'text-neutral-400'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="rounded-md bg-[#F25C19] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white"
            >
              {copy.cta}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
