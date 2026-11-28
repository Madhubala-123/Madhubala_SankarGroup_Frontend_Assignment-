import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Activity,
  LayoutDashboard,
  FileBarChart2,
  DatabaseZap,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import { FEATURES } from '../data/landingData';

/**
 * Asymmetrical Bento-Grid feature layout giving each capability a distinct
 * visual weight, surface contrast, and custom mini-diagram.
 */
export default function FeaturesSection() {
  const [aiInsights, realTime, dashboards, reporting, integration, security] = FEATURES;

  return (
    <section
      id="features"
      className="py-20 sm:py-24 bg-[#F8F7F2] border-b border-[#12372A]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-[#12372A]" />
              Platform Architecture
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.5rem] font-semibold tracking-tight text-[#18231D] leading-[1.15]">
              Six capabilities engineered to replace manual reporting
            </h2>
          </div>

          <Link
            to="/features"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-[#12372A]/20 bg-[#E6EDE5] px-4 py-2.5 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#12372A] hover:text-[#D4F478]"
          >
            Interactive Feature Explorer
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetrical 12-Column Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 1. AI-Powered Insights — Large Dark Forest Feature Card (7 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 rounded-3xl bg-[#12372A] p-6 sm:p-8 text-[#F8F7F2] flex flex-col justify-between border border-[#12372A] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4F478] text-[#12372A]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-[#D4F478]/35 bg-[#D4F478]/10 px-3 py-1 font-mono text-xs text-[#D4F478]">
                  {aiInsights.metric}
                </span>
              </div>

              <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                {aiInsights.title}
              </h3>
              <p className="mt-2.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#C8D7CA]">
                {aiInsights.description}
              </p>
            </div>

            {/* Custom SVG Anomaly Curve Mini Visual */}
            <div className="mt-7 rounded-2xl border border-white/15 bg-[#0C261D] p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-mono text-[#A8BCB0]">Anomaly Signal • Cohort #14</span>
                <span className="font-mono font-semibold text-[#D4F478]">+18.4% Spike Detected</span>
              </div>
              <svg viewBox="0 0 420 76" className="w-full h-16" aria-hidden="true">
                <path
                  d="M0 58 C65 56, 110 44, 165 48 C220 52, 260 22, 315 26 C355 28, 385 12, 420 8"
                  fill="none"
                  stroke="#D4F478"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="315" cy="26" r="5" fill="#D4F478" />
                <circle cx="315" cy="26" r="10" fill="#D4F478" fillOpacity="0.22" />
              </svg>
            </div>
          </motion.article>

          {/* 2. Real-Time Analytics — Soft Sage Vertical Card (5 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-5 rounded-3xl border border-[#12372A]/15 bg-[#E6EDE5] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12372A] text-[#D4F478]">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-[#12372A]/20 bg-white/70 px-3 py-1 font-mono text-xs font-medium text-[#12372A]">
                  {realTime.metric}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold text-[#18231D]">
                {realTime.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#384940]">
                {realTime.description}
              </p>
            </div>

            {/* Live Stream Bars Graphic */}
            <div className="mt-6 rounded-2xl border border-[#12372A]/12 bg-[#F8F7F2] p-4">
              <div className="flex items-end justify-between gap-2 h-16">
                {[38, 52, 46, 70, 62, 88, 76, 94, 82].map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t-md transition-all"
                    style={{
                      height: `${height}%`,
                      backgroundColor: idx === 7 ? '#12372A' : '#659B78',
                      opacity: idx === 7 ? 1 : 0.45 + idx * 0.05,
                    }}
                  />
                ))}
              </div>
              <p className="mt-2.5 font-mono text-[11px] text-[#44544B]">
                Live ingest stream • 1,420 active events/min (sample)
              </p>
            </div>
          </motion.article>

          {/* 3. Interactive Dashboards — Crisp White/Ivory Card (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-4 rounded-3xl border border-[#12372A]/15 bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#12372A]/35"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6EDE5] text-[#12372A]">
                  <LayoutDashboard className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#44544B]">{dashboards.metric}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18231D]">
                {dashboards.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#44544B]">
                {dashboards.description}
              </p>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-[#E6EDE5]/80 p-2.5 font-mono text-[11px] text-[#12372A]">
                Revenue • +28%
              </div>
              <div className="rounded-lg bg-[#D4F478]/55 p-2.5 font-mono text-[11px] text-[#12372A]">
                Conv. • 4.86%
              </div>
            </div>
          </motion.article>

          {/* 4. Automated Reporting — Sage Accent Card (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.11 }}
            className="lg:col-span-4 rounded-3xl border border-[#12372A]/15 bg-[#E6EDE5]/70 p-6 flex flex-col justify-between transition-colors hover:border-[#12372A]/35"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#12372A] text-[#D4F478]">
                  <FileBarChart2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#12372A]">{reporting.metric}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18231D]">
                {reporting.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#384940]">
                {reporting.description}
              </p>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-xl border border-[#12372A]/12 bg-[#F8F7F2] px-3 py-2 font-mono text-[11px] text-[#12372A]">
              <span>Monday 08:30 Digest</span>
              <span className="rounded bg-[#D4F478] px-1.5 py-0.5 font-semibold">Auto</span>
            </div>
          </motion.article>

          {/* 5. Data Integration — Crisp Ivory Card (4 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="lg:col-span-4 rounded-3xl border border-[#12372A]/15 bg-white p-6 flex flex-col justify-between transition-colors hover:border-[#12372A]/35"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6EDE5] text-[#12372A]">
                  <DatabaseZap className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-xs text-[#44544B]">{integration.metric}</span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#18231D]">
                {integration.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#44544B]">
                {integration.description}
              </p>
            </div>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {['Postgres', 'Stripe', 'Snowflake', 'GA4'].map((source) => (
                <span
                  key={source}
                  className="rounded-md border border-[#12372A]/15 bg-[#F8F7F2] px-2 py-1 font-mono text-[11px] text-[#12372A]"
                >
                  {source}
                </span>
              ))}
            </div>
          </motion.article>

          {/* 6. Secure Data Management — Full-Width Architectural Banner (12 cols) */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="lg:col-span-12 rounded-3xl border border-[#12372A]/20 bg-[#18231D] p-6 sm:p-8 text-[#F8F7F2] flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#D4F478] text-[#12372A]">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {security.title}
                  </h3>
                  <span className="rounded-full border border-[#D4F478]/35 bg-[#D4F478]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#D4F478]">
                    {security.metric}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#C8D7CA]">
                  {security.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {['Read-Only Sync', 'TLS 1.3 + AES-256', 'RBAC Roles'].map((badge) => (
                <span
                  key={badge}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs text-[#E6EDE5]"
                >
                  {badge}
                </span>
              ))}
              <Link
                to="/features"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4F478] px-4 py-2 text-xs font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
              >
                Explore All 6
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
