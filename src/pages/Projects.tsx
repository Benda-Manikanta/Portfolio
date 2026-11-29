import React from 'react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import ProjectShowcase from '../components/UI/ProjectShowcase';
import EditorialLink from '../components/UI/EditorialLink';
import { projectsData, projectFramework } from '../data/projects';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Projects: React.FC = () => {
  const githubProfile = profileData.socialProfiles.find((s) => s.id === 'github');

  useDocumentMeta({
    title: `Projects — ${profileData.name}`,
    description:
      'Expandable showcase reserved for confirmed projects covering project overview, scope, engineering disciplines, tools, approach, and verified deliverables.',
    canonicalPath: '/projects',
  });

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Projects"
            title="Selected work and structured case documentation."
            lead="An expandable showcase built for confirmed initiatives—capturing context, role, objectives, execution approach, and verified outcomes."
          />
        </div>
      </section>

      {/* Expandable Project Showcase or Confirmed-Only State */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-10">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-accent font-medium">01</span>
              <h2 className="eyebrow-label text-ink">Confirmed Projects</h2>
            </div>
            <span className="font-mono text-[11px] text-warmGrey">
              {projectsData.length > 0
                ? `${projectsData.length} Case${projectsData.length === 1 ? '' : 's'}`
                : 'Publishing Selectively'}
            </span>
          </div>

          {projectsData.length > 0 ? (
            <ProjectShowcase projects={projectsData} />
          ) : (
            <div className="border border-hairline bg-surface rounded-lg p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="eyebrow-label text-accent">Documentation Status</p>
                <h3 className="font-serif text-2xl font-normal text-ink">
                  Confirmed projects only
                </h3>
              </div>

              <div className="lg:col-span-8 space-y-5 max-w-proseEditorial">
                <p className="text-[15.5px] leading-[1.7] text-slateInk">
                  This showcase is reserved strictly for confirmed projects cleared for public sharing. Detailed case write-ups covering role, objectives, approach, and verified outcomes will appear here as work is approved for publication.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-1">
                  {githubProfile && (
                    <EditorialLink href={githubProfile.href} external variant="secondary">
                      Browse public GitHub
                    </EditorialLink>
                  )}
                  <EditorialLink to="/contact" variant="inline">
                    Request relevant context
                  </EditorialLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Reusable Case Structure Reference */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Case Structure"
            title="How each documented initiative is framed"
            lead="Every case entry in this showcase documents four transparent dimensions without inflated claims."
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {projectFramework.map((step) => (
              <div
                key={step.index}
                className="border border-hairline bg-surface rounded-lg p-6 space-y-2.5"
              >
                <span className="font-mono text-xs text-accent font-medium">{step.index}</span>
                <h3 className="font-serif text-xl font-normal text-ink">{step.field}</h3>
                <p className="text-sm leading-[1.65] text-slateInk">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
