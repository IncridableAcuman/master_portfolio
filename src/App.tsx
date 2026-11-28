import { useEffect, useState } from 'react'
import { AboutAndStackSection } from './components/AboutAndStackSection'
import { ContactAndFooter } from './components/ContactAndFooter'
import { HeroSection } from './components/HeroSection'
import { MentoringSection } from './components/MentoringSection'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { ServicesAndStats } from './components/ServicesAndStats'
import { PORTFOLIO_COPY } from './data/portfolioData'
import type { Language } from './types/portfolio'

export function App() {
  const [language, setLanguage] = useState<Language>('uz')
  const [topicIndex, setTopicIndex] = useState(0)

  const copy = PORTFOLIO_COPY[language]

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar
        copy={copy.nav}
        language={language}
        onToggleLanguage={setLanguage}
      />

      <main>
        <HeroSection copy={copy.hero} />
        <ServicesAndStats copy={copy.services} />
        <ProjectsSection copy={copy.projects} />
        <MentoringSection
          copy={copy.mentoring}
          onApplyMentoring={() => setTopicIndex(1)}
        />
        <AboutAndStackSection copy={copy.about} />
        <ContactAndFooter
          contactCopy={copy.contact}
          footerCopy={copy.footer}
          topicIndex={topicIndex}
          onChangeTopicIndex={setTopicIndex}
        />
      </main>
    </div>
  )
}

export default App
