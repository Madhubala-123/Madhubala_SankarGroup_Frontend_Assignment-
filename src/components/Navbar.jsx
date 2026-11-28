import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from './Logo';
import { PRIMARY_ROUTES, HOME_SECTION_LINKS } from '../data/landingData';

/**
 * Sticky multi-page navigation bar with active route indicators,
 * Home section smooth-scrolling jump strip, and accessible mobile drawer.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleHomeAnchor = (event, href) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    if (isHome) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/${href}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#12372A]/12 bg-[#F8F7F2]/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-[#12372A] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-[#D4F478]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
          aria-label="InsightFlow AI Home"
        >
          <Logo variant="light" />
        </Link>

        {/* Primary Multi-Page Navigation */}
        <nav aria-label="Primary Page Navigation" className="hidden md:flex items-center gap-1">
          {PRIMARY_ROUTES.map((route) => (
            <NavLink
              key={route.to}
              to={route.to}
              end={route.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                  isActive
                    ? 'bg-[#12372A] text-[#D4F478]'
                    : 'text-[#18231D]/80 hover:bg-[#E6EDE5] hover:text-[#12372A]'
                }`
              }
            >
              {route.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/get-started"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4F478] border border-[#12372A]/20 px-4 py-2 text-sm font-semibold text-[#12372A] transition-all hover:bg-[#c8eb61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
          >
            Get Started
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#12372A]/15 bg-[#E6EDE5]/70 p-2 text-[#12372A] transition-colors hover:bg-[#E6EDE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-menu"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Home Page Section Jump Strip (supports smooth section navigation on Home) */}
      {isHome && (
        <div className="hidden lg:block border-t border-[#12372A]/8 bg-[#E6EDE5]/55">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#12372A]/65">
              On this page
            </span>
            <nav aria-label="Home Section Navigation" className="flex items-center gap-1">
              {HOME_SECTION_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleHomeAnchor(e, item.href)}
                  className="rounded-md px-2.5 py-1 text-xs font-medium text-[#18231D]/75 transition-colors hover:bg-[#12372A]/10 hover:text-[#12372A]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-menu"
          className="md:hidden border-t border-[#12372A]/12 bg-[#F8F7F2] px-4 pb-5 pt-3 shadow-lg"
        >
          <p className="px-3 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#12372A]/60">
            Pages
          </p>
          <nav aria-label="Mobile Page Navigation" className="flex flex-col space-y-1">
            {PRIMARY_ROUTES.map((route) => (
              <NavLink
                key={route.to}
                to={route.to}
                end={route.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#12372A] text-[#D4F478]'
                      : 'text-[#18231D] hover:bg-[#E6EDE5]'
                  }`
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>

          <p className="mt-4 px-3 pb-1.5 font-mono text-[11px] uppercase tracking-wider text-[#12372A]/60">
            Home Sections
          </p>
          <div className="flex flex-wrap gap-1.5 px-2">
            {HOME_SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleHomeAnchor(e, item.href)}
                className="rounded-md border border-[#12372A]/15 bg-[#E6EDE5]/70 px-2.5 py-1 text-xs font-medium text-[#12372A]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-[#12372A]/10">
            <Link
              to="/get-started"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#12372A] px-4 py-2.5 text-sm font-semibold text-[#D4F478]"
            >
              Get Started
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
