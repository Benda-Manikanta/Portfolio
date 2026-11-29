import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import EditorialLink from '../components/UI/EditorialLink';
import { projectsData } from '../data/projects';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const ProjectDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((item) => item.slug === slug);

  useDocumentMeta({
    title: project ? `${project.title} — ${profileData.name}` : `Projects — ${profileData.name}`,
    description: project ? project.summary : 'Confirmed project documentation.',
    canonicalPath: slug ? `/projects/${slug}` : '/projects',
  });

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
              The project you requested is private or has not been cleared for public publication.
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
          <div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm text-warmGrey hover:text-ink transition-colors"
            >
              <ArrowLeft size={15} strokeWidth={1.75} />
              <span>All Projects</span>
            </Link>
          </div>

          <header className="space-y-6 border-b border-hairline pb-12">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-warmGrey">
              <span className="text-accent">{project.industry}</span>
              <span>·</span>
              <span>{project.category}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl leading-[1.1] tracking-[-0.02em] font-normal text-ink max-w-3xl">
              {project.title}
            </h1>

            <p className="text-lg text-slateInk leading-[1.7] max-w-2xl">{project.summary}</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
              <section className="space-y-3">
                <h2 className="eyebrow-label">Project Overview</h2>
                <p className="text-base sm:text-[17px] leading-[1.75] text-slateInk">
                  {project.overview}
                </p>
              </section>

              {project.scopeOfWork.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Scope of Work</h2>
                  <ul className="space-y-2.5">
                    {project.scopeOfWork.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-slateInk leading-[1.7]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.challenges.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Challenges</h2>
                  <ul className="space-y-2.5">
                    {project.challenges.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-slateInk leading-[1.7]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-hairlineStrong shrink-0" />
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
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-slateInk leading-[1.7]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.deliverables.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Deliverables</h2>
                  <ul className="space-y-2.5">
                    {project.deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-slateInk leading-[1.7]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-hairlineStrong shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {project.outcome.length > 0 && (
                <section className="space-y-3 pt-6 border-t border-hairline">
                  <h2 className="eyebrow-label">Outcome</h2>
                  <ul className="space-y-2.5">
                    {project.outcome.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-base text-ink leading-[1.7]"
                      >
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
                      <figure
                        key={i}
                        className="border border-hairline rounded-lg overflow-hidden bg-surface"
                      >
                        <div className="aspect-[16/10] bg-subtle">
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-full object-cover"
                          />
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

            <aside className="lg:col-span-4">
              <div className="border border-hairline bg-surface rounded-lg p-6 space-y-5 lg:sticky lg:top-28">
                <div className="space-y-1">
                  <p className="eyebrow-label">Industry</p>
                  <p className="text-sm font-medium text-ink">{project.industry}</p>
                </div>

                <div className="pt-4 border-t border-hairline space-y-1">
                  <p className="eyebrow-label">Role</p>
                  <p className="text-sm text-slateInk">{project.role}</p>
                </div>

                {project.engineeringDisciplines.length > 0 && (
                  <div className="pt-4 border-t border-hairline space-y-2">
                    <p className="eyebrow-label">Disciplines</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.engineeringDisciplines.map((d) => (
                        <span
                          key={d}
                          className="px-2 py-0.5 text-xs font-mono text-slateInk border border-hairline rounded bg-canvas"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.toolsAndTechnologies.length > 0 && (
                  <div className="pt-4 border-t border-hairline space-y-2">
                    <p className="eyebrow-label">Tools &amp; Technologies</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.toolsAndTechnologies.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 text-xs font-mono text-slateInk border border-hairline rounded bg-canvas"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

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
