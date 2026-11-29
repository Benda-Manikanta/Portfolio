import React from 'react';
import { FileText } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import OrganizationBlock from '../components/UI/TimelineItem';
import EditorialLink from '../components/UI/EditorialLink';
import { experienceData, workAreasData } from '../data/experience';
import { educationData } from '../data/education';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Experience: React.FC = () => {
  const linkedinProfile = profileData.socialProfiles.find((s) => s.id === 'linkedin');

  useDocumentMeta({
    title: `Experience & Education — ${profileData.name}`,
    description:
      'Areas of work across business development, business relationships, stakeholder engagement, strategic partnerships, and verified education under Osmania University.',
    canonicalPath: '/experience',
  });

  return (
    <PageTransition>
      {/* Page Intro */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Experience & Education"
            title="Focused on business development, relationships, and building practical work."
            lead="An overview of the responsibilities I take on across business development, stakeholder engagement, and operations—alongside my academic background."
          />
        </div>
      </section>

      {/* Areas of Work & Responsibilities */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">01</span>
              <h2 className="eyebrow-label text-ink">Areas of Work &amp; Responsibilities</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              Core practice focus
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {workAreasData.map((item) => (
              <div
                key={item.id}
                className="border border-hairline bg-surface rounded-lg p-7 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent font-medium">{item.index}</span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {item.responsibilities.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-mono text-warmGrey border border-hairline rounded bg-canvas"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
                  {item.area}
                </h3>
                <p className="text-[15px] leading-[1.7] text-slateInk">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizations & Ventures */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">02</span>
              <h2 className="eyebrow-label text-ink">Organizations &amp; Initiatives</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              Earliest to current · Focus &amp; responsibilities
            </span>
          </div>

          <div>
            {experienceData.map((item, idx) => (
              <OrganizationBlock key={item.id} item={item} index={idx} />
            ))}
          </div>

          {/* Resume readiness / LinkedIn reference */}
          <div className="border border-hairline bg-surface rounded-lg p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="eyebrow-label text-accent">Professional Profile</p>
              <p className="text-sm text-slateInk leading-relaxed">
                {profileData.resumeUrl
                  ? 'Download a PDF summary of my background or explore my full profile on LinkedIn.'
                  : 'Explore my professional background and connect directly on LinkedIn.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {profileData.resumeUrl && (
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-hairlineStrong bg-canvas text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <FileText size={15} strokeWidth={1.75} />
                  <span>Resume (PDF)</span>
                </a>
              )}
              {linkedinProfile && (
                <EditorialLink href={linkedinProfile.href} external variant="secondary">
                  View LinkedIn Profile
                </EditorialLink>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Verified Academic Background */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex items-center gap-3 border-b border-hairline pb-4">
            <span className="font-mono text-xs text-accent font-medium">03</span>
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
                    Graduated {edu.graduationYear}
                  </p>
                  <p className="text-sm text-warmGrey">{edu.location}</p>
                </div>

                <div className="md:col-span-8 space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-accent">{edu.institution}</p>
                    <p className="text-sm text-warmGrey">{edu.university}</p>
                  </div>

                  {edu.notes && edu.notes.length > 0 && (
                    <ul className="space-y-2 pt-1">
                      {edu.notes.map((note, idx) => (
                        <li key={idx} className="text-[15.5px] leading-[1.7] text-slateInk">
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
