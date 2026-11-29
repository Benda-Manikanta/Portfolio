import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { VentureItem } from '../../types/portfolio';

interface VentureCardProps {
  venture: VentureItem;
}

const statusClasses: Record<VentureItem['status'], string> = {
  Active: 'border-accent/40 text-accent bg-accent-soft',
  'In Development': 'border-hairlineStrong text-slateInk bg-subtle',
  Advisory: 'border-hairlineStrong text-slateInk bg-subtle',
  Past: 'border-hairline text-warmGrey bg-transparent',
};

const VentureCard: React.FC<VentureCardProps> = ({ venture }) => {
  return (
    <article className="border border-hairline bg-surface rounded-lg p-7 sm:p-8 transition-colors duration-150 hover:border-hairlineStrong space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-warmGrey">{venture.year}</span>
            {venture.location && (
              <span className="font-mono text-xs text-warmGrey">· {venture.location}</span>
            )}
          </div>
          <h3 className="font-serif text-2xl font-normal text-ink">{venture.name}</h3>
          <p className="text-sm font-medium text-accent">{venture.role}</p>
        </div>

        <span
          className={`inline-flex items-center px-2.5 py-1 rounded border font-mono text-[11px] uppercase tracking-[0.08em] ${statusClasses[venture.status]}`}
        >
          {venture.status}
        </span>
      </div>

      <p className="text-base font-medium text-ink leading-relaxed">{venture.tagline}</p>
      <p className="text-sm sm:text-[15px] text-slateInk leading-[1.7]">{venture.summary}</p>

      {venture.focusAreas.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {venture.focusAreas.map((area) => (
            <span
              key={area}
              className="px-2.5 py-1 text-xs font-mono text-slateInk border border-hairline rounded bg-canvas"
            >
              {area}
            </span>
          ))}
        </div>
      )}

      {venture.website && (
        <div className="pt-2">
          <a
            href={venture.website}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent underline decoration-hairlineStrong underline-offset-4 hover:decoration-accent transition-colors"
          >
            <span>Visit initiative</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      )}
    </article>
  );
};

export default VentureCard;
