export type Language = 'uz' | 'en'

export type ProjectCategory = 'all' | 'backend' | 'fullstack' | 'frontend'

export interface ServiceItem {
  id: string
  icon: 'server' | 'layers' | 'graduation'
  title: string
  description: string
  highlights: string[]
  featured?: boolean
}

export interface StatItem {
  id: string
  icon: 'code' | 'briefcase' | 'users' | 'terminal'
  value: string
  label: string
}

export interface ProjectItem {
  id: string
  repoName: string
  title: string
  category: Exclude<ProjectCategory, 'all'>
  categoryLabel: string
  image: string
  summary: string
  architecture: string[]
  stack: string[]
  githubUrl: string
  starsLabel: string
}

export interface MentoringTrack {
  id: string
  badge: string
  title: string
  duration: string
  level: string
  description: string
  topics: string[]
  outcome: string
}

export interface TimelineItem {
  id: string
  period: string
  role: string
  organization: string
  location: string
  description: string
  tags: string[]
  type: 'work' | 'mentor' | 'education'
}

export interface TechGroup {
  category: string
  items: string[]
}

export interface PortfolioCopy {
  nav: {
    home: string
    services: string
    projects: string
    mentoring: string
    about: string
    cta: string
  }
  hero: {
    eyebrow: string
    firstName: string
    lastName: string
    role: string
    tagline: string
    primaryCta: string
    secondaryCta: string
    scrollHint: string
  }
  services: {
    number: string
    title: string
    watermark: string
    viewAll: string
    items: ServiceItem[]
    stats: StatItem[]
  }
  projects: {
    number: string
    title: string
    watermark: string
    viewGithub: string
    filters: { key: ProjectCategory; label: string }[]
    inspectLabel: string
    repoButton: string
    architectureHeading: string
    stackHeading: string
    items: ProjectItem[]
  }
  mentoring: {
    number: string
    title: string
    watermark: string
    subtitle: string
    applyCta: string
    topicsHeading: string
    outcomeHeading: string
    tracks: MentoringTrack[]
  }
  about: {
    number: string
    title: string
    watermark: string
    introTitle: string
    introBody: string
    mottoLabel: string
    motto: string
    timelineHeading: string
    stackHeading: string
    timeline: TimelineItem[]
    techGroups: TechGroup[]
  }
  contact: {
    number: string
    title: string
    watermark: string
    heading: string
    description: string
    directChannels: string
    locationLabel: string
    locationValue: string
    form: {
      nameLabel: string
      namePlaceholder: string
      contactLabel: string
      contactPlaceholder: string
      topicLabel: string
      topics: string[]
      messageLabel: string
      messagePlaceholder: string
      submitLabel: string
      successTitle: string
      successBody: string
      resetLabel: string
    }
  }
  footer: {
    rights: string
    builtWith: string
  }
}
