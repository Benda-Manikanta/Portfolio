import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageTransition from '../components/UI/PageTransition';
import EditorialLink from '../components/UI/EditorialLink';
import { insightsData } from '../data/insights';
import { profileData } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const InsightDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = insightsData.find((item) => item.slug === slug);

  useDocumentMeta({
    title: article ? `${article.title} — ${profileData.name}` : `Insights — ${profileData.name}`,
    description: article ? article.excerpt : 'Thoughts, Ideas & Perspectives.',
    canonicalPath: slug ? `/insights/${slug}` : '/insights',
  });

  if (!article) {
    return (
      <PageTransition>
        <section className="py-24 sm:py-32">
          <div className="editorial-container max-w-2xl space-y-6">
            <p className="eyebrow-label">Insights</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
              Essay not found
            </h1>
            <p className="text-base text-slateInk leading-relaxed">
              This essay is not available or has not been published yet.
            </p>
            <EditorialLink to="/insights" variant="secondary">
              Back to Insights
            </EditorialLink>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <article className="pt-10 pb-24 sm:pt-16">
        <div className="editorial-container max-w-3xl space-y-10">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm text-warmGrey hover:text-ink transition-colors"
          >
            <ArrowLeft size={15} strokeWidth={1.75} />
            <span>All Insights</span>
          </Link>

          <header className="space-y-5 border-b border-hairline pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-warmGrey">
              <span className="text-accent uppercase tracking-[0.08em]">{article.topic}</span>
              <span>·</span>
              <span>{article.publishedAt}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl leading-[1.12] tracking-[-0.02em] font-normal text-ink">
              {article.title}
            </h1>

            <p className="text-lg text-slateInk leading-[1.7]">{article.excerpt}</p>
          </header>

          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                {section.heading && (
                  <h2 className="font-serif text-2xl font-normal text-ink pt-2">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="text-base sm:text-[17px] leading-[1.8] text-slateInk">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </article>
    </PageTransition>
  );
};

export default InsightDetail;
