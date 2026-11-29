import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import CompanySubNav from '../components/UI/CompanySubNav';
import SectionHeader from '../components/UI/SectionHeader';
import EditorialLink from '../components/UI/EditorialLink';
import { serviceCategoriesData, softwareToolsData } from '../data/services';
import { companyData } from '../data/company';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Services: React.FC = () => {
  useDocumentMeta({
    title: `Engineering Design, Piping & Instrumentation Services — ${companyData.shortName} | ${profileData.name}`,
    description:
      'Engineering design and documentation services covering process diagrams, piping and instrumentation, plant layouts, 2D and 3D engineering design, design reviews and project documentation.',
    canonicalPath: '/services',
  });

  return (
    <PageTransition>
      <CompanySubNav />

      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Service Capabilities"
            title="Engineering Design, Piping & Instrumentation Services"
            lead="Engineering design and documentation services covering process diagrams, piping and instrumentation, plant layouts, 2D and 3D engineering design, design reviews and project documentation."
          />
        </div>
      </section>

      {/* Organized Service Categories */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-16">
          {serviceCategoriesData.map((category) => (
            <div
              key={category.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border-b border-hairline pb-14 last:border-b-0 last:pb-0"
            >
              <div className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-28">
                <span className="font-mono text-xs text-accent font-medium">{category.index}</span>
                <h2 className="font-serif text-2xl sm:text-[1.75rem] font-normal text-ink">
                  {category.title}
                </h2>
                <p className="text-sm leading-[1.65] text-slateInk">{category.subtitle}</p>
              </div>

              <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
                {category.services.map((service) => (
                  <div key={service.name} className="py-6 space-y-2">
                    <h3 className="font-serif text-xl font-normal text-ink">{service.name}</h3>
                    <p className="text-[15px] leading-[1.7] text-slateInk">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technologies & Engineering Software */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="04"
            eyebrow="Software Environment"
            title="Technologies & Engineering Software"
            lead="Software tools used by our company engineering team across drafting, process diagrams, 3D design, and simulation workflows."
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {softwareToolsData.map((tool) => (
              <div
                key={tool.name}
                className="border border-hairline bg-surface rounded-lg p-6 space-y-2.5"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                  {tool.category}
                </span>
                <h3 className="font-serif text-xl font-normal text-ink">{tool.name}</h3>
                <p className="text-sm leading-[1.65] text-slateInk">{tool.role}</p>
              </div>
            ))}
          </div>

          <p className="text-xs font-mono text-warmGrey leading-relaxed border-t border-hairline pt-5 max-w-3xl">
            Note: Software names listed above reflect working company proficiency in standard project deliverable formats and do not imply official partner, authorized reseller, or vendor-certified implementation status.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-6">
            <EditorialLink to="/contact?topic=Engineering+Services" variant="primary">
              Discuss Engineering Services
            </EditorialLink>
            <EditorialLink to="/technology" variant="secondary">
              Explore Innovation &amp; Technology
            </EditorialLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Services;
