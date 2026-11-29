import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import { profileData } from '../data/profile';
import { educationData } from '../data/education';

const Home: React.FC = () => {
  const { home } = profileData;
  const primaryEducation = educationData[0];

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-12 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end">
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-5">
                <p className="eyebrow-label">{home.eyebrow}</p>
                <h1 className="font-serif text-[2.45rem] sm:text-5xl lg:text-[3.6rem] leading-[1.07] tracking-[-0.025em] font-normal text-ink">
                  {home.heroHeadline}
                </h1>
                <p className="text-base sm:text-lg lg:text-[1.15rem] leading-[1.7] text-slateInk max-w-2xl">
                  {home.heroSupport}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <EditorialLink to="/projects" variant="primary">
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

            {/* Identity Dossier Column */}
            <aside
              aria-label="Profile Summary"
              className="lg:col-span-4 border border-hairline bg-surface rounded-lg p-6 sm:p-7 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <span className="eyebrow-label">Profile</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-warmGrey">
                  <MapPin size={12} strokeWidth={1.75} />
                  {profileData.location}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="font-serif text-xl text-ink">{profileData.name}</p>
                <p className="text-sm text-slateInk leading-relaxed">{profileData.headline}</p>
              </div>

              {primaryEducation && (
                <div className="pt-2 border-t border-hairline space-y-1">
                  <p className="eyebrow-label">Education</p>
                  <p className="text-sm text-ink">{primaryEducation.degree}</p>
                  <p className="text-xs text-warmGrey">
                    {primaryEducation.institution} · {primaryEducation.period}
                  </p>
                </div>
              )}

              <div className="pt-2 border-t border-hairline flex items-center gap-5 text-sm">
                <a
                  href={profileData.links.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
                <a
                  href={profileData.links.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slateInk hover:text-accent transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              </div>
            </aside>
          </div>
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
                  eyebrow="Practice"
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

      {/* Editorial Pathways */}
      <section className="border-t border-hairline py-20 sm:py-24">
        <div className="editorial-container space-y-12">
          <SectionHeader
            index="02"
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

      {/* Restrained Closing Band */}
      <section className="border-t border-hairline py-20 sm:py-24 bg-surface/60">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="eyebrow-label">Open Dialogue</p>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.2] font-normal text-ink max-w-2xl">
                Always open to conversations around new ventures, strategic partnerships, and thoughtful work.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <EditorialLink to="/contact" variant="primary">
                Get in touch
              </EditorialLink>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
