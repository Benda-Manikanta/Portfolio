import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import { profileData } from '../data/profile';
import { educationData } from '../data/education';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const About: React.FC = () => {
  const { about } = profileData;
  const education = educationData[0];
  const [expandedTheme, setExpandedTheme] = useState<string | null>(
    about.beyondWork.themes[0]?.id ?? null
  );

  useDocumentMeta({
    title: `About — ${profileData.name} (${profileData.designation})`,
    description: about.lead,
    canonicalPath: '/about',
  });

  const toggleThemeItem = (id: string) => {
    setExpandedTheme((prev) => (prev === id ? null : id));
  };

  return (
    <PageTransition>
      {/* Intro & Who I Am */}
      <section className="pt-12 pb-20 sm:pt-20 sm:pb-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-8 space-y-8">
              <SectionHeader
                eyebrow={about.eyebrow}
                title={about.title}
                lead={about.lead}
              />

              <div className="border-l-2 border-accent pl-5 py-1 space-y-2 max-w-proseEditorial">
                <p className="eyebrow-label text-accent">Who I Am</p>
                <p className="text-base sm:text-[17px] leading-[1.75] text-ink">
                  {about.whoIAm}
                </p>
              </div>

              {/* Section Jump Links */}
              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 border-t border-hairline">
                {about.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="pt-4 inline-flex items-center gap-2 text-xs font-mono text-warmGrey hover:text-accent transition-colors"
                  >
                    <span className="text-accent">{section.index}</span>
                    <span>{section.heading}</span>
                  </a>
                ))}
                <a
                  href="#beyond-work"
                  className="pt-4 inline-flex items-center gap-2 text-xs font-mono text-warmGrey hover:text-accent transition-colors"
                >
                  <span className="text-accent">07</span>
                  <span>Beyond Work</span>
                </a>
              </div>
            </div>

            {/* Profile Snapshot Card */}
            <aside className="lg:col-span-4 border border-hairline bg-surface rounded-lg p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="eyebrow-label">Snapshot</span>
                <span className="font-mono text-xs text-warmGrey">{profileData.location}</span>
              </div>

              <div className="space-y-1">
                <p className="font-serif text-2xl text-ink">{profileData.name}</p>
                <p className="text-sm text-slateInk leading-relaxed">{profileData.headline}</p>
              </div>

              <div className="pt-3 border-t border-hairline space-y-1">
                <p className="eyebrow-label">Primary Venture</p>
                <p className="text-sm font-medium text-ink">PORT AI ENGINEERS PRIVATE LIMITED</p>
                <p className="text-xs text-warmGrey">Co-Founder</p>
              </div>

              {education && (
                <div className="pt-3 border-t border-hairline space-y-1">
                  <p className="eyebrow-label">Academic Foundation</p>
                  <p className="text-sm text-ink">{education.degree}</p>
                  <p className="text-xs text-slateInk">{education.institution}</p>
                  <p className="text-xs text-warmGrey">
                    {education.university} · {education.graduationYear}
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-hairline flex items-center gap-1.5 text-xs font-mono text-warmGrey">
                <MapPin size={13} strokeWidth={1.75} className="text-accent" />
                <span>{profileData.location}</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Personal Narrative Sections */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container divide-y divide-hairline">
          {about.sections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="py-12 first:pt-0 last:pb-0 scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-xs text-accent font-medium">{section.index}</span>
                <h2 className="font-serif text-2xl sm:text-[1.7rem] font-normal text-ink">
                  {section.heading}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-5 max-w-proseEditorial">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base sm:text-[17px] leading-[1.75] text-slateInk">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-t border-hairline py-20 sm:py-24 bg-surface/60">
        <div className="editorial-container space-y-12">
          <SectionHeader
            index="06"
            eyebrow="Principles"
            title="How I prefer to work"
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {about.principles.map((item, idx) => (
              <div
                key={item.title}
                className="border border-hairline bg-surface rounded-lg p-7 space-y-2.5"
              >
                <span className="font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-xl text-ink font-normal">{item.title}</h3>
                <p className="text-sm sm:text-[15px] leading-[1.65] text-slateInk">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond Work — Expandable Personal Section with Outdoor Photograph */}
      <section id="beyond-work" className="border-t border-hairline py-20 sm:py-24 scroll-mt-24">
        <div className="editorial-container space-y-12">
          <SectionHeader
            index="07"
            eyebrow="Personal Perspective"
            title={about.beyondWork.title}
            lead={about.beyondWork.subtitle}
            as="h2"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Outdoor Photograph (Photo 2) */}
            <div className="lg:col-span-6">
              <figure className="border border-hairline bg-surface rounded-lg overflow-hidden shadow-editorial dark:shadow-editorialDark">
                <div className="aspect-[4/3] overflow-hidden bg-subtle">
                  <img
                    src={profileData.personalImage}
                    alt={profileData.personalAlt}
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-hairline text-xs text-warmGrey leading-relaxed">
                  {about.beyondWork.photoCaption}
                </figcaption>
              </figure>
            </div>

            {/* Expandable Themes: Entrepreneurship, Travel, Personal Interests */}
            <div className="lg:col-span-6 border-y border-hairline divide-y divide-hairline">
              {about.beyondWork.themes.map((theme, idx) => {
                const isOpen = expandedTheme === theme.id;
                return (
                  <div key={theme.id} className="py-6">
                    <button
                      type="button"
                      onClick={() => toggleThemeItem(theme.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 text-left group"
                    >
                      <div className="space-y-1.5">
                        <span className="font-mono text-xs text-accent">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="font-serif text-2xl font-normal text-ink group-hover:text-accent transition-colors">
                          {theme.title}
                        </h3>
                        <p className="text-[15px] leading-[1.65] text-slateInk">
                          {theme.summary}
                        </p>
                      </div>
                      <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-surface text-ink group-hover:border-accent group-hover:text-accent transition-colors">
                        <ChevronDown
                          size={15}
                          className={`transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <ul className="pt-4 mt-4 border-t border-hairline space-y-2">
                            {theme.details.map((detail, detailIdx) => (
                              <li
                                key={detailIdx}
                                className="flex items-start gap-2.5 text-sm leading-[1.65] text-warmGrey"
                              >
                                <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-6">
            <EditorialLink to="/experience" variant="primary">
              View experience &amp; education
            </EditorialLink>
            <EditorialLink to="/contact" variant="inline">
              Get in touch
            </EditorialLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
