import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Activity,
  LayoutDashboard,
  FileBarChart2,
  DatabaseZap,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import { FEATURES } from '../data/landingData';

const ICON_MAP = {
  Sparkles,
  Activity,
  LayoutDashboard,
  FileBarChart2,
  DatabaseZap,
  ShieldCheck,
};

/**
 * Custom SVG and CSS-based technical illustrations for each feature
 * so the explorer stays lightweight and visually cohesive.
 */
function FeatureDiagram({ featureId, sensitivity }) {
  switch (featureId) {
    case 'ai-insights':
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5">
          <div className="flex items-center justify-between text-xs text-[#C8D7CA] mb-3">
            <span className="font-mono">AI Variance Detector • Sensitivity: {sensitivity}%</span>
            <span className="rounded bg-[#D4F478] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
              2 Anomalies Flagged
            </span>
          </div>
          <svg viewBox="0 0 460 140" className="w-full h-36" aria-hidden="true">
            <line x1="0" y1="115" x2="460" y2="115" stroke="rgba(230,237,229,0.12)" />
            <line x1="0" y1="65" x2="460" y2="65" stroke="rgba(230,237,229,0.12)" strokeDasharray="4 4" />
            <path
              d="M10 105 C70 98, 120 82, 175 88 C230 94, 265 44, 320 48 C365 51, 405 22, 450 18"
              fill="none"
              stroke="#D4F478"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="320" cy="48" r="6" fill="#D4F478" />
            <circle cx="320" cy="48" r="14" fill="#D4F478" fillOpacity="0.2" />
            <circle cx="450" cy="18" r="5" fill="#F8F7F2" />
          </svg>
        </div>
      );

    case 'real-time':
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5">
          <div className="flex items-center justify-between text-xs text-[#C8D7CA] mb-4">
            <span className="font-mono">Telemetry Pipeline • 142ms</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[#D4F478]">
              <span className="h-2 w-2 rounded-full bg-[#D4F478]" />
              Streaming (Demo)
            </span>
          </div>
          <div className="grid grid-cols-10 gap-2 items-end h-28">
            {[42, 65, 58, 84, 72, 92, 68, 96, 88, 79].map((val, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 h-full justify-end">
                <div
                  className="w-full rounded-t-md"
                  style={{
                    height: `${val}%`,
                    backgroundColor: idx >= 7 ? '#D4F478' : '#4E876D',
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      );

    case 'interactive-dashboards':
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5 space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: 'MRR', val: '$148.9k' },
              { label: 'Users', val: '24.6k' },
              { label: 'Conv.', val: '4.86%' },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-white/10 bg-[#12372A] p-3">
                <p className="font-mono text-[10px] text-[#A8BCB0]">{card.label}</p>
                <p className="mt-1 font-mono text-sm font-semibold text-[#D4F478]">{card.val}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="h-16 rounded-xl border border-white/10 bg-[#12372A] p-3 flex items-end gap-1.5">
              {[35, 55, 70, 62, 88].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-[#D4F478]/80" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="h-16 rounded-xl border border-white/10 bg-[#12372A] p-3 flex flex-col justify-between">
              <span className="font-mono text-[10px] text-[#A8BCB0]">Cohort Filter</span>
              <span className="font-mono text-xs text-white">Enterprise • 90D</span>
            </div>
          </div>
        </div>
      );

    case 'automated-reporting':
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5 space-y-2.5">
          {[
            { name: 'Monday Executive KPI Pack', dest: '#leadership', time: 'Mon 08:30' },
            { name: 'Weekly Churn Cohort Alert', dest: '#customer-ops', time: 'Wed 09:00' },
            { name: 'Monthly Board Revenue Rollup', dest: 'exec@company', time: '1st • 07:00' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12372A] px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-medium text-white">{row.name}</p>
                <p className="font-mono text-[11px] text-[#A8BCB0]">{row.dest}</p>
              </div>
              <span className="rounded-md bg-[#D4F478]/20 px-2 py-1 font-mono text-[11px] text-[#D4F478]">
                {row.time}
              </span>
            </div>
          ))}
        </div>
      );

    case 'data-integration':
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5">
          <div className="grid grid-cols-2 gap-2.5">
            {[
              { name: 'PostgreSQL', status: 'Synced • 2m ago' },
              { name: 'Stripe Billing', status: 'Synced • 1m ago' },
              { name: 'Snowflake DW', status: 'Synced • 5m ago' },
              { name: 'Google Analytics 4', status: 'Synced • 3m ago' },
            ].map((conn) => (
              <div key={conn.name} className="rounded-xl border border-white/10 bg-[#12372A] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{conn.name}</span>
                  <span className="h-2 w-2 rounded-full bg-[#D4F478]" />
                </div>
                <p className="mt-1 font-mono text-[10px] text-[#A8BCB0]">{conn.status}</p>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return (
        <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5 space-y-2.5">
          {[
            { role: 'Workspace Admin', scope: 'Full schema & RBAC controls', badge: 'SSO + MFA' },
            { role: 'Data Analyst', scope: 'Query, filter & CSV export', badge: 'Read-Only' },
            { role: 'Executive Viewer', scope: 'Dashboards & scheduled packs', badge: 'PII Masked' },
          ].map((policy) => (
            <div
              key={policy.role}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#12372A] px-3.5 py-2.5 text-xs"
            >
              <div>
                <p className="font-semibold text-white">{policy.role}</p>
                <p className="text-[11px] text-[#A8BCB0]">{policy.scope}</p>
              </div>
              <span className="rounded-md bg-[#D4F478] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                {policy.badge}
              </span>
            </div>
          ))}
        </div>
      );
  }
}

/**
 * Dedicated interactive Product Feature Explorer page (/features).
 */
export default function FeaturesPage() {
  const [selectedId, setSelectedId] = useState(FEATURES[0].id);
  const [sensitivity, setSensitivity] = useState(85);
  const activeFeature = FEATURES.find((f) => f.id === selectedId) || FEATURES[0];
  const ActiveIcon = ICON_MAP[activeFeature.iconName] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F8F7F2] bg-editorial-grid min-h-[80vh] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Page Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-4">
            Interactive Feature Explorer
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#12372A] leading-[1.1]">
            Inspect every layer of the InsightFlow engine
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#384940] leading-relaxed">
            Select any capability below to explore its visual architecture, measurable workflow benefits, and live demonstration behavior.
          </p>
        </div>

        {/* Explorer Split Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Left Feature Selector Rail */}
          <div
            role="tablist"
            aria-label="InsightFlow AI Features"
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5"
          >
            {FEATURES.map((feature, index) => {
              const Icon = ICON_MAP[feature.iconName] || Sparkles;
              const isSelected = feature.id === selectedId;

              return (
                <button
                  key={feature.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(feature.id)}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                    isSelected
                      ? 'border-[#12372A] bg-[#12372A] text-[#F8F7F2] shadow-lg shadow-[#12372A]/10'
                      : 'border-[#12372A]/15 bg-white text-[#18231D] hover:bg-[#E6EDE5]/60'
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-[#D4F478] text-[#12372A]' : 'bg-[#E6EDE5] text-[#12372A]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm sm:text-base font-semibold">
                        {feature.shortLabel}
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          isSelected ? 'text-[#D4F478]' : 'text-[#5B6D63]'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <p
                      className={`mt-1 text-xs line-clamp-2 ${
                        isSelected ? 'text-[#C8D7CA]' : 'text-[#44544B]'
                      }`}
                    >
                      {feature.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Detail & Visual Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                role="tabpanel"
                className="rounded-3xl border border-[#12372A]/20 bg-[#12372A] p-6 sm:p-8 text-[#F8F7F2]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4F478] text-[#12372A]">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white">
                        {activeFeature.title}
                      </h2>
                      <p className="text-xs text-[#C8D7CA]">{activeFeature.tagline}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#D4F478]/40 bg-[#D4F478]/15 px-3 py-1 font-mono text-xs font-semibold text-[#D4F478]">
                    {activeFeature.metric}
                  </span>
                </div>

                <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#E6EDE5]">
                  {activeFeature.description}
                </p>

                {/* Interactive SVG / CSS Graphic */}
                <div className="mt-6">
                  <FeatureDiagram featureId={activeFeature.id} sensitivity={sensitivity} />

                  {activeFeature.id === 'ai-insights' && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0C261D] px-4 py-2.5 text-xs">
                      <label htmlFor="anomaly-slider" className="inline-flex items-center gap-2 font-mono text-[#C8D7CA]">
                        <SlidersHorizontal className="h-3.5 w-3.5 text-[#D4F478]" aria-hidden="true" />
                        Demo Sensitivity Threshold: <strong className="text-[#D4F478]">{sensitivity}%</strong>
                      </label>
                      <input
                        id="anomaly-slider"
                        type="range"
                        min="60"
                        max="99"
                        value={sensitivity}
                        onChange={(e) => setSensitivity(Number(e.target.value))}
                        className="accent-[#D4F478] cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Benefits List */}
                <div className="mt-6">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#D4F478]">
                    Key Operational Benefits
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {activeFeature.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#E6EDE5]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4F478]" aria-hidden="true" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Demonstration Scenario Box */}
                <div className="mt-6 rounded-2xl border border-[#D4F478]/30 bg-[#184535] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono uppercase tracking-wider text-[#D4F478]">
                      Sample Demonstration Output
                    </span>
                    <span className="font-mono text-[#E6EDE5]">
                      {activeFeature.demoScenario.confidence} • {activeFeature.demoScenario.impact}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-white">
                    {activeFeature.demoScenario.headline}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#C8D7CA]">
                    {activeFeature.demoScenario.detail}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#D4F478] px-5 py-2.5 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
                  >
                    See It in Live Dashboard
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/get-started"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Start Guided Onboarding
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
