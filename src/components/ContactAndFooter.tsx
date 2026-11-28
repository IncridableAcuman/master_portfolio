import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, MapPin, Send } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolioData'
import type { PortfolioCopy } from '../types/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { SectionHeader } from './SectionHeader'

interface ContactAndFooterProps {
  contactCopy: PortfolioCopy['contact']
  footerCopy: PortfolioCopy['footer']
  topicIndex: number
  onChangeTopicIndex: (index: number) => void
}

export function ContactAndFooter({
  contactCopy,
  footerCopy,
  topicIndex,
  onChangeTopicIndex,
}: ContactAndFooterProps) {
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim() || !contact.trim() || !message.trim()) return
    setSubmitted(true)
  }

  const handleReset = () => {
    setName('')
    setContact('')
    setMessage('')
    setSubmitted(false)
  }

  return (
    <>
      <section
        id="contact"
        className="relative border-t border-white/[0.05] bg-[#161616] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeader
            number={contactCopy.number}
            title={contactCopy.title}
            watermark={contactCopy.watermark}
          />

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Info & Direct Links */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                  {contactCopy.heading}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-400 sm:text-base">
                  {contactCopy.description}
                </p>

                <div className="mt-8">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    {contactCopy.directChannels}
                  </p>

                  <div className="mt-4 space-y-3">
                    <a
                      href={SOCIAL_LINKS.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-md border border-white/[0.06] bg-[#1C1C1C] px-4 py-3.5 transition-colors hover:border-[#F25C19]/50"
                    >
                      <div className="flex items-center gap-3">
                        <GitHubIcon className="h-5 w-5 text-[#F25C19]" />
                        <div>
                          <div className="text-sm font-bold text-white">GitHub</div>
                          <div className="font-mono text-xs text-neutral-400">
                            github.com/IncridableAcuman
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-[#F25C19]" />
                    </a>

                    <a
                      href={SOCIAL_LINKS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-md border border-white/[0.06] bg-[#1C1C1C] px-4 py-3.5 transition-colors hover:border-[#F25C19]/50"
                    >
                      <div className="flex items-center gap-3">
                        <LinkedInIcon className="h-5 w-5 text-[#F25C19]" />
                        <div>
                          <div className="text-sm font-bold text-white">LinkedIn</div>
                          <div className="font-mono text-xs text-neutral-400">
                            in/izzatbek-abdusharipov
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-neutral-500 transition-colors group-hover:text-[#F25C19]" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2 text-xs text-neutral-400">
                <MapPin className="h-4 w-4 text-[#F25C19]" />
                <span className="font-semibold text-neutral-300">
                  {contactCopy.locationLabel}:
                </span>
                <span>{contactCopy.locationValue}</span>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="rounded-md border border-white/[0.07] bg-[#1B1B1B] p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F25C19]/15 text-[#F25C19]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h4 className="mt-5 text-xl font-bold text-white">
                    {contactCopy.form.successTitle}
                  </h4>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                    {contactCopy.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-md border border-white/15 bg-[#232323] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[#F25C19] cursor-pointer"
                  >
                    {contactCopy.form.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
                      >
                        {contactCopy.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={contactCopy.form.namePlaceholder}
                        className="w-full rounded-md border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#F25C19] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-channel"
                        className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
                      >
                        {contactCopy.form.contactLabel}
                      </label>
                      <input
                        id="contact-channel"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={contactCopy.form.contactPlaceholder}
                        className="w-full rounded-md border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#F25C19] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400">
                      {contactCopy.form.topicLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {contactCopy.form.topics.map((item, idx) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => onChangeTopicIndex(idx)}
                          className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            topicIndex === idx
                              ? 'bg-[#F25C19] text-white'
                              : 'border border-white/10 bg-[#141414] text-neutral-400 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-xs font-bold uppercase tracking-wider text-neutral-400"
                    >
                      {contactCopy.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={contactCopy.form.messagePlaceholder}
                      className="w-full resize-none rounded-md border border-white/10 bg-[#141414] px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:border-[#F25C19] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F25C19] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-[#F25C19]/20 transition-all hover:bg-[#ff6e2e] active:scale-[0.99] cursor-pointer sm:w-auto"
                  >
                    <span>{contactCopy.form.submitLabel}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.06] bg-[#111111] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-xs text-neutral-500 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-white">
              Izzatbek<span className="text-[#F25C19]">.</span>
            </span>
            <span>© {new Date().getFullYear()} {footerCopy.rights}</span>
          </div>
          <p>{footerCopy.builtWith}</p>
        </div>
      </footer>
    </>
  )
}
