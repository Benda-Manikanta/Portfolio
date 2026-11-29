import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import CompanySubNav from '../components/UI/CompanySubNav';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import InvestorPresentation from '../components/UI/InvestorPresentation';
import { companyData } from '../data/company';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';

const Company: React.FC = () => {
  useDocumentMeta({
    title: `${companyData.legalName} — ${profileData.name}`,
    description: companyData.overview.lead,
    canonicalPath: '/company',
  });

  return (
    <PageTransition>
      <CompanySubNav />

      {/* A. Company Overview */}
      <section className="pt-12 pb-20 sm:pt-16 sm:pb-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-8 space-y-8">
              <SectionHeader
                eyebrow={`${companyData.overview.eyebrow} · ${companyData.positioning}`}
                title={companyData.overview.title}
                lead={companyData.overview.lead}
              />

              <div className="space-y-5 max-w-proseEditorial">
                {companyData.overview.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-base sm:text-[17px] leading-[1.75] text-slateInk">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border-t border-hairline pt-6 space-y-3 max-w-proseEditorial">
                <p className="eyebrow-label text-accent">Quality &amp; Delivery Approach</p>
                <ul className="space-y-2.5">
                  {companyData.overview.qualityApproach.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.65] text-slateInk"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Company Dossier Card */}
            <aside className="lg:col-span-4 border border-hairline bg-surface rounded-lg p-7 space-y-5 lg:sticky lg:top-28">
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="eyebrow-label">Entity Summary</span>
                <span className="inline-flex items-center px-2 py-0.5 rounded border border-accent/30 bg-accent-soft font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                  Active
                </span>
              </div>

              <div className="space-y-1">
                <p className="font-serif text-xl text-ink">{companyData.legalName}</p>
                <p className="text-sm font-medium text-accent">{companyData.positioning}</p>
                <p className="text-xs font-mono text-warmGrey pt-1">
                  Co-Founder: {profileData.name}
                </p>
              </div>

              <div className="pt-3 border-t border-hairline space-y-1">
                <p className="eyebrow-label">Headquarters</p>
                <p className="text-sm text-ink">{companyData.headquarters}</p>
              </div>

              <div className="pt-3 border-t border-hairline space-y-1">
                <p className="eyebrow-label">Company Website</p>
                <a
                  href={companyData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
                >
                  <span>{companyData.website}</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              </div>

              <div className="pt-3 border-t border-hairline space-y-1">
                <p className="eyebrow-label">Company Email</p>
                <a
                  href={`mailto:${companyData.email}`}
                  className="text-sm text-slateInk hover:text-accent transition-colors break-words"
                >
                  {companyData.email}
                </a>
              </div>

              <div className="pt-4 border-t border-hairline flex flex-col gap-2.5">
                <EditorialLink to="/services" variant="primary" className="w-full justify-between">
                  Explore Service Capabilities
                </EditorialLink>
                <EditorialLink to="/technology" variant="secondary" className="w-full justify-between">
                  Innovation &amp; Technology
                </EditorialLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* B. Mission & Vision */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="01"
            eyebrow="Direction"
            title="Mission & Long-Term Vision"
            as="h2"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-hairline bg-surface rounded-lg p-7 sm:p-8 space-y-4">
              <span className="eyebrow-label text-accent">{companyData.mission.label}</span>
              <p className="font-serif text-xl sm:text-2xl leading-[1.35] text-ink">
                {companyData.mission.statement}
              </p>
              <p className="text-xs font-mono text-warmGrey pt-2 border-t border-hairline">
                {companyData.mission.note}
              </p>
            </div>

            <div className="border border-hairline bg-surface rounded-lg p-7 sm:p-8 space-y-4">
              <span className="eyebrow-label text-accent">{companyData.vision.label}</span>
              <p className="font-serif text-xl sm:text-2xl leading-[1.35] text-ink">
                {companyData.vision.statement}
              </p>
              <p className="text-xs font-mono text-warmGrey pt-2 border-t border-hairline">
                {companyData.vision.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* D. Industries Served */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Sectors"
            title="Industries Served"
            lead="Industrial sectors where our engineering design, piping, layout, and documentation capabilities apply."
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {companyData.industries.map((industry) => (
              <article
                key={industry.id}
                className="border border-hairline bg-surface rounded-lg p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-normal text-ink">{industry.name}</h3>
                  <p className="text-sm leading-[1.65] text-slateInk">{industry.context}</p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-hairline">
                  {industry.typicalWork.map((work, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-warmGrey leading-relaxed">
                      <span className="mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                      <span>{work}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Business Model & Engagement Offerings */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-14">
          <div className="space-y-10">
            <SectionHeader
              index="03"
              eyebrow="Business Model"
              title="Offerings & Engagement Models"
              lead="How PORT AI ENGINEERS PRIVATE LIMITED structures value creation and works with clients and partners."
              as="h2"
            />

            <div className="divide-y divide-hairline border-y border-hairline">
              {companyData.offerings.map((offering) => (
                <div
                  key={offering.index}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <span className="md:col-span-2 font-mono text-xs text-accent font-medium pt-1">
                    {offering.index}
                  </span>
                  <h3 className="md:col-span-4 font-serif text-xl font-normal text-ink">
                    {offering.title}
                  </h3>
                  <p className="md:col-span-6 text-[15px] leading-[1.7] text-slateInk">
                    {offering.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="eyebrow-label text-ink">Engagement Formats</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {companyData.engagementModels.map((model) => (
                <div
                  key={model.title}
                  className="border border-hairline bg-surface rounded-lg p-6 space-y-2"
                >
                  <h4 className="font-serif text-lg text-ink font-normal">{model.title}</h4>
                  <p className="text-sm leading-[1.65] text-slateInk">{model.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* G. Verified Certifications & Recognition */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="04"
            eyebrow="Credentials"
            title="Verified Certifications & Recognition"
            lead="Only credentials corroborated by published company documentation are displayed here."
            as="h2"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {companyData.certifications.map((cert) => (
              <article
                key={cert.id}
                className="border border-hairline bg-surface rounded-lg p-7 sm:p-8 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-accent/30 bg-accent-soft font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                      <CheckCircle2 size={12} />
                      <span>{cert.status}</span>
                    </span>
                    {cert.code && (
                      <span className="font-mono text-xs text-warmGrey">{cert.code}</span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-serif text-2xl font-normal text-ink">{cert.name}</h3>
                    <p className="text-xs font-mono text-warmGrey">{cert.issuer}</p>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-[1.7] text-slateInk">
                    {cert.scopeSummary}
                  </p>

                  {(cert.issuedDate || cert.validUntil) && (
                    <div className="grid grid-cols-2 gap-4 pt-3 border-t border-hairline text-xs">
                      {cert.issuedDate && (
                        <div>
                          <span className="eyebrow-label block">Issued</span>
                          <span className="font-mono text-ink mt-0.5 block">
                            {cert.issuedDate}
                          </span>
                        </div>
                      )}
                      {cert.validUntil && (
                        <div>
                          <span className="eyebrow-label block">Valid Until</span>
                          <span className="font-mono text-ink mt-0.5 block">
                            {cert.validUntil}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-hairline flex flex-wrap items-center gap-5 text-sm">
                  {cert.verificationSource && (
                    <a
                      href={cert.verificationSource}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors underline decoration-hairlineStrong underline-offset-4"
                    >
                      <span>View company verification page</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {cert.documentUrl && (
                    <a
                      href={cert.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slateInk hover:text-accent transition-colors"
                    >
                      <FileText size={14} />
                      <span>Certificate Document</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Investor & Business Partner Presentation */}
      <InvestorPresentation indexLabel="05" />
    </PageTransition>
  );
};

export default Company;
