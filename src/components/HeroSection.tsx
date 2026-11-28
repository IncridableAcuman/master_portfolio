import { ArrowDown, ArrowUpRight, Code2, Mail } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolioData'
import type { PortfolioCopy } from '../types/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

interface HeroSectionProps {
  copy: PortfolioCopy['hero']
}

export function HeroSection({ copy }: HeroSectionProps) {
  const socials = [
    {
      label: 'GitHub',
      href: SOCIAL_LINKS.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: SOCIAL_LINKS.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'Code',
      href: '#projects',
      icon: Code2,
      external: false,
    },
    {
      label: 'Contact',
      href: '#contact',
      icon: Mail,
      external: false,
    },
  ]

  return (
    <section
      id="home"
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#141414] pt-28 pb-20 sm:min-h-[92vh] sm:pt-32"
    >
      {/* Background portrait image (me.png) positioned on the right and blended into #141414 */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#141414]">
        <div className="absolute inset-y-0 right-0 w-full sm:w-[75%] lg:w-[58%] xl:w-[52%]">
          <img
            src="/images/me.png"
            alt="Izzatbek Abdusharipov — Full-Stack Developer & IT Mentor"
            className="h-full w-full object-cover object-top opacity-45 sm:opacity-75 lg:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/45 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-l from-[#141414]/80 via-transparent to-transparent" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/80 to-transparent lg:via-[#141414]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/65" />
        <div className="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#F25C19]/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#F25C19]">
            {copy.eyebrow}
          </p>

          <h1 className="text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            <span className="block">{copy.firstName}</span>
            <span className="block">{copy.lastName}</span>
          </h1>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.24em] text-neutral-300 sm:text-sm">
            {copy.role}
          </p>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
            {copy.tagline}
          </p>

          {/* Circular social icons row matching reference aesthetic */}
          <div className="mt-8 flex items-center gap-3">
            {socials.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1B1B1B]/80 text-neutral-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F25C19] hover:bg-[#F25C19] hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              )
            })}
          </div>

          {/* Primary & secondary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#F25C19] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#F25C19]/25 transition-all hover:bg-[#ff6e2e] active:scale-[0.98]"
            >
              <span>{copy.primaryCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#mentoring"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-neutral-200 backdrop-blur-sm transition-all hover:border-[#F25C19]/60 hover:bg-white/[0.08] hover:text-white"
            >
              <span>{copy.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-[#F25C19] sm:inline-flex"
      >
        <span>{copy.scrollHint}</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#F25C19]" />
      </a>
    </section>
  )
}
