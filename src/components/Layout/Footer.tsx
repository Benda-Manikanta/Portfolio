import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Building2, Mail, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';
import { companyData } from '../../data/company';
import SocialProfileIcon from '../UI/SocialProfileIcon';
import PortfolioLinkBar from '../UI/PortfolioLinkBar';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const founderNav = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Experience', to: '/experience' },
    { name: 'Insights', to: '/insights' },
    { name: 'Contact', to: '/contact' },
  ];

  const companyNav = [
    { name: 'Company', to: '/company' },
    { name: 'Services', to: '/services' },
    { name: 'Technology', to: '/technology' },
    { name: 'Roadmap', to: '/roadmap' },
    { name: 'Projects', to: '/projects' },
  ];

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10">
          {/* Identity & Public Portfolio Link */}
          <div className="md:col-span-12 lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-hairlineStrong bg-surface font-mono text-xs font-medium text-ink">
                {profileData.monogram}
              </span>
              <span className="font-serif text-xl font-medium text-ink whitespace-nowrap">
                {profileData.name}
              </span>
            </Link>
            <p className="text-sm text-slateInk leading-relaxed max-w-sm">
              {profileData.headline}
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-warmGrey">
              <MapPin size={13} strokeWidth={1.75} />
              <span>{profileData.location}</span>
            </p>
            <div className="pt-2">
              <PortfolioLinkBar variant="compact" />
            </div>
          </div>

          {/* Personal Navigation */}
          <div className="md:col-span-3 lg:col-span-2 space-y-3">
            <h2 className="eyebrow-label">Profile</h2>
            <nav aria-label="Founder Footer Navigation" className="flex flex-col gap-2.5">
              {founderNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm text-slateInk hover:text-accent transition-colors w-fit"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Company Navigation */}
          <div className="md:col-span-3 lg:col-span-2 space-y-3">
            <h2 className="eyebrow-label">Company</h2>
            <nav aria-label="Company Footer Navigation" className="flex flex-col gap-2.5">
              {companyNav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-sm text-slateInk hover:text-accent transition-colors w-fit"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Direct Channels & Company Contact */}
          <div className="md:col-span-6 lg:col-span-4 space-y-4">
            <h2 className="eyebrow-label">Connect</h2>
            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 text-ink hover:text-accent transition-colors break-words"
              >
                <Mail size={14} strokeWidth={1.75} className="shrink-0 text-warmGrey" />
                <span>{profileData.email}</span>
              </a>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slateInk pt-0.5">
                <a
                  href={companyData.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
                >
                  <Building2 size={13} strokeWidth={1.75} className="text-warmGrey" />
                  <span>portaiengineers.com</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href={`mailto:${companyData.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {companyData.email}
                </a>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {profileData.socialProfiles.map((profile) => (
                  <a
                    key={profile.id}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-slateInk hover:text-accent transition-colors w-fit"
                  >
                    <SocialProfileIcon id={profile.id} size={14} />
                    <span>{profile.label}</span>
                    <ArrowUpRight size={12} strokeWidth={1.75} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-warmGrey">
          <p>
            © {currentYear} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono">
            {profileData.siteDomain ?? `${companyData.shortName} · ${profileData.location}`}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
