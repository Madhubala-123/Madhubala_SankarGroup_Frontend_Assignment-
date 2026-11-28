/**
 * Curated sample demonstration datasets for both the Home preview and
 * the dedicated Live Dashboard workspace. No live backend or AI API is used.
 */
export const DASHBOARD_TIMEFRAMES = {
  '7D': {
    label: 'Last 7 Days',
    kpis: [
      { id: 'revenue', label: 'Total Revenue', numericValue: 38420, prefix: '$', suffix: '', decimals: 0, delta: '+14.2%', helper: 'vs. prior 7 days' },
      { id: 'users', label: 'Active Users', numericValue: 18940, prefix: '', suffix: '', decimals: 0, delta: '+9.8%', helper: 'weekly active seats' },
      { id: 'growth', label: 'Growth Rate', numericValue: 24.6, prefix: '+', suffix: '%', decimals: 1, delta: '+3.1 pts', helper: 'net MRR velocity' },
      { id: 'conversion', label: 'Conversion Rate', numericValue: 4.62, prefix: '', suffix: '%', decimals: 2, delta: '+0.48%', helper: 'trial to paid' },
    ],
    revenueSeries: [
      { period: 'Mon', revenue: 4600, forecast: 4300, expenses: 1820 },
      { period: 'Tue', revenue: 5120, forecast: 4750, expenses: 1900 },
      { period: 'Wed', revenue: 4980, forecast: 4900, expenses: 1850 },
      { period: 'Thu', revenue: 5790, forecast: 5200, expenses: 1940 },
      { period: 'Fri', revenue: 6340, forecast: 5650, expenses: 2050 },
      { period: 'Sat', revenue: 5490, forecast: 5100, expenses: 1790 },
      { period: 'Sun', revenue: 6100, forecast: 5500, expenses: 1880 },
    ],
    trafficSources: [
      { source: 'Organic Search', visitors: 7820, share: 41, color: '#12372A' },
      { source: 'Direct', visitors: 4910, share: 26, color: '#2F6B55' },
      { source: 'Product Referral', visitors: 3790, share: 20, color: '#659B78' },
      { source: 'Paid Campaigns', visitors: 2420, share: 13, color: '#9EC57C' },
    ],
    audienceCohorts: [
      { segment: 'SaaS Founders', active: 6420, retention: '88%' },
      { segment: 'Data Analysts', active: 5310, retention: '91%' },
      { segment: 'Product Managers', active: 4290, retention: '84%' },
      { segment: 'Enterprise Ops', active: 2920, retention: '94%' },
    ],
    aiInsightsByView: {
      overview: [
        'Weekly revenue outperformed AI baseline by +7.4% ($2,640) led by Friday expansion upgrades.',
        'Organic Search accounted for 41% of active users while maintaining the lowest acquisition cost.',
      ],
      revenue: [
        'Thursday–Friday billing cycle generated 31.6% of total 7-day revenue.',
        'Operating margin remained healthy at 65.5% across sample subscription tiers.',
      ],
      audience: [
        'Enterprise Ops cohorts maintained 94% 7-day retention—highest among all segments.',
        'Product Referral traffic rose +11% following shared report link adoption.',
      ],
      reports: [
        'Automated 7-day Pulse Digest flagged zero failed pipeline runs across 4 connectors.',
        'Ready to export 6 verified activity records for weekly standup review.',
      ],
    },
  },
  '30D': {
    label: 'Last 30 Days',
    kpis: [
      { id: 'revenue', label: 'Total Revenue', numericValue: 148920, prefix: '$', suffix: '', decimals: 0, delta: '+28.4%', helper: 'vs. prior 30 days' },
      { id: 'users', label: 'Active Users', numericValue: 24680, prefix: '', suffix: '', decimals: 0, delta: '+18.5%', helper: 'monthly active seats' },
      { id: 'growth', label: 'Growth Rate', numericValue: 32.4, prefix: '+', suffix: '%', decimals: 1, delta: '+5.2 pts', helper: 'net MRR velocity' },
      { id: 'conversion', label: 'Conversion Rate', numericValue: 4.86, prefix: '', suffix: '%', decimals: 2, delta: '+0.74%', helper: 'trial to paid' },
    ],
    revenueSeries: [
      { period: 'Wk 1', revenue: 29400, forecast: 27800, expenses: 11200 },
      { period: 'Wk 2', revenue: 34200, forecast: 31000, expenses: 12100 },
      { period: 'Wk 3', revenue: 39850, forecast: 35600, expenses: 12900 },
      { period: 'Wk 4', revenue: 45470, forecast: 40200, expenses: 13800 },
    ],
    trafficSources: [
      { source: 'Organic Search', visitors: 10360, share: 42, color: '#12372A' },
      { source: 'Direct', visitors: 6170, share: 25, color: '#2F6B55' },
      { source: 'Product Referral', visitors: 4690, share: 19, color: '#659B78' },
      { source: 'Paid Campaigns', visitors: 3460, share: 14, color: '#9EC57C' },
    ],
    audienceCohorts: [
      { segment: 'SaaS Founders', active: 8420, retention: '86%' },
      { segment: 'Data Analysts', active: 6980, retention: '90%' },
      { segment: 'Product Managers', active: 5540, retention: '83%' },
      { segment: 'Enterprise Ops', active: 3740, retention: '95%' },
    ],
    aiInsightsByView: {
      overview: [
        '30-day revenue climbed +28.4% to $148,920, beating the AI forecast every single week.',
        'Trial-to-paid conversion improved +0.74 pts after teams activated 2+ integrations on day one.',
      ],
      revenue: [
        'Week 4 recorded $45,470 in recurring revenue—13.1% above projected baseline.',
        'Professional plan upgrades represented 62% of net new expansion MRR.',
      ],
      audience: [
        'Data Analysts and Enterprise Ops cohorts account for 43% of daily active dashboard queries.',
        'Organic Search remains the primary acquisition engine at 10,360 monthly active visitors.',
      ],
      reports: [
        'Monthly Executive Board Pack is compiled with 4 verified KPI series and 6 event rows.',
        'Automated Slack summary delivered on schedule to #leadership every Monday.',
      ],
    },
  },
  '90D': {
    label: 'Last 90 Days',
    kpis: [
      { id: 'revenue', label: 'Total Revenue', numericValue: 412650, prefix: '$', suffix: '', decimals: 0, delta: '+34.1%', helper: 'vs. prior quarter' },
      { id: 'users', label: 'Active Users', numericValue: 31420, prefix: '', suffix: '', decimals: 0, delta: '+22.9%', helper: 'quarterly active seats' },
      { id: 'growth', label: 'Growth Rate', numericValue: 36.8, prefix: '+', suffix: '%', decimals: 1, delta: '+6.4 pts', helper: 'net MRR velocity' },
      { id: 'conversion', label: 'Conversion Rate', numericValue: 5.12, prefix: '', suffix: '%', decimals: 2, delta: '+0.91%', helper: 'trial to paid' },
    ],
    revenueSeries: [
      { period: 'Month 1', revenue: 118400, forecast: 112000, expenses: 44100 },
      { period: 'Month 2', revenue: 136800, forecast: 128500, expenses: 47200 },
      { period: 'Month 3', revenue: 157450, forecast: 144000, expenses: 51000 },
    ],
    trafficSources: [
      { source: 'Organic Search', visitors: 13820, share: 44, color: '#12372A' },
      { source: 'Direct', visitors: 7540, share: 24, color: '#2F6B55' },
      { source: 'Product Referral', visitors: 6280, share: 20, color: '#659B78' },
      { source: 'Paid Campaigns', visitors: 3780, share: 12, color: '#9EC57C' },
    ],
    audienceCohorts: [
      { segment: 'SaaS Founders', active: 10840, retention: '85%' },
      { segment: 'Data Analysts', active: 8920, retention: '91%' },
      { segment: 'Product Managers', active: 6910, retention: '82%' },
      { segment: 'Enterprise Ops', active: 4750, retention: '96%' },
    ],
    aiInsightsByView: {
      overview: [
        'Quarterly revenue reached $412,650 (+34.1% QoQ) with accelerating Month 3 expansion.',
        'Conversion crossed 5.12% for the first time across self-serve and assisted demos.',
      ],
      revenue: [
        'Month 3 outpaced AI target by $13,450 driven by annual plan renewals.',
        'Net revenue retention across Professional + Enterprise tiers tracked at 116%.',
      ],
      audience: [
        'Organic Search share expanded +2 pts this quarter while Paid dependency dropped to 12%.',
        'Enterprise Ops retention held steady at 96% over the 90-day cohort window.',
      ],
      reports: [
        'Quarterly QBR template includes full funnel and acquisition source breakdowns.',
        'All sample connector syncs completed with zero schema drift errors.',
      ],
    },
  },
  '12M': {
    label: 'Last 12 Months',
    kpis: [
      { id: 'revenue', label: 'Total Revenue', numericValue: 1480000, prefix: '$', suffix: '', decimals: 0, delta: '+46.7%', helper: 'annualized revenue' },
      { id: 'users', label: 'Active Users', numericValue: 48910, prefix: '', suffix: '', decimals: 0, delta: '+39.2%', helper: 'annual active seats' },
      { id: 'growth', label: 'Growth Rate', numericValue: 42.1, prefix: '+', suffix: '%', decimals: 1, delta: '+9.5 pts', helper: 'year-over-year' },
      { id: 'conversion', label: 'Conversion Rate', numericValue: 5.34, prefix: '', suffix: '%', decimals: 2, delta: '+1.18%', helper: 'trial to paid' },
    ],
    revenueSeries: [
      { period: 'Jan', revenue: 78000, forecast: 74000, expenses: 31000 },
      { period: 'Mar', revenue: 91000, forecast: 86000, expenses: 33500 },
      { period: 'May', revenue: 108000, forecast: 99000, expenses: 36800 },
      { period: 'Jul', revenue: 121000, forecast: 113000, expenses: 39200 },
      { period: 'Sep', revenue: 139000, forecast: 128000, expenses: 42600 },
      { period: 'Nov', revenue: 158000, forecast: 145000, expenses: 46100 },
    ],
    trafficSources: [
      { source: 'Organic Search', visitors: 21520, share: 44, color: '#12372A' },
      { source: 'Direct', visitors: 12230, share: 25, color: '#2F6B55' },
      { source: 'Product Referral', visitors: 9290, share: 19, color: '#659B78' },
      { source: 'Paid Campaigns', visitors: 5870, share: 12, color: '#9EC57C' },
    ],
    audienceCohorts: [
      { segment: 'SaaS Founders', active: 16800, retention: '84%' },
      { segment: 'Data Analysts', active: 14120, retention: '92%' },
      { segment: 'Product Managers', active: 10640, retention: '81%' },
      { segment: 'Enterprise Ops', active: 7350, retention: '96%' },
    ],
    aiInsightsByView: {
      overview: [
        '12-month annualized revenue scaled +46.7% YoY to $1,480,000 with consistent forecast outperformance.',
        'Product Referral and Organic Search combined for 63% of annual workspace signups.',
      ],
      revenue: [
        'November closed at $158,000 MRR—more than double January baseline.',
        'Annual billing adoption grew 24% YoY after introducing the 20% annual incentive.',
      ],
      audience: [
        'Data Analysts grew fastest among active segments (+44% YoY seat expansion).',
        'Retention across Enterprise teams exceeded 95% for four consecutive quarters.',
      ],
      reports: [
        'Annual Year-in-Review report pack aggregates 12 monthly snapshots cleanly.',
        'Export full sample audit & event table via the CSV button above.',
      ],
    },
  },
};

