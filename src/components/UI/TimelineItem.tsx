import React from 'react';
import { ExperienceItem } from '../../types/portfolio';

interface OrganizationBlockProps {
  item: ExperienceItem;
  index: number;
}

const OrganizationBlock: React.FC<OrganizationBlockProps> = ({ item, index }) => {
  return (
    <article className="py-9 border-t border-hairline first:border-t-0 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
      {/* Index, Focus Scope & Location column (no dates or durations) */}
      <div className="md:col-span-4 space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-accent font-medium">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-warmGrey font-mono text-xs">—</span>
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium">
            {item.focusLabel}
          </p>
        </div>
        <p className="text-sm text-warmGrey">{item.location}</p>
      </div>

      {/* Organization & Responsibilities column */}
      <div className="md:col-span-8 space-y-4">
        <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
          {item.organization}
        </h3>

        <p className="text-[15.5px] leading-[1.7] text-slateInk">{item.summary}</p>

        {item.focusAreas.length > 0 && (
          <ul className="space-y-2 pt-1">
            {item.focusAreas.map((point, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm leading-[1.65] text-slateInk"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-hairlineStrong" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
};

export default OrganizationBlock;
