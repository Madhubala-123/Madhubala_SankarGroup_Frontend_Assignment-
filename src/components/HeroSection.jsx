import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Sparkles,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import AnimatedCounter from './AnimatedCounter';

const HERO_TABS = {
  revenue: {
    label: 'Revenue Velocity',
    headlineMetric: { value: 148920, prefix: '$', suffix: '', decimals: 0, label: '30-Day Net Revenue', delta: '+28.4%' },
    secondaryMetrics: [
      { label: 'Active Accounts', value: '24,680', delta: '+18.5%' },
      { label: 'Trial Conversion', value: '4.86%', delta: '+0.74 pts' },
      { label: 'AI Confidence', value: '97.4%', delta: 'Verified' },
    ],
    insight:
      'Self-serve workspace upgrades climbed +18.4% this week, driven by teams connecting 2+ data sources on day one.',
    series: [
      { label: 'Jun', primary: 64000, baseline: 59000 },
      { label: 'Jul', primary: 78500, baseline: 71000 },
      { label: 'Aug', primary: 92400, baseline: 84000 },
      { label: 'Sep', primary: 109000, baseline: 96000 },
      { label: 'Oct', primary: 128400, baseline: 112000 },
      { label: 'Nov', primary: 148920, baseline: 131000 },
    ],
  },
  retention: {
    label: 'Cohort Retention',
    headlineMetric: { value: 94.2, prefix: '', suffix: '%', decimals: 1, label: 'Enterprise 90D Retention', delta: '+4.6 pts' },
    secondaryMetrics: [
      { label: 'Weekly Active Teams', value: '18,940', delta: '+12.1%' },
      { label: 'Net Dollar Retention', value: '116%', delta: '+6 pts' },
      { label: 'Automated Digests', value: '1,240', delta: 'On time' },
    ],
    insight:
      'Teams using Monday automated Slack KPI briefings retain 2.1x higher over 90 days than manual export accounts.',
    series: [
      { label: 'Jun', primary: 85, baseline: 82 },
      { label: 'Jul', primary: 87, baseline: 83 },
      { label: 'Aug', primary: 89, baseline: 84 },
      { label: 'Sep', primary: 91, baseline: 86 },
      { label: 'Oct', primary: 93, baseline: 87 },
      { label: 'Nov', primary: 94.2, baseline: 89 },
    ],
  },
};

/**
 * Editorial asymmetrical Hero combining bold typography, abstract geometric accents,
 * primary/secondary/live-demo actions, and an interactive product preview canvas.
 */
