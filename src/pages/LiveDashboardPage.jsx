import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  FileBarChart2,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Download,
  Sparkles,
  ArrowUpDown,
  ArrowUpRight,
  DollarSign,
  Target,
  Info,
  Menu,
  X,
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
import AnimatedCounter from '../components/AnimatedCounter';
import {
  DASHBOARD_TIMEFRAMES,
  DASHBOARD_RECORDS,
  SCHEDULED_REPORTS,
} from '../data/dashboardData';
import { useAppState } from '../context/AppStateContext';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'revenue', label: 'Revenue Analytics', icon: TrendingUp },
  { id: 'audience', label: 'Audience Analytics', icon: Users },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
];

const KPI_ICONS = {
  revenue: DollarSign,
  users: Users,
  growth: TrendingUp,
  conversion: Target,
};

const TIMEFRAME_KEYS = ['7D', '30D', '90D', '12M'];

/**
 * Dedicated interactive analytics workspace (/dashboard) with collapsible sidebar,
 * date-range filtering, searchable/sortable sample records, CSV export, and
 * context-aware simulated AI Insights.
 */
export default function LiveDashboardPage() {
  const { showToast } = useAppState();
  const [activeView, setActiveView] = useState('overview');
  const [timeframe, setTimeframe] = useState('30D');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const dataset = DASHBOARD_TIMEFRAMES[timeframe];
  const activeInsights = dataset.aiInsightsByView[activeView] || dataset.aiInsightsByView.overview;

  const filteredAndSortedRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = DASHBOARD_RECORDS.filter((rec) => {
      if (!q) return true;
      return (
        rec.event.toLowerCase().includes(q) ||
        rec.category.toLowerCase().includes(q) ||
        rec.account.toLowerCase().includes(q) ||
        rec.status.toLowerCase().includes(q) ||
        rec.id.toLowerCase().includes(q)
      );
    });

    return [...filtered].sort((a, b) => {
      const { key, direction } = sortConfig;
      const valA = a[key];
      const valB = b[key];
      const multiplier = direction === 'asc' ? 1 : -1;

      if (typeof valA === 'number' && typeof valB === 'number') {
        return (valA - valB) * multiplier;
      }
      return String(valA).localeCompare(String(valB)) * multiplier;
    });
  }, [searchQuery, sortConfig]);

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'desc' };
    });
  };

  const handleExportCsv = () => {
    const headers = ['ID', 'Event', 'Category', 'Account', 'Impact Value (USD)', 'Date', 'Status', 'Timeframe'];
    const escapeCsv = (val) => `"${String(val).replace(/"/g, '""')}"`;
    const rows = filteredAndSortedRecords.map((r) => [
      r.id,
      r.event,
      r.category,
      r.account,
      r.impactValue,
      r.date,
      r.status,
      dataset.label,
    ]);

    const csvContent = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `insightflow-demo-${timeframe.toLowerCase()}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    showToast(`Exported ${filteredAndSortedRecords.length} sample records to CSV.`);
  };

  const activeSectionTitle =
    SIDEBAR_ITEMS.find((item) => item.id === activeView)?.label || 'Overview';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F8F7F2] min-h-[85vh] border-b border-[#12372A]/12"
    >
      <div className="mx-auto max-w-[1440px] flex flex-col lg:flex-row">
        {/* Desktop Collapsible Sidebar */}
        <aside
          aria-label="Dashboard Workspace Navigation"
          className={`hidden lg:flex flex-col justify-between border-r border-[#12372A]/15 bg-[#12372A] text-[#F8F7F2] transition-all duration-200 shrink-0 ${
            sidebarCollapsed ? 'w-20 p-3' : 'w-64 p-5'
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-6">
              {!sidebarCollapsed && (
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4F478]">
                  Workspace
                </span>
              )}
              <button
                type="button"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
                className="rounded-lg border border-white/15 bg-white/5 p-2 text-[#E6EDE5] transition-colors hover:bg-white/10"
                aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              >
                {sidebarCollapsed ? (
                  <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <nav className="space-y-1.5">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveView(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D4F478] text-[#12372A] font-semibold'
                        : 'text-[#C8D7CA] hover:bg-white/10 hover:text-white'
                    } ${sidebarCollapsed ? 'justify-center' : ''}`}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {!sidebarCollapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          {!sidebarCollapsed && (
            <div className="mt-8 rounded-2xl border border-white/15 bg-[#0C261D] p-4 text-xs text-[#C8D7CA]">
              <p className="font-mono font-semibold text-[#D4F478]">Demo Sandbox</p>
              <p className="mt-1 leading-relaxed">
                All charts, AI insights, and CSV downloads operate on curated sample records.
              </p>
            </div>
          )}
        </aside>

        {/* Mobile Workspace Bar */}
        <div className="lg:hidden border-b border-[#12372A]/12 bg-[#12372A] px-4 py-3 text-[#F8F7F2]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D4F478]">
              Workspace • {activeSectionTitle}
            </span>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen((prev) => !prev)}
              aria-expanded={mobileSidebarOpen}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white"
            >
              {mobileSidebarOpen ? (
                <>
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  Close Views
                </>
              ) : (
                <>
                  <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                  Switch View
                </>
              )}
            </button>
          </div>

          {mobileSidebarOpen && (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {SIDEBAR_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveView(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold ${
                      isActive
                        ? 'bg-[#D4F478] text-[#12372A]'
                        : 'bg-[#0C261D] text-[#E6EDE5]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Main Workspace Content */}
        <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Top Workspace Controls */}
          <div className="flex flex-col gap-4 border-b border-[#12372A]/12 pb-5 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#12372A]">
                  {activeSectionTitle}
                </h1>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EDE5] px-3 py-1 font-mono text-[11px] font-semibold text-[#12372A]">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  Sample Demonstration Data
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#44544B]">
                Reporting window: <strong className="text-[#12372A]">{dataset.label}</strong> • Instant client-side filtering &amp; export
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Date-range switcher */}
              <div
                role="group"
                aria-label="Filter dashboard date range"
                className="inline-flex rounded-xl border border-[#12372A]/15 bg-white p-1"
              >
                {TIMEFRAME_KEYS.map((key) => {
                  const active = timeframe === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setTimeframe(key)}
                      aria-pressed={active}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-[#12372A] text-[#D4F478]'
                          : 'text-[#44544B] hover:text-[#12372A]'
                      }`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4F478] border border-[#12372A]/20 px-4 py-2 text-xs sm:text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Export CSV
              </button>
            </div>
          </div>

          {/* 4 Animated KPI Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dataset.kpis.map((kpi) => {
              const Icon = KPI_ICONS[kpi.id] || TrendingUp;
              return (
                <div
                  key={kpi.id}
                  className="rounded-2xl border border-[#12372A]/15 bg-white p-5 transition-colors hover:border-[#12372A]/35"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#44544B]">{kpi.label}</span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6EDE5] text-[#12372A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-bold text-[#18231D]">
                      <AnimatedCounter
                        value={kpi.numericValue}
                        prefix={kpi.prefix}
                        suffix={kpi.suffix}
                        decimals={kpi.decimals}
                      />
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#D4F478] px-2 py-0.5 font-mono text-xs font-semibold text-[#12372A]">
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      {kpi.delta}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#5B6D63]">{kpi.helper}</p>
                </div>
              );
            })}
          </div>

          {/* Simulated AI Insights Panel */}
          <div className="rounded-2xl border border-[#12372A]/20 bg-[#12372A] p-5 sm:p-6 text-[#F8F7F2]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#D4F478] text-[#12372A]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-display text-base font-semibold text-white">
                  Simulated AI Insights — {activeSectionTitle} ({timeframe})
                </h2>
              </div>
              <span className="rounded-full border border-[#D4F478]/35 bg-[#D4F478]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#D4F478]">
                Predefined Demo Insights
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {activeInsights.map((insight, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/15 bg-[#0C261D] px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#E6EDE5]"
                >
                  {insight}
                </div>
              ))}
            </div>
          </div>

          {/* View-Specific Interactive Charts */}
          {activeView !== 'reports' ? (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Primary Chart */}
              <div className="lg:col-span-7 rounded-2xl border border-[#12372A]/15 bg-white p-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#18231D]">
                      {activeView === 'audience'
                        ? 'Audience Growth & Channel Volume'
                        : 'Revenue vs. Forecast & Operating Spend'}
                    </h2>
                    <p className="text-xs text-[#44544B]">
                      Sample series for {dataset.label}
                    </p>
                  </div>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    {activeView === 'audience' ? (
                      <BarChart
                        data={dataset.trafficSources}
                        margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(18, 55, 42, 0.1)" vertical={false} />
                        <XAxis dataKey="source" stroke="#44544B" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="#44544B" fontSize={11} tickLine={false} axisLine={false} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#12372A',
                            borderColor: '#D4F478',
                            borderRadius: '0.75rem',
                            color: '#F8F7F2',
                            fontSize: '12px',
                          }}
                          formatter={(val) => [Number(val).toLocaleString(), 'Active Users']}
                        />
                        <Bar dataKey="visitors" radius={[8, 8, 0, 0]} barSize={42}>
                          {dataset.trafficSources.map((entry) => (
                            <Cell key={entry.source} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    ) : (
                      <AreaChart
                        data={dataset.revenueSeries}
                        margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                      >
                        <defs>
                          <linearGradient id="dashRevGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#12372A" stopOpacity={0.28} />
                            <stop offset="95%" stopColor="#12372A" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(18, 55, 42, 0.1)" vertical={false} />
                        <XAxis dataKey="period" stroke="#44544B" fontSize={12} tickLine={false} axisLine={false} />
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
                            color: '#F8F7F2',
                            fontSize: '12px',
                          }}
                          formatter={(value, name) => [
                            `$${Number(value).toLocaleString()}`,
                            name === 'revenue'
                              ? 'Actual Revenue'
                              : name === 'forecast'
                              ? 'AI Forecast'
                              : 'Operating Spend',
                          ]}
                        />
                        <Area type="monotone" dataKey="forecast" stroke="#659B78" strokeWidth={2} strokeDasharray="4 4" fill="none" />
                        {activeView === 'revenue' && (
                          <Area type="monotone" dataKey="expenses" stroke="#9EC57C" strokeWidth={2} fill="none" />
                        )}
                        <Area type="monotone" dataKey="revenue" stroke="#12372A" strokeWidth={2.5} fill="url(#dashRevGrad)" />
                      </AreaChart>
                    )}
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Secondary Card */}
              <div className="lg:col-span-5 rounded-2xl border border-[#12372A]/15 bg-white p-5 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#18231D]">
                    {activeView === 'audience' ? 'Audience Cohorts & Retention' : 'Acquisition Channel Breakdown'}
                  </h2>
                  <p className="text-xs text-[#44544B] mb-4">
                    Sample breakdown for {dataset.label}
                  </p>

                  {activeView === 'audience' ? (
                    <div className="space-y-3">
                      {dataset.audienceCohorts.map((cohort) => (
                        <div
                          key={cohort.segment}
                          className="flex items-center justify-between rounded-xl border border-[#12372A]/12 bg-[#F8F7F2] px-4 py-3"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[#18231D]">{cohort.segment}</p>
                            <p className="font-mono text-xs text-[#44544B]">
                              {cohort.active.toLocaleString()} active users
                            </p>
                          </div>
                          <span className="rounded-full bg-[#D4F478] px-2.5 py-1 font-mono text-xs font-semibold text-[#12372A]">
                            {cohort.retention} ret.
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {dataset.trafficSources.map((src) => (
                        <div key={src.source}>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="font-medium text-[#18231D]">{src.source}</span>
                            <span className="font-mono text-[#44544B]">
                              {src.visitors.toLocaleString()} ({src.share}%)
                            </span>
                          </div>
                          <div className="h-2.5 w-full rounded-full bg-[#E6EDE5] overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${src.share}%`, backgroundColor: src.color }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Reports Catalog Card when Reports View is Active */
            <div className="rounded-2xl border border-[#12372A]/15 bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#18231D]">
                    Scheduled Automated Reports (Demo)
                  </h2>
                  <p className="text-xs text-[#44544B]">
                    Configure recurring Slack &amp; email KPI briefings
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {SCHEDULED_REPORTS.map((report) => (
                  <div
                    key={report.id}
                    className="rounded-xl border border-[#12372A]/12 bg-[#F8F7F2] p-4 flex flex-col justify-between"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#D4F478] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                        {report.status}
                      </span>
                      <h3 className="mt-2.5 font-display text-sm font-semibold text-[#18231D]">
                        {report.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#44544B]">{report.cadence}</p>
                    </div>
                    <p className="mt-4 border-t border-[#12372A]/10 pt-2.5 font-mono text-[11px] text-[#12372A]">
                      {report.destination}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Searchable & Sortable Recent Activity Table */}
          <div className="rounded-2xl border border-[#12372A]/15 bg-white overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-[#12372A]/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-base font-semibold text-[#18231D]">
                  Recent Activity &amp; Sample Telemetry Records
                </h2>
                <p className="text-xs text-[#44544B]">
                  Click column headers to sort or filter across accounts, categories, and statuses.
                </p>
              </div>

              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6D63]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search records..."
                  aria-label="Search sample dashboard records"
                  className="w-full rounded-xl border border-[#12372A]/20 bg-[#F8F7F2] py-2 pl-9 pr-3 text-sm text-[#18231D] placeholder:text-[#73857B] focus:border-[#12372A] focus:outline-none focus:ring-2 focus:ring-[#12372A]/20"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#12372A]/10 bg-[#E6EDE5]/55">
                    {[
                      { key: 'event', label: 'Event' },
                      { key: 'category', label: 'Category' },
                      { key: 'account', label: 'Workspace / Account' },
                      { key: 'impactValue', label: 'Impact ($)' },
                      { key: 'date', label: 'Date' },
                      { key: 'status', label: 'Status' },
                    ].map((col) => (
                      <th key={col.key} scope="col" className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => handleSort(col.key)}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#12372A] hover:underline"
                        >
                          {col.label}
                          <ArrowUpDown className="h-3 w-3 opacity-65" aria-hidden="true" />
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#12372A]/10 text-sm">
                  {filteredAndSortedRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-8 text-center text-sm text-[#44544B]">
                        No sample records match "{searchQuery}". Clear the search input to view all records.
                      </td>
                    </tr>
                  ) : (
                    filteredAndSortedRecords.map((row) => (
                      <tr key={row.id} className="hover:bg-[#F8F7F2] transition-colors">
                        <td className="px-4 py-3.5 font-medium text-[#18231D]">
                          <span className="block">{row.event}</span>
                          <span className="font-mono text-[11px] text-[#5B6D63]">{row.id}</span>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-[#44544B]">{row.category}</td>
                        <td className="px-4 py-3.5 text-xs text-[#18231D]">{row.account}</td>
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#12372A] tabular-nums">
                          ${row.impactValue.toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-xs text-[#44544B]">{row.date}</td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex rounded-full bg-[#E6EDE5] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
