import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Clock, Compass, Sparkles } from 'lucide-react'
import type { PortfolioCopy } from '../types/portfolio'
import { SectionHeader } from './SectionHeader'

interface MentoringSectionProps {
  copy: PortfolioCopy['mentoring']
  onApplyMentoring: () => void
}

export function MentoringSection({ copy, onApplyMentoring }: MentoringSectionProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<string>(
    copy.tracks[0]?.id ?? 'java-backend',
  )

  const activeTrack =
    copy.tracks.find((track) => track.id === selectedTrackId) ?? copy.tracks[0]

  if (!activeTrack) return null

  return (
    <section
      id="mentoring"
      className="relative border-y border-white/[0.05] bg-[#161616] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number={copy.number}
          title={copy.title}
          watermark={copy.watermark}
          action={
            <a
              href="#contact"
              onClick={onApplyMentoring}
              className="inline-flex items-center gap-2 rounded-md bg-[#F25C19] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-[#F25C19]/20 transition-all hover:bg-[#ff6e2e]"
            >
              <span>{copy.applyCta}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          {copy.subtitle}
        </p>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left selector list */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {copy.tracks.map((track) => {
              const isSelected = track.id === activeTrack.id
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setSelectedTrackId(track.id)}
                  className={`rounded-md border p-5 text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'border-[#F25C19] bg-[#F25C19]/10 shadow-lg shadow-[#F25C19]/5'
                      : 'border-white/[0.06] bg-[#1B1B1B] hover:border-white/15 hover:bg-[#1F1F1F]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isSelected
                          ? 'bg-[#F25C19] text-white'
                          : 'bg-[#262626] text-neutral-400'
                      }`}
                    >
                      {track.badge}
                    </span>
                    <span className="font-mono text-[11px] text-neutral-400">
                      {track.level}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold text-white sm:text-lg">
                    {track.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-2 text-xs text-neutral-400">
                    <Clock className="h-3.5 w-3.5 text-[#F25C19]" />
                    <span>{track.duration}</span>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right detail panel */}
          <div className="flex flex-col justify-between rounded-md border border-white/[0.07] bg-[#1A1A1A] p-7 sm:p-9 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded bg-[#F25C19]/15 px-3 py-1 font-mono text-xs font-semibold text-[#F25C19]">
                  <Compass className="h-3.5 w-3.5" />
                  <span>{activeTrack.level}</span>
                </span>
                <span className="font-mono text-xs text-neutral-400">
                  {activeTrack.duration}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white">
                {activeTrack.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                {activeTrack.description}
              </p>

              <div className="mt-7">
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">
                  {copy.topicsHeading}
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeTrack.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 text-sm text-neutral-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F25C19]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 rounded-md border border-[#F25C19]/25 bg-[#141414] p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F25C19]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{copy.outcomeHeading}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                {activeTrack.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
