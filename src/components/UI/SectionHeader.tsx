import React from 'react';

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  as?: 'h1' | 'h2';
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  lead,
  as = 'h1',
  className = '',
}) => {
  const HeadingTag = as;

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-3">
        {index && (
          <span className="font-mono text-[11px] font-medium text-accent">{index}</span>
        )}
        <span className="eyebrow-label">{eyebrow}</span>
      </div>
      <HeadingTag
        className={
          as === 'h1'
            ? 'font-serif text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.12] tracking-[-0.02em] font-normal text-ink max-w-3xl'
            : 'font-serif text-2xl sm:text-3xl leading-[1.18] tracking-[-0.015em] font-normal text-ink max-w-2xl'
        }
      >
        {title}
      </HeadingTag>
      {lead && (
        <p className="text-base sm:text-[17px] leading-[1.7] text-slateInk max-w-proseEditorial">
          {lead}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
