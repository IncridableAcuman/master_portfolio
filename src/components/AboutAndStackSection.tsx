import { Briefcase, GraduationCap, MapPin, Quote, Users } from 'lucide-react'
import type { PortfolioCopy, TimelineItem } from '../types/portfolio'
import { SectionHeader } from './SectionHeader'

interface AboutAndStackSectionProps {
  copy: PortfolioCopy['about']
}

const TIMELINE_ICONS: Record<TimelineItem['type'], typeof Briefcase> = {
  work: Briefcase,
  mentor: Users,
  education: GraduationCap,
}

export function AboutAndStackSection({ copy }: AboutAndStackSectionProps) {
  return (
    <section id="about" className="relative bg-[#141414] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number={copy.number}
          title={copy.title}
          watermark={copy.watermark}
        />

        {/* Bio + Motto */}
        <div className="mb-14 grid gap-6 lg:grid-cols-12">
          <div className="rounded-md border border-white/[0.06] bg-[#191919] p-7 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {copy.introTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
              {copy.introBody}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-md border border-[#F25C19]/30 bg-gradient-to-br from-[#F25C19]/15 via-[#1B1B1B] to-[#191919] p-7 sm:p-8 lg:col-span-5">
            <div>
              <Quote className="h-8 w-8 text-[#F25C19]" />
              <p className="mt-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F25C19]">
                {copy.mottoLabel}
              </p>
              <blockquote className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-white">
                {copy.motto}
              </blockquote>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-[#F25C19]" />
              <span>Toshkent, O&apos;zbekiston</span>
            </div>
          </div>
        </div>

        {/* Career Timeline + Technical Stack */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
              {copy.timelineHeading}
            </h3>

            <div className="space-y-5">
              {copy.timeline.map((item) => {
                const Icon = TIMELINE_ICONS[item.type]
                return (
                  <div
                    key={item.id}
                    className="rounded-md border border-white/[0.06] bg-[#1A1A1A] p-6 transition-colors hover:border-[#F25C19]/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#232323] text-[#F25C19]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <h4 className="text-base font-bold text-white">{item.role}</h4>
                          <p className="text-xs font-medium text-neutral-400">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <span className="rounded bg-[#242424] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#F25C19]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-neutral-400">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded bg-[#141414] px-2.5 py-1 font-mono text-[10px] text-neutral-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
              {copy.stackHeading}
            </h3>

            <div className="space-y-5">
              {copy.techGroups.map((group) => (
                <div
                  key={group.category}
                  className="rounded-md border border-white/[0.06] bg-[#1A1A1A] p-6"
                >
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F25C19]">
                    {group.category}
                  </h4>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/[0.07] bg-[#222222] px-3 py-1.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-[#F25C19]/50 hover:text-white"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
