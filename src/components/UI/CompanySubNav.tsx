import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { companyData } from '../../data/company';

const companyTabs = [
  { label: 'Company Overview', to: '/company' },
  { label: 'Services', to: '/services' },
  { label: 'Innovation & Technology', to: '/technology' },
  { label: '5-Year Roadmap', to: '/roadmap' },
];

const CompanySubNav: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <div className="border-b border-hairline bg-surface/70">
      <div className="editorial-container py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink font-medium">
            {companyData.legalName}
          </span>
        </div>

        <nav aria-label="Company Sections" className="flex flex-wrap items-center gap-2 sm:gap-3">
          {companyTabs.map((tab) => {
            const active = pathname === tab.to;
            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`px-3 py-1.5 rounded-md font-mono text-xs transition-colors border ${
                  active
                    ? 'bg-navy-900 dark:bg-ink text-white dark:text-navy-950 border-transparent'
                    : 'bg-canvas border-hairline text-slateInk hover:border-hairlineStrong hover:text-ink'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default CompanySubNav;
