import type { ReactNode } from 'react'

interface SectionHeaderProps {
  number: string
  title: string
  watermark: string
  action?: ReactNode
}

export function SectionHeader({ number, title, watermark, action }: SectionHeaderProps) {
  return (
    <div className="relative mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-0 select-none text-6xl font-extrabold tracking-tight text-white/[0.03] sm:text-8xl"
        >
          {watermark}
        </span>
        <div className="relative z-10">
          <span className="mb-2 block font-mono text-xs font-semibold tracking-[0.22em] text-[#F25C19]">
            {number}
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            {title}
          </h2>
        </div>
      </div>

      {action ? <div className="relative z-10 shrink-0">{action}</div> : null}
    </div>
  )
}
