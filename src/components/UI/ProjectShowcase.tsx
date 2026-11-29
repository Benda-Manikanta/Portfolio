import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowUpRight, ArrowRight } from 'lucide-react';
import { ProjectItem } from '../../types/portfolio';

interface ProjectShowcaseProps {
  projects: ProjectItem[];
}

const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({ projects }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    projects.length === 1 ? projects[0].id : null
  );

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-8">
      {categories.length > 2 && (
        <div className="flex flex-wrap items-center gap-2 border-b border-hairline pb-4">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors ${
                  active
                    ? 'bg-navy-900 dark:bg-ink text-white dark:text-navy-950'
                    : 'text-warmGrey hover:text-ink border border-transparent hover:border-hairline'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-hairline border-y border-hairline">
        {filteredProjects.map((project, index) => {
          const isExpanded = expandedId === project.id;
          return (
            <article key={project.id} className="py-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
                <div className="md:col-span-4 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-warmGrey">
                    <span className="text-accent font-medium">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>/</span>
                    <span>{project.industry}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>
                  {project.organization && (
                    <p className="text-sm text-slateInk">{project.organization}</p>
                  )}
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl sm:text-[1.65rem] leading-snug text-ink">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-accent">{project.role}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-hairline bg-surface text-xs font-mono text-ink hover:border-accent hover:text-accent transition-colors shrink-0 self-start"
                    >
                      <span>{isExpanded ? 'Hide details' : 'Expand case'}</span>
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <p className="text-[15.5px] leading-[1.7] text-slateInk">{project.summary}</p>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 mt-2 border-t border-hairline space-y-6">
                          <div className="space-y-2">
                            <h4 className="eyebrow-label">Project Overview</h4>
                            <p className="text-[15px] leading-[1.7] text-slateInk">
                              {project.overview}
                            </p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {project.engineeringDisciplines.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="eyebrow-label">Engineering Disciplines</h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {project.engineeringDisciplines.map((d) => (
                                    <span
                                      key={d}
                                      className="px-2.5 py-1 text-xs font-mono text-slateInk border border-hairline rounded bg-surface"
                                    >
                                      {d}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {project.toolsAndTechnologies.length > 0 && (
                              <div className="space-y-2">
                                <h4 className="eyebrow-label">Tools &amp; Technologies</h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {project.toolsAndTechnologies.map((t) => (
                                    <span
                                      key={t}
                                      className="px-2.5 py-1 text-xs font-mono text-slateInk border border-hairline rounded bg-surface"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {project.scopeOfWork.length > 0 && (
                              <div className="space-y-2.5">
                                <h4 className="eyebrow-label">Scope of Work</h4>
                                <ul className="space-y-2">
                                  {project.scopeOfWork.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-[1.65] text-slateInk"
                                    >
                                      <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {project.challenges.length > 0 && (
                              <div className="space-y-2.5">
                                <h4 className="eyebrow-label">Challenges</h4>
                                <ul className="space-y-2">
                                  {project.challenges.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-[1.65] text-slateInk"
                                    >
                                      <span className="mt-2 h-1 w-1 rounded-full bg-hairlineStrong shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {project.approach.length > 0 && (
                              <div className="space-y-2.5">
                                <h4 className="eyebrow-label">Approach</h4>
                                <ul className="space-y-2">
                                  {project.approach.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-[1.65] text-slateInk"
                                    >
                                      <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {project.deliverables.length > 0 && (
                              <div className="space-y-2.5">
                                <h4 className="eyebrow-label">Deliverables</h4>
                                <ul className="space-y-2">
                                  {project.deliverables.map((item, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2.5 text-sm leading-[1.65] text-slateInk"
                                    >
                                      <span className="mt-2 h-1 w-1 rounded-full bg-hairlineStrong shrink-0" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>

                          {project.outcome.length > 0 && (
                            <div className="space-y-2.5 bg-surface border border-hairline rounded-md p-5">
                              <h4 className="eyebrow-label">Outcome</h4>
                              <ul className="space-y-2">
                                {project.outcome.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 text-sm leading-[1.65] text-ink"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {project.images && project.images.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="eyebrow-label">Visuals</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {project.images.map((img, i) => (
                                  <figure
                                    key={i}
                                    className="border border-hairline rounded-md overflow-hidden bg-surface"
                                  >
                                    <div className="aspect-[16/10] overflow-hidden bg-subtle">
                                      <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                      />
                                    </div>
                                    {img.caption && (
                                      <figcaption className="px-3 py-2 text-xs text-warmGrey border-t border-hairline">
                                        {img.caption}
                                      </figcaption>
                                    )}
                                  </figure>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                            {project.externalLinks && project.externalLinks.length > 0 ? (
                              <div className="flex flex-wrap items-center gap-3">
                                {project.externalLinks.map((ext) => (
                                  <a
                                    key={ext.url}
                                    href={ext.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-hairline bg-surface text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors"
                                  >
                                    <span>{ext.label}</span>
                                    <ArrowUpRight size={13} strokeWidth={1.75} />
                                  </a>
                                ))}
                              </div>
                            ) : (
                              <span />
                            )}

                            <Link
                              to={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4"
                            >
                              <span>Open standalone view</span>
                              <ArrowRight size={14} strokeWidth={1.75} />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectShowcase;