export default function HeroSection({ onRequestDemo }) {
  const [activeTab, setActiveTab] = useState('revenue');
  const currentView = HERO_TABS[activeTab];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#F8F7F2] bg-editorial-grid bg-grain border-b border-[#12372A]/12 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Subtle geometric accent circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#12372A]/10 bg-[#D4F478]/25 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetrical Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1.5 font-mono text-xs font-medium text-[#12372A] mb-5">
              <Sparkles className="h-3.5 w-3.5 text-[#12372A]" aria-hidden="true" />
              <span>AI-Powered Business Analytics SaaS</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight text-[#12372A] leading-[1.06]">
              Turn Your Data{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Into Decisions.</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 left-0 right-0 -z-0 h-3.5 bg-[#D4F478]"
                />
              </span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-base sm:text-lg leading-relaxed text-[#384940]">
              InsightFlow AI turns scattered spreadsheets, billing events, and warehouse tables into
              clear visual narratives, interactive dashboards, and automated executive reports.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#12372A] px-5 py-3 text-sm font-semibold text-[#D4F478] transition-all hover:bg-[#0C261D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                Explore Live Demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                to="/get-started"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4F478] border border-[#12372A]/20 px-5 py-3 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
              >
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={onRequestDemo}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#12372A]/20 bg-white/75 px-4 py-3 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#E6EDE5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A]"
              >
                Request Demo
              </button>
            </div>
          </div>
        </motion.div>

        {/* Full-Width Interactive Product Showcase Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          className="mt-10 sm:mt-12 rounded-3xl border border-[#12372A]/20 bg-[#12372A] p-4 sm:p-6 lg:p-8 text-[#F8F7F2] shadow-2xl shadow-[#12372A]/15"
        >
          {/* Canvas Top Bar */}
          <div className="flex flex-col gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4F478] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#12372A]" />
                Interactive Demo
              </span>
              <span className="font-mono text-xs text-[#C8D7CA]">
                workspace / insightflow-executive-pulse (sample data)
              </span>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Hero dashboard preview view"
              className="inline-flex self-start rounded-xl border border-white/15 bg-[#0C261D] p-1"
            >
              {Object.entries(HERO_TABS).map(([key, item]) => {
                const isSelected = activeTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(key)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F478] ${
                      isSelected
                        ? 'bg-[#D4F478] text-[#12372A]'
                        : 'text-[#C8D7CA] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Canvas Inner Asymmetrical Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
            {/* Left KPI + AI Narrative Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="rounded-2xl border border-white/15 bg-[#0C261D] p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-[#A8BCB0]">
                  {currentView.headlineMetric.label}
                </p>
                <div className="mt-2 flex items-baseline justify-between gap-3">
                  <p className="font-display text-3xl sm:text-4xl font-bold text-white">
                    <AnimatedCounter
                      value={currentView.headlineMetric.value}
                      prefix={currentView.headlineMetric.prefix}
                      suffix={currentView.headlineMetric.suffix}
                      decimals={currentView.headlineMetric.decimals}
                    />
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#D4F478]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#D4F478]">
                    <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                    {currentView.headlineMetric.delta}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5 border-t border-white/10 pt-4">
                  {currentView.secondaryMetrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-[11px] text-[#A8BCB0] truncate">{m.label}</p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-white tabular-nums">
                        {m.value}
                      </p>
                      <p className="font-mono text-[11px] text-[#D4F478]">{m.delta}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Insight Card */}
              <div className="rounded-2xl border border-[#D4F478]/30 bg-[#184535]/70 p-4 sm:p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D4F478]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Simulated AI Anomaly Brief</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#E6EDE5]">
                  {currentView.insight}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#B7C8BC]">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D4F478]" aria-hidden="true" />
                    Sample demonstration telemetry
                  </span>
                  <Link
                    to="/dashboard"
                    className="font-semibold text-[#D4F478] underline underline-offset-4 hover:text-white"
                  >
                    Open full workspace →
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Interactive Chart Column */}
            <div className="lg:col-span-7 rounded-2xl border border-white/15 bg-[#0C261D] p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="font-display text-base font-semibold text-white">
                    {currentView.label} Trajectory
                  </h2>
                  <p className="text-xs text-[#A8BCB0]">
                    Actual performance vs. forecasted baseline (6-month sample)
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#C8D7CA]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D4F478]" />
                    Actual
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#74A48A]" />
                    Baseline
                  </span>
                </div>
              </div>

              <div className="h-56 sm:h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={currentView.series}
                    margin={{ top: 10, right: 10, left: -12, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="heroLimeArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#D4F478" stopOpacity={0.42} />
                        <stop offset="95%" stopColor="#D4F478" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <XAxis
                      dataKey="label"
                      stroke="#A8BCB0"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#12372A',
                        borderColor: 'rgba(212, 244, 120, 0.35)',
                        borderRadius: '0.75rem',
                        color: '#F8F7F2',
                        fontSize: '12px',
                      }}
                      formatter={(val, name) => [
                        activeTab === 'revenue' ? `$${Number(val).toLocaleString()}` : `${val}%`,
                        name === 'primary' ? 'Actual' : 'Baseline',
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="baseline"
                      stroke="#74A48A"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <Area
                      type="monotone"
                      dataKey="primary"
                      stroke="#D4F478"
                      strokeWidth={2.5}
                      fill="url(#heroLimeArea)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
