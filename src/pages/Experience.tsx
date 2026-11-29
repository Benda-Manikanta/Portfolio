import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import TimelineItem from '../components/UI/TimelineItem';
import EditorialLink from '../components/UI/EditorialLink';
import { experienceData } from '../data/experience';
import { educationData } from '../data/education';

const Experience: React.FC = () => {
  return (
    <PageTransition>
      {/* Page Intro */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Experience & Education"
            title="A steady focus on business development, strategy, and company building."
            lead="An editable overview of my professional experience across business development and independent initiatives, alongside my academic foundation in Computer Science."
          />
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">01</span>
              <h2 className="eyebrow-label text-ink">Professional Timeline</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              Chronological · Most recent first
            </span>
          </div>

          <div>
            {experienceData.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Verified Academic Background */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <div className="flex items-center gap-3 border-b border-hairline pb-4">
            <span className="font-mono text-xs text-accent font-medium">02</span>
            <h2 className="eyebrow-label text-ink">Academic Background</h2>
          </div>

          <div className="divide-y divide-hairline">
            {educationData.map((edu) => (
              <article
                key={edu.id}
                className="py-6 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-ink font-medium">
                    {edu.period}
                  </p>
                  <p className="text-sm text-warmGrey">{edu.location}</p>
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-accent">{edu.institution}</p>
                  </div>

                  {edu.notes && edu.notes.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {edu.notes.map((note, idx) => (
                        <li
                          key={idx}
                          className="text-[15.5px] leading-[1.7] text-slateInk"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="pt-6 border-t border-hairline flex flex-wrap items-center gap-6">
            <EditorialLink to="/ventures" variant="primary">
              Explore ventures
            </EditorialLink>
            <EditorialLink to="/projects" variant="inline">
              View projects
            </EditorialLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Experience;
