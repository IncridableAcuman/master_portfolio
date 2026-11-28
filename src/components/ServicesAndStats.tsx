import { useState } from 'react'
import { Briefcase, Code2, GraduationCap, Layers, Server, Terminal, Users } from 'lucide-react'
import type { PortfolioCopy, ServiceItem, StatItem } from '../types/portfolio'
import { SectionHeader } from './SectionHeader'

interface ServicesAndStatsProps {
  copy: PortfolioCopy['services']
}

const SERVICE_ICONS: Record<ServiceItem['icon'], typeof Server> = {
  server: Server,
  layers: Layers,
  graduation: GraduationCap,
}

const STAT_ICONS: Record<StatItem['icon'], typeof Code2> = {
  code: Code2,
  briefcase: Briefcase,
  users: Users,
  terminal: Terminal,
}

export function ServicesAndStats({ copy }: ServicesAndStatsProps) {
  const [activeId, setActiveId] = useState<string>(copy.items[0]?.id ?? 'backend-arch')

  return (
    <section id="services" className="relative bg-[#141414] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number={copy.number}
          title={copy.title}
          watermark={copy.watermark}
          action={
            <a
              href="#mentoring"
              className="inline-flex items-center rounded-md border border-white/10 bg-[#1C1C1C] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:border-[#F25C19]/60 hover:text-white"
            >
              {copy.viewAll}
            </a>
          }
        />

        {/* 3-Column Services Grid matching reference design */}
        <div className="grid gap-6 md:grid-cols-3">
          {copy.items.map((service) => {
            const Icon = SERVICE_ICONS[service.icon]
            const isActive = activeId === service.id

            return (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveId(service.id)}
                className={`group relative flex flex-col justify-between rounded-md p-8 text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#F25C19] text-white shadow-2xl shadow-[#F25C19]/20 -translate-y-1'
                    : 'border border-white/[0.06] bg-[#1A1A1A] text-white hover:-translate-y-1 hover:border-[#F25C19]/40 hover:bg-[#1E1E1E]'
                }`}
              >
                <div>
                  <div
                    className={`mb-7 inline-flex h-12 w-12 items-center justify-center rounded-md transition-colors ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'bg-[#232323] text-[#F25C19] group-hover:bg-[#F25C19]/15'
                    }`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-lg font-bold tracking-tight">{service.title}</h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isActive ? 'text-white/90' : 'text-neutral-400'
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                        isActive
                          ? 'bg-black/15 text-white'
                          : 'bg-[#242424] text-neutral-300'
                      }`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </button>
            )
          })}
        </div>

        {/* 4-Column Stats Strip directly beneath Services */}
        <div className="mt-8 rounded-md border border-white/[0.06] bg-[#191919] px-6 py-9 sm:px-10">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {copy.stats.map((stat) => {
              const Icon = STAT_ICONS[stat.icon]
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center text-center"
                >
                  <Icon className="mb-3 h-5 w-5 text-[#F25C19]" />
                  <div className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-xs font-medium text-neutral-400">
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
