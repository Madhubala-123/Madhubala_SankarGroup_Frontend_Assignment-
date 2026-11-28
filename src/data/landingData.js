export const PRIMARY_ROUTES = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/features' },
  { label: 'Live Dashboard', to: '/dashboard' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Contact', to: '/contact' },
];

export const HOME_SECTION_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Preview', href: '#dashboard-preview' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const FEATURES = [
  {
    id: 'ai-insights',
    iconName: 'Sparkles',
    title: 'AI-Powered Insights',
    shortLabel: 'AI Insights',
    tagline: 'Explainable anomaly detection in plain English',
    description:
      'Automatically detect revenue shifts, churn inflection points, and cohort outliers without writing complex SQL queries.',
    metric: '+94% faster root-cause triage',
    benefits: [
      'Automatic baseline comparison across weekly and quarterly windows',
      'Plain-language summary cards linking KPI changes to segment drivers',
      'Confidence scoring so analysts can inspect the underlying metric math',
    ],
    demoScenario: {
      headline: 'Enterprise trial-to-paid velocity surged +18.4%',
      detail: 'Triggered when self-serve workspaces connected 2+ billing and warehouse sources within 24 hours.',
      confidence: '97.2% confidence',
      impact: '+$24,600 projected MRR',
    },
  },
  {
    id: 'real-time',
    iconName: 'Activity',
    title: 'Real-Time Analytics',
    shortLabel: 'Real-Time Analytics',
    tagline: 'Sub-second live product and revenue telemetry',
    description:
      'Monitor active user sessions, checkout conversions, and pipeline health continuously as events stream in.',
    metric: '< 180ms stream latency',
    benefits: [
      'Live conversion funnel monitoring during product launches',
      'Zero-lag metric cards with automatic period-over-period comparisons',
      'Instant threshold alerts when drop-off rates spike unexpectedly',
    ],
    demoScenario: {
      headline: 'Live Stream: 1,420 active sessions in progress',
      detail: 'Checkout completion running 6.2% above Tuesday 30-day average across North America & EU regions.',
      confidence: '142ms avg latency',
      impact: '99.98% ingest uptime',
    },
  },
  {
    id: 'interactive-dashboards',
    iconName: 'LayoutDashboard',
    title: 'Interactive Dashboards',
    shortLabel: 'Interactive Dashboards',
    tagline: 'Modular executive views without spreadsheet exports',
    description:
      'Slice revenue, retention, and acquisition channels across flexible date ranges with responsive multi-device layouts.',
    metric: '12+ curated templates',
    benefits: [
      'Role-tailored layouts for Founders, Growth Leads, and Finance teams',
      'Instant date-range switching across 7D, 30D, 90D, and 12M horizons',
      'Interactive chart tooltips and CSV export for board decks',
    ],
    demoScenario: {
      headline: 'Cross-filtered Executive Revenue & Acquisition Canvas',
      detail: 'Compare actual MRR against AI forecast alongside channel attribution in a single unified view.',
      confidence: '4 synchronized widgets',
      impact: '1-click CSV export',
    },
  },
  {
    id: 'automated-reporting',
    iconName: 'FileBarChart2',
    title: 'Automated Reporting',
    shortLabel: 'Automated Reports',
    tagline: 'Scheduled KPI briefings delivered where teams work',
    description:
      'Deliver weekly leadership digests and monthly board summaries straight to Slack channels or team inboxes automatically.',
    metric: '6 hrs saved weekly',
    benefits: [
      'Recurring Monday morning KPI snapshots with variance commentary',
      'Customizable metric packs for Product, Marketing, and Revenue Ops',
      'One-click export to clean CSV datasets for offline modeling',
    ],
    demoScenario: {
      headline: 'Monday Leadership Digest #48 — Ready for Dispatch',
      detail: 'Includes Net Revenue (+28.4%), Active Users (24,680), and Top 3 Growth Drivers.',
      confidence: 'Scheduled 08:30 AM',
      impact: '3 Slack channels + Email',
    },
  },
  {
    id: 'data-integration',
    iconName: 'DatabaseZap',
    title: 'Data Integration',
    shortLabel: 'Data Integration',
    tagline: 'Unified connectors for warehouses and SaaS tools',
    description:
      'Connect PostgreSQL, Snowflake, Stripe, Shopify, and Google Analytics in minutes with automated schema normalization.',
    metric: '40+ native connectors',
    benefits: [
      'Guided OAuth and read-only credential onboarding in under 10 minutes',
      'Automatic schema drift handling without brittle ETL scripts',
      'Incremental syncing so historical backfills stay fast and predictable',
    ],
    demoScenario: {
      headline: '4 Active Connectors Synced Cleanly',
      detail: 'Stripe Billing, PostgreSQL Production Replica, GA4 Telemetry, and HubSpot CRM.',
      confidence: '14,280 rows synced',
      impact: '0 schema conflicts',
    },
  },
  {
    id: 'secure-management',
    iconName: 'ShieldCheck',
    title: 'Secure Data Management',
    shortLabel: 'Data Security',
    tagline: 'Read-only architecture with strict governance',
    description:
      'Protect sensitive business telemetry with role-based permissions, encrypted transport, and transparent audit trails.',
    metric: 'SOC 2 Type II ready',
    benefits: [
      'Read-only warehouse connections that never mutate production tables',
      'Granular RBAC roles separating Admin, Analyst, and Viewer workspaces',
      'Full query & export audit history for compliance teams',
    ],
    demoScenario: {
      headline: 'Zero-Trust Access Policy Enforced',
      detail: 'TLS 1.3 transport encryption, AES-256 storage posture, and PII field masking enabled.',
      confidence: '3 RBAC roles active',
      impact: '100% audit coverage',
    },
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    stepNumber: '01',
    title: 'Connect Your Data',
    description:
      'Link billing, product event, and warehouse sources through guided read-only connectors with automatic schema mapping.',
    highlights: ['PostgreSQL & Snowflake', 'Stripe Billing Events', 'GA4 Product Telemetry'],
  },
  {
    stepNumber: '02',
    title: 'Discover AI-Powered Insights',
    description:
      'Analytical models benchmark historical baselines, isolate unexpected inflection points, and narrate what shifted.',
    highlights: ['Automated Variance Alerts', 'Cohort Retention Scoring', 'Plain-English Summaries'],
  },
  {
    stepNumber: '03',
    title: 'Make Smarter Decisions',
    description:
      'Turn live executive dashboards and scheduled briefings into confident pricing, acquisition, and roadmap execution.',
    highlights: ['Role-Specific Views', 'Weekly Slack Digests', 'Forecasted Revenue Targets'],
  },
];

