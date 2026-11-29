import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { InsightArticle } from '../../types/portfolio';

interface ArticleCardProps {
  article: InsightArticle;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <article className="py-8 border-t border-hairline first:border-t-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
      <div className="md:col-span-4 space-y-1">
        <p className="font-mono text-xs text-accent uppercase tracking-[0.08em]">
          {article.topic}
        </p>
        <p className="font-mono text-xs text-warmGrey">
          {article.publishedAt} · {article.readTime}
        </p>
      </div>

      <div className="md:col-span-8 space-y-3">
        <h3 className="font-serif text-2xl leading-snug text-ink">
          <Link
            to={`/insights/${article.slug}`}
            className="hover:text-accent transition-colors"
          >
            {article.title}
          </Link>
        </h3>
        <p className="text-[15.5px] leading-[1.7] text-slateInk">{article.excerpt}</p>
        <Link
          to={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors"
        >
          <span>Read essay</span>
          <ArrowRight size={14} strokeWidth={1.75} />
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
