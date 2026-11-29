import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import NetworkingSection from '../components/UI/NetworkingSection';
import PortfolioLinkBar from '../components/UI/PortfolioLinkBar';
import { profileData } from '../data/profile';
import { companyData } from '../data/company';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Home: React.FC = () => {
  const { home } = profileData;

  useDocumentMeta({
    title: `${profileData.name} — ${profileData.designation}`,
    description: profileData.shareMeta.text,
    canonicalPath: '/',
  });

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-10 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="editorial-container space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-warmGrey">
                  <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.12em]">
                    <MapPin size={12} strokeWidth={1.75} className="text-accent" />
                    {home.eyebrow}
                  </span>
                </div>

                <h1 className="font-serif text-[2.35rem] sm:text-5xl lg:text-[3.35rem] leading-[1.08] tracking-[-0.025em] font-normal text-ink">
                  {home.heroHeadline}
                </h1>

                <p className="text-base sm:text-lg leading-[1.7] text-slateInk max-w-2xl">
                  {home.heroSupport}
                </p>

                <p className="pt-1 font-mono text-xs sm:text-[13px] tracking-[0.04em] text-warmGrey border-l-2 border-accent pl-3.5">
                  {profileData.headline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <EditorialLink to="/company" variant="primary">
                  {home.primaryCta}
                </EditorialLink>
                <EditorialLink to="/about" variant="secondary">
                  {home.secondaryCta}
                </EditorialLink>
                <EditorialLink to="/contact" variant="inline" className="px-2 py-2">
                  {home.tertiaryCta}
                </EditorialLink>
              </div>
            </div>

            {/* Formal Portrait Presentation */}
            <div className="lg:col-span-5">
              <figure className="max-w-md mx-auto lg:max-w-none border border-hairline bg-surface rounded-lg overflow-hidden shadow-editorial dark:shadow-editorialDark">
                <div className="aspect-square overflow-hidden bg-subtle">
                  <img
                    src={profileData.portraitImage}
                    alt={profileData.portraitAlt}
                    className="w-full h-full object-cover object-top"
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-hairline flex items-center justify-between gap-4 bg-surface">
                  <div>
                    <p className="font-serif text-lg text-ink leading-tight">{profileData.name}</p>
                    <p className="text-xs text-warmGrey mt-0.5">
                      Co-Founder — {companyData.legalName}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-warmGrey shrink-0">
                    {profileData.location}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          <PortfolioLinkBar />
        </div>
      </section>

      {/* Core Focus Pillars */}
      <section className="border-t border-hairline py-20 sm:py-24">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeader
                  index="01"
                  eyebrow="Personal Focus"
                  title={home.pillarsHeading}
                  lead={home.pillarsSubheading}
                  as="h2"
                />
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
              {home.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
                >
                  <span className="sm:col-span-2 font-mono text-xs text-accent font-medium pt-1">
                    {pillar.index}
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-[15.5px] leading-[1.7] text-slateInk">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Company Presentation — PORT AI ENGINEERS PRIVATE LIMITED */}
      <section className="border-t border-hairline py-20 sm:py-24 bg-surface/60">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeader
                index="02"
                eyebrow={`Company · ${companyData.positioning}`}
                title={companyData.legalName}
                lead={companyData.overview.lead}
                as="h2"
              />
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <EditorialLink to="/company" variant="primary">
                  Company Overview
                </EditorialLink>
                <a
                  href={companyData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors underline decoration-hairlineStrong underline-offset-4"
                >
                  <span>portaiengineers.com</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border border-hairline bg-surface rounded-lg p-7 sm:p-8 space-y-6">
              <div className="space-y-3">
                <p className="eyebrow-label text-accent">Mission</p>
                <p className="font-serif text-xl leading-[1.4] text-ink">
                  {companyData.mission.statement}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-hairline">
                {companyData.certifications.map((cert) => (
                  <div
                    key={cert.id}
                    className="border border-hairline bg-canvas rounded-md p-4 space-y-1"
                  >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.08em] text-accent">
                      <CheckCircle2 size={12} />
                      <span>{cert.status}</span>
                    </div>
                    <p className="text-sm font-medium text-ink">{cert.name}</p>
                    {cert.code && (
                      <p className="text-xs font-mono text-warmGrey">{cert.code}</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  to="/services"
                  className="group flex items-center justify-between px-4 py-3 rounded-md border border-hairline bg-canvas text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <span>Services</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/technology"
                  className="group flex items-center justify-between px-4 py-3 rounded-md border border-hairline bg-canvas text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <span>Technology</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  to="/roadmap"
                  className="group flex items-center justify-between px-4 py-3 rounded-md border border-hairline bg-canvas text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                >
                  <span>5-Year Roadmap</span>
                  <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Index Pathways */}
      <section className="border-t border-hairline py-20 sm:py-24">
        <div className="editorial-container space-y-12">
          <SectionHeader
            index="03"
            eyebrow="Index"
            title={home.pathwaysHeading}
            as="h2"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {home.pathways.map((item) => (
              <Link
                key={item.index}
                to={item.to}
                className="group flex flex-col justify-between border border-hairline bg-surface rounded-lg p-7 sm:p-8 transition-colors duration-150 hover:border-hairlineStrong"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow-label">{item.label}</span>
                    <span className="font-mono text-xs text-warmGrey group-hover:text-accent transition-colors">
                      {item.index}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-normal text-ink group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-slateInk">{item.description}</p>
                </div>

                <div className="mt-8 pt-4 border-t border-hairline inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-accent transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Professional Networking Section */}
      <NetworkingSection indexLabel="04" />
    </PageTransition>
  );
};

export default Home;
