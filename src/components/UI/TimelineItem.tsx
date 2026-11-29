import React from 'react';
import { ExperienceItem } from '../../types/portfolio';

interface TimelineItemProps {
  item: ExperienceItem;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ item }) => {
  return (
    <article className="py-9 border-t border-hairline first:border-t-0 first:pt-0 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
      {/* Metadata column */}
      <div className="md:col-span-4 space-y-1.5">
        <div className="flex items-center gap-2">
          {item.current && (
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          )}
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-ink font-medium">
            {item.period}
          </span>
        </div>
        <p className="text-sm text-warmGrey">{item.location}</p>
      </div>

      {/* Role & Scope column */}
      <div className="md:col-span-8 space-y-4">
        <div className="space-y-1">
          <h3 className="font-serif text-xl sm:text-2xl font-normal text-ink">
            {item.role}
          </h3>
          <p className="text-sm font-medium text-accent">{item.organization}</p>
        </div>

        <p className="text-[15.5px] leading-[1.7] text-slateInk">{item.summary}</p>

        {item.focusAreas.length > 0 && (
          <ul className="space-y-2 pt-1">
            {item.focusAreas.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-3 text-sm leading-[1.65] text-slateInk"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-hairlineStrong" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {item.note && (
          <p className="text-xs font-mono text-warmGrey pt-1">{item.note}</p>
        )}
      </div>
    </article>
  );
};

export default TimelineItem;