export const DASHBOARD_RECORDS = [
  {
    id: 'REC-1048',
    event: 'Enterprise Trial Conversion Spike (+18%)',
    category: 'AI Insight',
    account: 'Northstar Logistics',
    impactValue: 24600,
    date: '2026-11-28',
    status: 'Verified',
  },
  {
    id: 'REC-1047',
    event: 'Weekly Executive KPI Digest Delivered',
    category: 'Automated Report',
    account: 'Leadership Workspace',
    impactValue: 18400,
    date: '2026-11-27',
    status: 'Delivered',
  },
  {
    id: 'REC-1046',
    event: 'Snowflake & Stripe Schema Sync (14,280 rows)',
    category: 'Pipeline',
    account: 'Core Data Warehouse',
    impactValue: 14280,
    date: '2026-11-26',
    status: 'Synced',
  },
  {
    id: 'REC-1045',
    event: 'Professional Annual Plan Upgrade Cohort',
    category: 'Revenue',
    account: 'Vanguard Retail Ops',
    impactValue: 11850,
    date: '2026-11-25',
    status: 'Completed',
  },
  {
    id: 'REC-1044',
    event: 'Churn Risk Flagged: Inactive Billing Connector',
    category: 'AI Insight',
    account: 'Harbor Health Tech',
    impactValue: 6400,
    date: '2026-11-24',
    status: 'Attention',
  },
  {
    id: 'REC-1043',
    event: 'Q4 Cohort Retention Forecast Updated',
    category: 'Predictive Model',
    account: 'Revenue Operations',
    impactValue: 32900,
    date: '2026-11-22',
    status: 'Verified',
  },
];

export const SCHEDULED_REPORTS = [
  {
    id: 'rep-1',
    name: 'Executive Weekly KPI Briefing',
    cadence: 'Every Monday • 08:30 AM',
    destination: '#leadership (Slack) + Email',
    lastRun: '2026-11-28',
    status: 'Active',
  },
  {
    id: 'rep-2',
    name: 'Monthly Revenue & Churn Cohort Pack',
    cadence: '1st of every month',
    destination: 'Finance & Founders Workspace',
    lastRun: '2026-11-01',
    status: 'Active',
  },
  {
    id: 'rep-3',
    name: 'Daily Trial Funnel Anomaly Alert',
    cadence: 'Real-time threshold trigger',
    destination: '#growth-ops (Slack)',
    lastRun: '2026-11-28',
    status: 'Active',
  },
];
