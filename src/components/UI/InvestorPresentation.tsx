import React from 'react';
import SectionHeader from './SectionHeader';
import EditorialLink from './EditorialLink';
import { companyData } from '../../data/company';

interface InvestorPresentationProps {
  indexLabel?: string;
}

const InvestorPresentation: React.FC<InvestorPresentationProps> = ({ indexLabel }) => {
  const { investorThesis } = companyData;

  return (
    <section className="border-t border-hairline py-20 sm:py-24 bg-surface/60">
      <div className="editorial-container space-y-12">
        <SectionHeader
          index={indexLabel}
          eyebrow={investorThesis.eyebrow}
          title={investorThesis.heading}
          lead={investorThesis.lead}
          as="h2"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {investorThesis.pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="border border-hairline bg-surface rounded-lg p-7 space-y-2.5"
            >
              <span className="font-mono text-xs text-accent font-medium">{pillar.index}</span>
              <h3 className="font-serif text-xl font-normal text-ink">{pillar.title}</h3>
              <p className="text-sm sm:text-[15px] leading-[1.7] text-slateInk">{pillar.detail}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <EditorialLink to="/contact?topic=Investor+Enquiry" variant="primary">
            Investor &amp; Strategic Partnerships Enquiry
          </EditorialLink>
          <EditorialLink to="/contact?topic=EPC+Partnership" variant="secondary">
            EPC Partnership Enquiry
          </EditorialLink>
          <EditorialLink to="/roadmap" variant="inline">
            Review Five-Year Roadmap
          </EditorialLink>
        </div>
      </div>
    </section>
  );
};

export default InvestorPresentation;
