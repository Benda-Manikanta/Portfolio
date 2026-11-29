import React from 'react';
import { MapPin } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import { profileData } from '../data/profile';
import { educationData } from '../data/education';

const About: React.FC = () => {
  const { about } = profileData;
  const education = educationData[0];

  return (
    <PageTransition>
      {/* Intro & Identity Plate */}
      <section className="pt-12 pb-20 sm:pt-20 sm:pb-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-7 space-y-8">
              <SectionHeader
                eyebrow={about.eyebrow}
                title={about.title}
                lead={about.lead}
              />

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
              </div>
            </div>

            {/* Editorial Portrait / Architectural Identity Plate */}
            <div className="lg:col-span-5">
              <div className="border border-hairline bg-surface rounded-lg overflow-hidden">
                {profileData.portraitImage ? (
                  <div className="aspect-[4/5] bg-subtle">
                    <img
                      src={profileData.portraitImage}
                      alt={profileData.portraitAlt || profileData.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/5] p-8 sm:p-10 flex flex-col justify-between bg-subtle/40">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-warmGrey uppercase tracking-[0.12em]">
                        Identity Plate
                      </span>
                      <span className="font-mono text-xs text-warmGrey">
                        {profileData.coordinates}
                      </span>
                    </div>

                    <div className="my-auto py-8 border-y border-hairline space-y-4">
                      <div className="font-serif text-6xl sm:text-7xl tracking-tight text-ink font-normal">
                        {profileData.monogram}
                      </div>
                      <div className="space-y-1">
                        <p className="font-serif text-2xl text-ink">{profileData.name}</p>
                        <p className="text-sm text-slateInk leading-relaxed">
                          {profileData.headline}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-xs text-warmGrey font-mono">
                      <p className="inline-flex items-center gap-1.5 text-ink">
                        <MapPin size={12} strokeWidth={1.75} />
                        {profileData.location}
                      </p>
                      {education && (
                        <p>
                          {education.institution} · {education.degree}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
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
