import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { profileData } from '../../data/profile';

const navItems = [
  { name: 'About', href: '/about' },
  { name: 'Experience', href: '/experience' },
  { name: 'Ventures', href: '/ventures' },
  { name: 'Projects', href: '/projects' },
  { name: 'Insights', href: '/insights' },
  { name: 'Contact', href: '/contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActiveRoute = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-canvas/95 backdrop-blur-md border-b border-hairline'
          : 'bg-canvas/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav aria-label="Primary Navigation" className="editorial-container">
        <div className="flex items-center justify-between h-20">
          {/* Wordmark */}
          <Link
            to="/"
            className="group inline-flex items-center gap-3 text-ink focus-visible:rounded-sm"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center border border-hairlineStrong bg-surface font-mono text-xs font-medium tracking-wider text-ink transition-colors group-hover:border-accent group-hover:text-accent">
              {profileData.monogram}
            </span>
            <span className="font-serif text-lg sm:text-[1.15rem] font-medium tracking-tight text-ink">
              {profileData.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-7 lg:gap-8">
            {navItems.map((item) => {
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
              {theme === 'light' ? <Moon size={14} strokeWidth={1.75} /> : <Sun size={14} strokeWidth={1.75} />}
              <span className="hidden sm:inline">{theme === 'light' ? 'Dark' : 'Light'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center h-9 w-9 border border-hairline bg-surface text-ink rounded-md hover:border-hairlineStrong transition-colors"
            >
              {isMobileMenuOpen ? <X size={18} strokeWidth={1.75} /> : <Menu size={18} strokeWidth={1.75} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden border-t border-hairline bg-canvas"
          >
            <div className="editorial-container py-6 space-y-1">
              <Link
                to="/"
                className={`flex items-center justify-between py-3 border-b border-hairline text-base font-medium transition-colors ${
                  isActiveRoute('/') ? 'text-accent' : 'text-ink'
                }`}
              >
                <span>Home</span>
                <span className="font-mono text-[11px] text-warmGrey">00</span>
              </Link>
              {navItems.map((item, idx) => {
                const active = isActiveRoute(item.href);
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`flex items-center justify-between py-3 border-b border-hairline text-base font-medium transition-colors ${
                      active ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    <span>{item.name}</span>
                    <span className="font-mono text-[11px] text-warmGrey">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}

              <div className="pt-5 flex items-center justify-between text-xs text-warmGrey">
                <span>{profileData.location}</span>
                <div className="flex items-center gap-4">
                  <a
                    href={profileData.links.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight size={12} />
                  </a>
                  <a
                    href={profileData.links.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink transition-colors"
                  >
                    GitHub
                    <ArrowUpRight size={12} />
                  </a>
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
