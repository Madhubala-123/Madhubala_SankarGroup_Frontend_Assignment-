import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { PRIMARY_ROUTES, HOME_SECTION_LINKS } from '../data/landingData';

/**
 * Editorial dark forest green footer bridging dedicated app routes,
 * Home anchor navigation, and clearly marked placeholder contact details.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#12372A] bg-[#12372A] text-[#E6EDE5] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F478]"
              aria-label="InsightFlow AI Home"
            >
              <Logo variant="dark" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#C8D7CA]">
              Turn Your Data Into Decisions. An editorial business analytics SaaS demonstration crafted for modern teams.
            </p>
            <Link
              to="/dashboard"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-[#D4F478]/35 bg-[#D4F478]/10 px-3.5 py-2 text-xs font-semibold text-[#D4F478] transition-colors hover:bg-[#D4F478]/20"
            >
              Explore Live Dashboard
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Dedicated Pages */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4F478]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PRIMARY_ROUTES.map((route) => (
                <li key={route.to}>
                  <Link
                    to={route.to}
                    className="text-sm text-[#C8D7CA] transition-colors hover:text-white"
                  >
                    {route.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/get-started"
                  className="text-sm text-[#C8D7CA] transition-colors hover:text-white"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Home Section Shortcuts */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4F478]">
              Home Sections
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4">
              {HOME_SECTION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    to={`/${item.href}`}
                    className="text-sm text-[#C8D7CA] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Placeholder Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4F478]">
              Contact (Placeholder)
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#C8D7CA]">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                <span>demo@insightflow.example</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                <span>+1 (555) 014-8920 (Demo)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                <span>500 Market St, Suite 400, San Francisco, CA (Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-7 text-xs text-[#A8BCB0] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} InsightFlow AI. All rights reserved.</p>
          <p>Front-end product demonstration — no live analytics backend or external data storage.</p>
        </div>
      </div>
    </footer>
  );
}
