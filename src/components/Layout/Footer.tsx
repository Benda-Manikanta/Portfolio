import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { profileData } from '../../data/profile';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Experience', to: '/experience' },
    { name: 'Ventures', to: '/ventures' },
    { name: 'Projects', to: '/projects' },
    { name: 'Insights', to: '/insights' },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="editorial-container py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center border border-hairlineStrong bg-surface font-mono text-xs font-medium text-ink">
                {profileData.monogram}
              </span>
              <span className="font-serif text-xl font-medium text-ink">{profileData.name}</span>
            </Link>
            <p className="text-sm text-slateInk leading-relaxed max-w-sm">
              {profileData.headline}
            </p>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-warmGrey">
              <MapPin size={13} strokeWidth={1.75} />
              <span>{profileData.location}</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="eyebrow-label">Navigation</h2>
            <nav aria-label="Footer Navigation" className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4">
              {links.map((item) => (
                <Link
                  key={item.name}
                  to={item.to}
                  className="text-sm text-slateInk hover:text-accent transition-colors w-fit"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Direct Channels */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="eyebrow-label">Connect</h2>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href={`mailto:${profileData.email}`}
                className="text-slateInk hover:text-accent transition-colors w-fit"
              >
                {profileData.email}
              </a>
              <a
                href={profileData.links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slateInk hover:text-accent transition-colors w-fit"
              >
                <span>{profileData.links.linkedin.label}</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
              <a
                href={profileData.links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-slateInk hover:text-accent transition-colors w-fit"
              >
                <span>{profileData.links.github.label}</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-warmGrey">
          <p>© {currentYear} {profileData.name}. All rights reserved.</p>
          <p className="font-mono">{profileData.domain}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
