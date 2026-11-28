import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Users,
  TrendingUp,
  Target,
  Info,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import SectionHeader from './SectionHeader';
import AnimatedCounter from './AnimatedCounter';
import { DASHBOARD_TIMEFRAMES } from '../data/dashboardData';
import { DASHBOARD_RECORDS } from '../data/dashboardData';

const KPI_ICONS = {
  revenue: DollarSign,
  users: Users,
  growth: TrendingUp,
  conversion: Target,
};

const TIMEFRAME_KEYS = ['7D', '30D', '90D', '12M'];

/**
 * Interactive Home-page dashboard showcase featuring 4 animated KPIs,
 * Revenue vs. Forecast AreaChart, Traffic Sources BarChart, and Recent Activity.
 */
export default function DashboardPreviewSection() {
  const [timeframe, setTimeframe] = useState('30D');
  const activeDataset = DASHBOARD_TIMEFRAMES[timeframe];

  return (
    <section
      id="dashboard-preview"
      className="py-20 sm:py-24 bg-[#F8F7F2] border-b border-[#12372A]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Product Preview"
          title="Interactive executive analytics at a glance"
          description="Toggle reporting horizons below to inspect live-style KPIs, revenue vs. forecast trajectories, traffic acquisition, and recent activity."
        />

        {/* Demonstration disclaimer banner */}
        <div className="mx-auto mb-6 flex max-w-3xl flex-wrap items-center justify-center gap-2.5 rounded-xl border border-[#12372A]/15 bg-[#E6EDE5] px-4 py-2.5 text-center text-xs sm:text-sm text-[#12372A]">
          <Info className="h-4 w-4 shrink-0 text-[#12372A]" aria-hidden="true" />
          <span>
            <strong>Sample Demonstration Data:</strong> All metrics below use fictional data.
          </span>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:text-[#0C261D]"
          >
            Open full Live Dashboard
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Main Dashboard Shell */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="rounded-3xl border border-[#12372A]/15 bg-white p-4 sm:p-6 lg:p-7 shadow-xl shadow-[#12372A]/5"
        >
          {/* Dashboard Header Bar */}
          <div className="flex flex-col gap-4 border-b border-[#12372A]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-base sm:text-lg font-semibold text-[#18231D]">
                  Executive Revenue &amp; Growth Overview
                </h3>
                <span className="rounded-md bg-[#E6EDE5] px-2 py-0.5 font-mono text-[11px] font-medium text-[#12372A]">
                  Demo Data
                </span>
              </div>
              <p className="mt-1 text-xs text-[#44544B]">
                Viewing sample telemetry for <strong className="text-[#12372A]">{activeDataset.label}</strong>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Timeframe Switcher */}
              <div
                role="group"
                aria-label="Select dashboard timeframe"
                className="inline-flex rounded-xl border border-[#12372A]/15 bg-[#F8F7F2] p-1"
              >
                {TIMEFRAME_KEYS.map((key) => {
                  const isSelected = timeframe === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTimeframe(key)}
                      aria-pressed={isSelected}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                        isSelected
                          ? 'bg-[#12372A] text-[#D4F478]'
                          : 'text-[#44544B] hover:text-[#12372A]'
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#D4F478] border border-[#12372A]/20 px-3.5 py-2 text-xs font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
              >
                Full Workspace
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {activeDataset.kpis.map((kpi) => {
              const Icon = KPI_ICONS[kpi.id] || TrendingUp;
              return (
                <div
                  key={kpi.id}
                  className="rounded-2xl border border-[#12372A]/12 bg-[#F8F7F2] p-4 sm:p-5 transition-colors hover:border-[#12372A]/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#44544B]">{kpi.label}</span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6EDE5] text-[#12372A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-semibold tracking-tight text-[#18231D]">
                      <AnimatedCounter
                        value={kpi.numericValue}
                        prefix={kpi.prefix}
                        suffix={kpi.suffix}
                        decimals={kpi.decimals}
                      />
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#D4F478] px-2 py-0.5 font-mono text-xs font-semibold text-[#12372A] tabular-nums">
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      {kpi.delta}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#5B6D63]">{kpi.helper}</p>
                </div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Revenue Chart */}
            <div className="lg:col-span-7 rounded-2xl border border-[#12372A]/12 bg-[#F8F7F2] p-4 sm:p-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#18231D]">
                    Revenue vs. Forecast
                  </h4>
                  <p className="text-xs text-[#44544B]">
                    Actual revenue compared against AI baseline target
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs text-[#18231D]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#12372A]" />
                    Actual
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#659B78]" />
                    Forecast
                  </span>
                </div>
              </div>

              <div className="h-64 sm:h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={activeDataset.revenueSeries}
                    margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="forestRevGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#12372A" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#12372A" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(18, 55, 42, 0.1)" vertical={false} />
                    <XAxis
                      dataKey="period"
                      stroke="#44544B"
                      fontSize={12}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      stroke="#44544B"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      width={52}
                      tickFormatter={(val) => `$${val >= 1000 ? `${Math.round(val / 1000)}k` : val}`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#12372A',
                        borderColor: '#D4F478',
                        borderRadius: '0.75rem',
                        fontSize: '12px',
                        color: '#F8F7F2',
                      }}
                      formatter={(value, name) => [
                        `$${Number(value).toLocaleString()}`,
                        name === 'revenue' ? 'Actual Revenue' : 'AI Forecast',
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="forecast"
                      stroke="#659B78"
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      fill="none"
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#12372A"
                      strokeWidth={2.5}
                      fill="url(#forestRevGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Traffic Source Chart */}
            <div className="lg:col-span-5 rounded-2xl border border-[#12372A]/12 bg-[#F8F7F2] p-4 sm:p-5">
              <div className="mb-4">
                <h4 className="font-display text-sm font-semibold text-[#18231D]">
                  Traffic Sources
                </h4>
                <p className="text-xs text-[#44544B]">
                  Active users segmented by acquisition channel
                </p>
              </div>

              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={activeDataset.trafficSources}
                    layout="vertical"
                    margin={{ top: 0, right: 16, left: 6, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(18, 55, 42, 0.08)" horizontal={false} />
                    <XAxis
                      type="number"
                      stroke="#44544B"
                      fontSize={11}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => `${Math.round(val / 1000)}k`}
                    />
                    <YAxis
                      type="category"
                      dataKey="source"
                      stroke="#18231D"
                      fontSize={11}
                      width={106}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#12372A',
                        borderColor: '#D4F478',
                        borderRadius: '0.75rem',
                        fontSize: '12px',
                        color: '#F8F7F2',
                      }}
                      formatter={(value) => [Number(value).toLocaleString(), 'Active Users']}
                    />
                    <Bar dataKey="visitors" radius={[0, 6, 6, 0]} barSize={18}>
                      {activeDataset.trafficSources.map((entry) => (
                        <Cell key={entry.source} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#12372A]/10 pt-3.5">
                {activeDataset.trafficSources.map((item) => (
                  <div key={item.source} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-[#384940] truncate">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.source}</span>
                    </span>
                    <span className="font-mono font-semibold text-[#18231D] tabular-nums">
                      {item.share}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="mt-6 rounded-2xl border border-[#12372A]/12 bg-[#F8F7F2] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h4 className="font-display text-sm font-semibold text-[#18231D]">
                  Recent Activity &amp; AI Alerts
                </h4>
                <p className="text-xs text-[#44544B]">
                  Latest automated workspace events (sample demonstration stream)
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#44544B]">
                <Clock className="h-3.5 w-3.5 text-[#12372A]" aria-hidden="true" />
                Live Feed Simulation
              </span>
            </div>

            <div className="divide-y divide-[#12372A]/10">
              {DASHBOARD_RECORDS.slice(0, 4).map((activity) => (
                <div
                  key={activity.id}
                  className="flex flex-col gap-2 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#18231D]">{activity.event}</p>
                    <p className="mt-0.5 text-xs text-[#44544B]">
                      {activity.category} • {activity.account}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="rounded-full bg-[#E6EDE5] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                      {activity.status}
                    </span>
                    <span className="font-mono text-xs text-[#5B6D63]">{activity.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
