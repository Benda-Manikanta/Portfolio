import React, { useState } from 'react';
import PageTransition from '../components/UI/PageTransition';
import SectionHeader from '../components/UI/SectionHeader';
import ArticleCard from '../components/UI/ArticleCard';
import EditorialLink from '../components/UI/EditorialLink';
import { insightsData, insightTopics } from '../data/insights';
import { InsightTopic } from '../types/portfolio';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const Insights: React.FC = () => {
  const [activeTopic, setActiveTopic] = useState<'All' | InsightTopic>('All');
  const linkedinProfile = profileData.socialProfiles.find((s) => s.id === 'linkedin');

  useDocumentMeta({
    title: `Insights — ${profileData.name}`,
    description:
      'Thoughts, Ideas & Perspectives on entrepreneurship, business development, strategy, leadership, and building businesses.',
    canonicalPath: '/insights',
  });

  const filteredArticles =
    activeTopic === 'All'
      ? insightsData
      : insightsData.filter((article) => article.topic === activeTopic);

  return (
    <PageTransition>
      {/* Header */}
      <section className="pt-12 pb-16 sm:pt-20 sm:pb-20">
        <div className="editorial-container">
          <SectionHeader
            eyebrow="Insights"
            title="Thoughts, Ideas & Perspectives"
            lead="An editorial section reserved for essays and reflections on entrepreneurship, business development, strategy, leadership, and company building."
          />
        </div>
      </section>

      {/* Topic Filter & Publication Archive */}
      <section className="border-t border-hairline py-16 sm:py-20">
        <div className="editorial-container space-y-12">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent font-medium">01</span>
                <h2 className="eyebrow-label text-ink">Topics</h2>
              </div>
              {activeTopic !== 'All' && (
                <button
                  type="button"
                  onClick={() => setActiveTopic('All')}
                  className="font-mono text-xs text-accent hover:underline underline-offset-4"
                >
                  Show all topics
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTopic('All')}
                className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors border ${
                  activeTopic === 'All'
                    ? 'bg-navy-900 dark:bg-ink text-white dark:text-navy-950 border-transparent'
                    : 'bg-surface border-hairline text-slateInk hover:border-hairlineStrong hover:text-ink'
                }`}
              >
                All Topics
              </button>
              {insightTopics.map((topic) => {
                const active = activeTopic === topic.name;
                return (
                  <button
                    key={topic.name}
                    type="button"
                    onClick={() => setActiveTopic(topic.name)}
                    className={`px-3.5 py-1.5 rounded-md font-mono text-xs transition-colors border ${
                      active
                        ? 'bg-navy-900 dark:bg-ink text-white dark:text-navy-950 border-transparent'
                        : 'bg-surface border-hairline text-slateInk hover:border-hairlineStrong hover:text-ink'
                    }`}
                  >
                    {topic.name}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="border-y border-hairline">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          ) : (
            <div className="border border-hairline bg-surface rounded-lg p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="eyebrow-label text-accent">Publication Status</p>
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {activeTopic === 'All'
                    ? 'Writing in preparation'
                    : `No essays yet in ${activeTopic}`}
                </h3>
              </div>

              <div className="lg:col-span-8 space-y-5 max-w-proseEditorial">
                <p className="text-[15.5px] leading-[1.7] text-slateInk">
                  Essays are published here only when there is something thoughtful and firsthand worth sharing—without filler commentary or scheduled noise.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-1">
                  {linkedinProfile && (
                    <EditorialLink href={linkedinProfile.href} external variant="secondary">
                      Follow on LinkedIn
                    </EditorialLink>
                  )}
                  <EditorialLink to="/contact" variant="inline">
                    Start a conversation
                  </EditorialLink>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Editorial Focus Index */}
      <section className="border-t border-hairline py-16 sm:py-20 bg-surface/60">
        <div className="editorial-container space-y-10">
          <SectionHeader
            index="02"
            eyebrow="Editorial Scope"
            title="Core themes for upcoming writing"
            as="h2"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {insightTopics.map((topic, index) => (
              <div
                key={topic.name}
                className="border border-hairline bg-surface rounded-lg p-6 space-y-2.5"
              >
                <span className="font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-serif text-xl font-normal text-ink">{topic.name}</h3>
                <p className="text-sm leading-[1.65] text-slateInk">{topic.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Insights;
