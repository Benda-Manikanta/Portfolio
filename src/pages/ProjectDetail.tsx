import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import EditorialLink from '../components/UI/EditorialLink';
import { projectsData } from '../data/projects';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <PageTransition>
        <section className="py-24 sm:py-32">
          <div className="editorial-container max-w-2xl space-y-6">
            <p className="eyebrow-label">Projects</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
              Project record not found
            </h1>
            <p className="text-base text-slateInk leading-relaxed">
              The project you requested is either private or has not been published yet.
            </p>
            <EditorialLink to="/projects" variant="secondary">
              Return to Projects
            </EditorialLink>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <article className="pt-10 pb-24 sm:pt-16">
        <div className="editorial-container space-y-14">
          {/* Back link */}
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-warmGrey hover:text-ink transition-colors"
            >
              <ArrowLeft size={15} strokeWidth={1.75} />
              <span>All Projects</span>
            </Link>
          </div>

          {/* Header */}
          <header className="space-y-6 border-b border-hairline pb-12">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-warmGrey">
              <span className="text-accent">{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
              {project.organization && (
                <>
                  <span>·</span>
                  <span>{project.organization}</span>
                </>
              )}
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] font-normal text-ink max-w-3xl">
              {project.title}
            </h1>

            <p className="text-lg text-slateInk leading-[1.7] max-w-2xl">{project.summary}</p>
          </header>

          {/* Body Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <section className="space-y-3">
                <h2 className="eyebrow-label">Description</h2>
                <p className="text-base sm:text-[17px] leading-[1.75] text-slateInk">
                  {project.description}
                </p>
              </section>

              {project.objectives.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Objectives</h2>
                  <ul className="space-y-2.5">
                    {project.objectives.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-slateInk leading-[1.7]">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.approach.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Approach</h2>
                  <ul className="space-y-2.5">
                    {project.approach.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-slateInk leading-[1.7]">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-hairlineStrong shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.outcomes.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Outcomes</h2>
                  <ul className="space-y-2.5">
                    {project.outcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-base text-ink leading-[1.7]">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.images && project.images.length > 0 && (
                <section className="space-y-4 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Visuals</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {project.images.map((img, i) => (
                      <figure key={i} className="border border-hairline rounded-lg overflow-hidden bg-surface">
                        <div className="aspect-[16/10] bg-subtle">
                          <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                        </div>
                        {img.caption && (
                          <figcaption className="px-4 py-2.5 text-xs text-warmGrey border-t border-hairline">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="border border-hairline bg-surface rounded-lg p-6 space-y-5 lg:sticky lg:top-28">
                <div className="space-y-1">
                  <p className="eyebrow-label">My Role</p>
                  <p className="text-sm font-medium text-ink">{project.role}</p>
                </div>

                {project.organization && (
                  <div className="pt-4 border-t border-hairline space-y-1">
                    <p className="eyebrow-label">Organization</p>
                    <p className="text-sm text-slateInk">{project.organization}</p>
                  </div>
                )}

                <div className="pt-4 border-t border-hairline space-y-1">
                  <p className="eyebrow-label">Timeframe</p>
                  <p className="text-sm font-mono text-slateInk">{project.year}</p>
                </div>

                {project.externalLinks && project.externalLinks.length > 0 && (
                  <div className="pt-4 border-t border-hairline space-y-2.5">
                    <p className="eyebrow-label">External Links</p>
                    <div className="flex flex-col gap-2">
                      {project.externalLinks.map((ext) => (
                        <a
                          key={ext.url}
                          href={ext.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-between px-3 py-2 border border-hairline rounded text-sm text-ink hover:border-accent hover:text-accent transition-colors"
                        >
                          <span>{ext.label}</span>
                          <ArrowUpRight size={14} strokeWidth={1.75} />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </article>
    </PageTransition>
  );
};

export default ProjectDetail;
