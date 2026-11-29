import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import VentureCard from '../components/UI/VentureCard';
import EditorialLink from '../components/UI/EditorialLink';
import { venturesData, ventureThesis } from '../data/ventures';

const Ventures: React.FC = () => {
  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Ventures & Initiatives"
            title="Building businesses grounded in real problems and lasting partnerships."
            lead="A dedicated space for company-building initiatives, commercial ventures, and collaborative business development work."
          />
        </div>
      </section>

      {/* Ventures Grid or Selective Disclosure State */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">01</span>
              <h2 className="eyebrow-label text-ink">Company &amp; Business Initiatives</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              {venturesData.length > 0
                ? `${venturesData.length} Published`
                : 'Selective Disclosure'}
            </span>
          </div>

          {venturesData.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {venturesData.map((venture) => (
                <VentureCard key={venture.id} venture={venture} />
              ))}
            </div>
          ) : (
            <div className="border border-hairline bg-surface rounded-lg p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="eyebrow-label text-accent">Portfolio Status</p>
                <h3 className="font-serif text-2xl font-normal text-ink">
                  Initiatives shared selectively
                </h3>
              </div>

              <div className="lg:col-span-8 space-y-5 max-w-proseEditorial">
                <p className="text-[15.5px] leading-[1.7] text-slateInk">
                  New business initiatives and venture profiles are published here once they reach formal public release or partner disclosure. My active work centers on opportunity research, commercial structuring, and building practical partnerships.
                </p>
                <p className="text-sm leading-[1.7] text-warmGrey">
                  If you are a founder, business owner, or operator looking to explore a joint venture, strategic partnership, or early-stage initiative, I am always glad to connect directly.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-6">
                  <EditorialLink to="/contact" variant="primary">
                    Discuss a collaboration
                  </EditorialLink>
                  <EditorialLink to="/about" variant="inline">
                    Read my background
                  </EditorialLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Operating Thesis */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Approach"
            title="How I evaluate and shape new ventures"
            as="h2"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ventureThesis.map((item) => (
              <div
                key={item.index}
                className="border border-hairline bg-surface rounded-lg p-7 space-y-3"
              >
                <span className="font-mono text-xs text-accent font-medium">{item.index}</span>
                <h3 className="font-serif text-xl font-normal text-ink">{item.title}</h3>
                <p className="text-sm sm:text-[15px] leading-[1.7] text-slateInk">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Ventures;
