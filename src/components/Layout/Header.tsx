import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ChevronDown, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { profileData } from '../../data/profile';

const primaryLinks = [
  { name: 'About', href: '/about' },
  { name: 'Experience', href: '/experience' },
];

const companyLinks = [
  { name: 'Company Overview', href: '/company', description: 'PORT AI ENGINEERS PRIVATE LIMITED' },
  { name: 'Services', href: '/services', description: 'Plant engineering, 3D & CAD capabilities' },
  { name: 'Innovation & Technology', href: '/technology', description: 'PORT AI COPILOT (MVP / Beta)' },
  { name: '5-Year Roadmap', href: '/roadmap', description: 'Strategic direction & investor outlook' },
];

const trailingLinks = [
  { name: 'Projects', href: '/projects' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompanyOpen, setIsCompanyOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCompanyOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsCompanyOpen(false);
      }
    };
    const onClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCompanyOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isActiveRoute = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  const isCompanySectionActive = companyLinks.some((item) => isActiveRoute(item.href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-canvas/95 backdrop-blur-md border-b border-hairline'
          : 'bg-canvas/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary Navigation" className="editorial-container">
        <div className="flex items-center justify-between h-20">
          {/* Wordmark */}
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 sm:gap-3 text-ink focus-visible:rounded-sm shrink-0"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-hairlineStrong bg-surface font-mono text-xs font-medium tracking-wider text-ink transition-colors group-hover:border-accent group-hover:text-accent">
              {profileData.monogram}
            </span>
            <span className="font-serif text-lg sm:text-[1.15rem] font-medium tracking-tight text-ink whitespace-nowrap">
              {profileData.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center lg:gap-7">
            {primaryLinks.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-150 ${
                    active ? 'text-ink' : 'text-warmGrey hover:text-ink'
                  }`}
                >
                  <span>{item.name}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              );
            })}

            {/* Company Grouped Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setIsCompanyOpen(true)}
              onMouseLeave={() => setIsCompanyOpen(false)}
            >
              <div className="flex items-center">
                <Link
                  to="/company"
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-150 ${
                    isCompanySectionActive ? 'text-ink' : 'text-warmGrey hover:text-ink'
                  }`}
                >
                  <span>Company</span>
                  {isCompanySectionActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
                <button
                  type="button"
                  onClick={() => setIsCompanyOpen((prev) => !prev)}
                  aria-label="Toggle Company menu"
                  aria-expanded={isCompanyOpen}
                  className="p-1 text-warmGrey hover:text-ink transition-colors"
                >
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-150 ${
                      isCompanyOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {isCompanyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="border border-hairline bg-surface rounded-lg shadow-editorial dark:shadow-editorialDark p-2 space-y-0.5">
                      {companyLinks.map((sub) => {
                        const active = isActiveRoute(sub.href);
                        return (
                          <Link
                            key={sub.href}
                            to={sub.href}
                            className={`block px-3.5 py-2.5 rounded-md transition-colors ${
                              active
                                ? 'bg-accent-soft text-accent'
                                : 'text-ink hover:bg-canvas'
                            }`}
                          >
                            <div className="text-sm font-medium">{sub.name}</div>
                            <div className="text-xs text-warmGrey mt-0.5">{sub.description}</div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {trailingLinks.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`relative py-2 text-[14px] font-medium transition-colors duration-150 ${
                    active ? 'text-ink' : 'text-warmGrey hover:text-ink'
                  }`}
                >
                  <span>{item.name}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-accent"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Dark theme' : 'Light theme'}
              className="inline-flex items-center gap-2 h-9 px-3 border border-hairline bg-surface text-slateInk hover:text-ink hover:border-hairlineStrong transition-colors duration-150 rounded-md text-xs font-mono"
            >
              {theme === 'light' ? (
                <Moon size={14} strokeWidth={1.75} />
              ) : (
                <Sun size={14} strokeWidth={1.75} />
              )}
              <span className="hidden sm:inline">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 border border-hairline bg-surface text-ink rounded-md hover:border-hairlineStrong transition-colors"
            >
              {isMobileMenuOpen ? (
                <X size={18} strokeWidth={1.75} />
              ) : (
                <Menu size={18} strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-hairline bg-canvas max-h-[82vh] overflow-y-auto"
          >
            <div className="editorial-container py-6 space-y-6">
              {/* Personal Group */}
              <div className="space-y-1">
                <p className="eyebrow-label pb-1">Co-Founder Profile</p>
                {[
                  { name: 'Home', href: '/' },
                  ...primaryLinks,
                  ...trailingLinks,
                ].map((item) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`flex items-center justify-between py-2.5 border-b border-hairline text-base font-medium transition-colors ${
                        active ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              {/* Company Group */}
              <div className="space-y-1">
                <p className="eyebrow-label text-accent pb-1">Port AI Engineers</p>
                {companyLinks.map((item) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <Link
                      key={item.href}
                      to={item.href}
                      className={`flex items-center justify-between py-2.5 border-b border-hairline text-base font-medium transition-colors ${
                        active ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 text-xs text-warmGrey">
                <span>{profileData.location}</span>
                <div className="flex flex-wrap items-center gap-4">
                  {profileData.socialProfiles.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                    >
                      <span>{profile.label}</span>
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
