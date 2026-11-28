import { useEffect, useState } from 'react'
import { ArrowUpRight, CheckCircle2, ExternalLink, FolderGit2, X } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolioData'
import type { PortfolioCopy, ProjectCategory, ProjectItem } from '../types/portfolio'
import { SectionHeader } from './SectionHeader'

interface ProjectsSectionProps {
  copy: PortfolioCopy['projects']
}

export function ProjectsSection({ copy }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    filter === 'all'
      ? copy.items
      : copy.items.filter((project) => project.category === filter)

  useEffect(() => {
    if (!selectedProject) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  return (
    <section id="projects" className="relative bg-[#141414] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          number={copy.number}
          title={copy.title}
          watermark={copy.watermark}
          action={
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-[#1C1C1C] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-neutral-300 transition-colors hover:border-[#F25C19]/60 hover:text-white"
            >
              <span>{copy.viewGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#F25C19]" />
            </a>
          }
        />

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {copy.filters.map((item) => {
            const active = filter === item.key
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`rounded-md px-4 py-2 text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  active
                    ? 'bg-[#F25C19] text-white shadow-md shadow-[#F25C19]/20'
                    : 'border border-white/[0.06] bg-[#1A1A1A] text-neutral-400 hover:border-white/15 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* 3-Column Visual Project Showcase Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelectedProject(project)
                }
              }}
              tabIndex={0}
              role="button"
              className="group flex flex-col overflow-hidden rounded-md border border-white/[0.06] bg-[#1A1A1A] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F25C19]/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#F25C19]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#121212]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/25 to-transparent" />

                <span className="absolute left-3.5 top-3.5 rounded bg-[#141414]/85 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F25C19] backdrop-blur-sm">
                  {project.categoryLabel}
                </span>

                <span className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#141414]/80 text-neutral-300 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:bg-[#F25C19] group-hover:text-white group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="mb-2 flex items-center gap-2 font-mono text-[11px] text-neutral-500">
                    <FolderGit2 className="h-3.5 w-3.5 text-[#F25C19]" />
                    <span>{project.repoName}</span>
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#F25C19]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-[#232323] px-2.5 py-1 font-mono text-[10px] font-medium text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-white/10 bg-[#191919] shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#141414]/85 text-neutral-300 transition-colors hover:bg-[#F25C19] hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#121212]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#191919] via-transparent to-transparent" />
            </div>

            <div className="p-6 sm:p-8">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#F25C19]">
                {selectedProject.categoryLabel}
              </span>
              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-extrabold tracking-tight text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                {selectedProject.summary}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">
                  {copy.architectureHeading}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.architecture.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F25C19]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">
                  {copy.stackHeading}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/10 bg-[#222222] px-3 py-1 font-mono text-xs text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex justify-end border-t border-white/10 pt-5">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#F25C19] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#ff6e2e]"
                >
                  <span>{copy.repoButton}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
