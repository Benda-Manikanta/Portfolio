import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import CompanySubNav from '../components/UI/CompanySubNav';
import SectionHeader from '../components/UI/SectionHeader';
import InvestorPresentation from '../components/UI/InvestorPresentation';
import { companyRoadmapData, strategicDirectionsSummary } from '../data/roadmap';
import { companyData } from '../data/company';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Roadmap: React.FC = () => {
  useDocumentMeta({
    title: `Five-Year Roadmap — ${companyData.shortName} | ${profileData.name}`,
    description:
      'Proposed five-year strategic roadmap for PORT AI ENGINEERS PRIVATE LIMITED—strengthening engineering foundations, EPC partnerships, and technology-enabled workflows.',
    canonicalPath: '/roadmap',
  });

  return (
    <PageTransition>
      <CompanySubNav />

      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="editorial-container space-y-8">
          <SectionHeader
            eyebrow={`Strategic Direction · ${companyData.shortName}`}
            title="Where We Are Going — Our Five-Year Vision"
            lead="A phased strategic roadmap outlining how PORT AI ENGINEERS PRIVATE LIMITED intends to grow engineering capabilities, EPC partnerships, and technology-enabled delivery over five stages."
          />

          <div className="border border-hairline bg-surface rounded-md px-5 py-4 max-w-3xl">
            <p className="text-xs font-mono text-warmGrey leading-relaxed">
              Roadmap Disclaimer: The stages below outline our proposed strategic direction and planned areas of focus. They represent organizational intent rather than achieved milestones, fixed timelines, or guaranteed commercial outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Strategic Pillars Strip */}
      <section className="border-t border-hairline py-12 bg-surface/60">
        <div className="editorial-container space-y-5">
          <p className="eyebrow-label text-ink">Confirmed Strategic Directions</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {strategicDirectionsSummary.map((direction, idx) => (
              <div
                key={direction}
                className="border border-hairline bg-surface rounded-md p-4 space-y-1.5"
              >
                <span className="font-mono text-xs text-accent">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm font-medium text-ink leading-snug">{direction}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five-Stage Strategic Roadmap */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">01</span>
              <h2 className="eyebrow-label text-ink">Five-Year Strategic Phases</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              Planned focus · Proposed trajectory
            </span>
          </div>

          <div className="divide-y divide-hairline">
            {companyRoadmapData.map((stage) => (
              <article
                key={stage.year}
                className="py-9 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8"
              >
                <div className="md:col-span-4 space-y-2">
                  <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent font-medium block">
                    {stage.year}
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded border border-hairline bg-surface font-mono text-[10px] uppercase tracking-[0.08em] text-warmGrey">
                    {stage.statusLabel}
                  </span>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <h3 className="font-serif text-2xl font-normal text-ink">{stage.phaseTitle}</h3>
                  <ul className="space-y-2.5">
                    {stage.focusAreas.map((point, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[15px] leading-[1.7] text-slateInk"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <InvestorPresentation indexLabel="02" />
    </PageTransition>
  );
};

export default Roadmap;