export const PRICING_PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    formValue: 'Starter ($0/month)',
    monthlyPrice: 0,
    annualPrice: 0,
    badge: null,
    description: 'For solo founders and early teams organizing core product metrics.',
    ctaLabel: 'Start with Starter',
    highlighted: false,
    features: [
      'Up to 3 data source connectors',
      '10,000 monthly tracked events',
      '2 interactive team dashboards',
      'Weekly automated email summary',
      'Community support',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    formValue: 'Professional ($29/month)',
    monthlyPrice: 29,
    annualPrice: 23,
    badge: 'Recommended',
    description: 'For scaling startups needing AI anomaly alerts and live revenue tracking.',
    ctaLabel: 'Choose Professional',
    highlighted: true,
    features: [
      'Up to 15 data source connectors',
      '250,000 monthly tracked events',
      'Unlimited interactive dashboards',
      'AI-powered insight & anomaly alerts',
      'Daily Slack & email digests',
      'Priority email & chat support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    formValue: 'Enterprise ($99/month)',
    monthlyPrice: 99,
    annualPrice: 79,
    badge: null,
    description: 'For data-mature organizations requiring governance, scale, and custom models.',
    ctaLabel: 'Select Enterprise',
    highlighted: false,
    features: [
      'Unlimited warehouse & SaaS connectors',
      '5M+ monthly tracked events',
      'Custom AI forecasting models',
      'Role-based access & SSO (SAML)',
      'Audit logs & custom retention',
      'Dedicated solutions architect',
    ],
  },
];

export const COMPARISON_ROWS = [
  {
    category: 'Data & Scale',
    feature: 'Data Source Connectors',
    starter: 'Up to 3',
    professional: 'Up to 15',
    enterprise: 'Unlimited',
  },
  {
    category: 'Data & Scale',
    feature: 'Monthly Tracked Events',
    starter: '10,000',
    professional: '250,000',
    enterprise: '5M+ Custom',
  },
  {
    category: 'Intelligence',
    feature: 'AI Anomaly & Driver Alerts',
    starter: false,
    professional: true,
    enterprise: true,
  },
  {
    category: 'Intelligence',
    feature: 'Automated Slack & Email Reports',
    starter: 'Weekly',
    professional: 'Daily / Custom',
    enterprise: 'Real-Time + Custom',
  },
  {
    category: 'Governance',
    feature: 'CSV Dataset Export',
    starter: true,
    professional: true,
    enterprise: true,
  },
  {
    category: 'Governance',
    feature: 'Role-Based Access & Audit Logs',
    starter: false,
    professional: 'Standard Roles',
    enterprise: 'Full RBAC + SAML SSO',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'How quickly can we connect our existing data stack to InsightFlow AI?',
    answer:
      'Most teams connect primary sources—such as PostgreSQL, Stripe, Snowflake, or Google Analytics—in under 10 minutes using guided OAuth or read-only credentials without custom ETL code.',
  },
  {
    id: 'faq-2',
    question: 'Do team members need to know SQL to explore insights?',
    answer:
      'No. While analysts can inspect metric definitions, founders and product leads can switch date ranges, filter traffic segments, and read plain-English AI insights directly.',
  },
  {
    id: 'faq-3',
    question: 'How does InsightFlow AI keep sensitive company telemetry secure?',
    answer:
      'The architecture is built around read-only warehouse access, TLS 1.3 encryption in transit, AES-256 encryption at rest, and role-based permissions. Note that this website is a front-end demonstration and stores no data externally.',
  },
  {
    id: 'faq-4',
    question: 'Can we switch plans or change between monthly and annual billing later?',
    answer:
      'Yes. Teams can start on Starter ($0/month) and upgrade to Professional or Enterprise at any point as event volume grows. Annual billing offers a 20% discount on paid tiers.',
  },
  {
    id: 'faq-5',
    question: 'Are the dashboards and onboarding flows connected to a live backend?',
    answer:
      'No. All analytics views, AI insight panels, CSV exports, onboarding steps, and demo forms operate on curated sample demonstration data entirely in your browser.',
  },
];

export const ONBOARDING_GOALS = [
  { id: 'revenue-growth', label: 'Accelerate MRR & Revenue Forecasting' },
  { id: 'churn-reduction', label: 'Detect Churn & Retention Signals Early' },
  { id: 'exec-reporting', label: 'Automate Weekly Executive KPI Reports' },
  { id: 'funnel-conversion', label: 'Optimize Trial-to-Paid Conversion Funnels' },
];
