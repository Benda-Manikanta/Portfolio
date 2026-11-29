import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import CompanySubNav from '../components/UI/CompanySubNav';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import { technologyInitiativesData } from '../data/technology';
import { companyData } from '../data/company';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Technology: React.FC = () => {
  useDocumentMeta({
    title: `Innovation & Technology — ${companyData.shortName} | ${profileData.name}`,
    description:
      'Company technology initiatives led by PORT AI ENGINEERS PRIVATE LIMITED, including PORT AI COPILOT (MVP / Beta development).',
    canonicalPath: '/technology',
  });

  return (
    <PageTransition>
      <CompanySubNav />

      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="editorial-container space-y-8">
          <SectionHeader
            eyebrow={`Technology Initiatives · ${companyData.shortName}`}
            title="Innovation & Technology"
            lead="Technology product initiatives developed within PORT AI ENGINEERS PRIVATE LIMITED alongside our core engineering services practice."
          />

          <div className="border-l-2 border-accent pl-5 py-1 max-w-proseEditorial">
            <p className="text-sm sm:text-[15px] leading-[1.7] text-slateInk">
              <strong className="text-ink font-medium">Services vs. Product Initiatives:</strong>{' '}
              Our commercial engineering services business delivers P&amp;ID, PFD, 2D/3D design, layout, isometric, and MTO assignments using established industry CAD tools. Separate from client service delivery, we are actively developing internal technology tools to make engineering project information easier to connect and verify.
            </p>
          </div>
        </div>
      </section>

      {/* Initiatives Showcase */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-12">
          {technologyInitiativesData.map((initiative) => (
            <article
              key={initiative.id}
              className="border border-hairlineStrong bg-surface rounded-lg p-7 sm:p-10 space-y-8 shadow-editorial dark:shadow-editorialDark"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center px-2.5 py-1 rounded border border-accent/40 bg-accent-soft font-mono text-[11px] uppercase tracking-[0.08em] text-accent font-medium">
                      {initiative.stage}
                    </span>
                    <span className="font-mono text-xs text-warmGrey">
                      Company Technology Initiative
                    </span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
                    {initiative.name}
                  </h2>

                  <p className="text-base font-medium text-ink leading-relaxed">
                    {initiative.tagline}
                  </p>

                  <p className="text-[15px] leading-[1.7] text-slateInk">
                    {initiative.description}
                  </p>
                </div>

                <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-hairline pt-6 lg:pt-0 lg:pl-8 space-y-5">
                  <div className="space-y-1">
                    <p className="eyebrow-label text-accent">Development Focus Areas</p>
                    <p className="text-xs text-warmGrey">
                      Capabilities currently under active MVP / Beta development and workflow testing
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {initiative.capabilityAreas.map((area, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[15px] leading-[1.65] text-ink"
                      >
                        <span className="font-mono text-xs text-accent mt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-canvas border border-hairline rounded-md p-4 text-xs text-slateInk leading-relaxed">
                    {initiative.disclaimer}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
                <EditorialLink to="/contact?topic=PORT+AI+COPILOT+Early+Access" variant="primary">
                  Request PORT AI COPILOT Early Access
                </EditorialLink>
                <EditorialLink to="/roadmap" variant="inline">
                  See Year 4 Technology-Enabled Growth in Roadmap
                </EditorialLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageTransition>
  );
};

export default Technology;
