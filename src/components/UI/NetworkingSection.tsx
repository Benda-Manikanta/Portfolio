import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { profileData } from '../../data/profile';
import SocialProfileIcon from './SocialProfileIcon';
import PortfolioLinkBar from './PortfolioLinkBar';

interface NetworkingSectionProps {
  indexLabel?: string;
}

const NetworkingSection: React.FC<NetworkingSectionProps> = ({ indexLabel }) => {
  const tg10xProfile = profileData.socialProfiles.find((item) => item.id === 'tg10x');
  const standardProfiles = profileData.socialProfiles.filter((item) => item.id !== 'tg10x');

  return (
    <section className="border-t border-hairline py-20 sm:py-24">
      <div className="editorial-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              {indexLabel && (
                <span className="font-mono text-[11px] font-medium text-accent">
                  {indexLabel}
                </span>
              )}
              <span className="eyebrow-label">Professional Networking</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl leading-[1.15] tracking-[-0.02em] font-normal text-ink">
              {profileData.networking.heading}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base leading-[1.7] text-slateInk">
              {profileData.networking.supportingText}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Distinct TG10X Professional Networking Presentation */}
          {tg10xProfile && (
            <a
              href={tg10xProfile.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group lg:col-span-6 border border-hairlineStrong bg-surface rounded-lg p-7 sm:p-9 flex flex-col justify-between transition-colors duration-150 hover:border-accent shadow-editorial dark:shadow-editorialDark"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded border border-accent/30 bg-accent-soft font-mono text-[11px] uppercase tracking-[0.08em] text-accent">
                    <SocialProfileIcon id="tg10x" size={14} />
                    <span>{tg10xProfile.roleLabel}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.75}
                    className="text-warmGrey group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-ink group-hover:text-accent transition-colors">
                    {tg10xProfile.label}
                  </h3>
                  <p className="text-[15.5px] leading-[1.7] text-slateInk">
                    {tg10xProfile.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-warmGrey truncate">
                  {tg10xProfile.handle}
                </span>
                <span className="text-sm font-medium text-ink group-hover:text-accent transition-colors shrink-0">
                  Connect on TG10X
                </span>
              </div>
            </a>
          )}

          {/* LinkedIn, GitHub & Instagram Directory */}
          <div className="lg:col-span-6 border border-hairline bg-surface rounded-lg divide-y divide-hairline flex flex-col justify-between">
            {standardProfiles.map((profile) => (
              <a
                key={profile.id}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 sm:px-7 flex items-start justify-between gap-4 transition-colors hover:bg-canvas/60 first:rounded-t-lg last:rounded-b-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 h-9 w-9 shrink-0 rounded-md border border-hairline bg-canvas flex items-center justify-center text-ink group-hover:border-accent group-hover:text-accent transition-colors">
                    <SocialProfileIcon id={profile.id} size={17} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-serif text-xl text-ink group-hover:text-accent transition-colors">
                        {profile.label}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-warmGrey">
                        {profile.roleLabel}
                      </span>
                    </div>
                    <p className="text-sm text-slateInk leading-relaxed">
                      {profile.description}
                    </p>
                    <p className="font-mono text-xs text-warmGrey">{profile.handle}</p>
                  </div>
                </div>

                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  className="mt-1 shrink-0 text-warmGrey group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </a>
            ))}
          </div>
        </div>

        <PortfolioLinkBar />
      </div>
    </section>
  );
};

export default NetworkingSection;
