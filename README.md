# InsightFlow AI — Multi-Page SaaS Product & Analytics Demonstration

**Tagline:** *Turn Your Data Into Decisions.*

InsightFlow AI is a production-quality, multi-page SaaS landing page and interactive analytics workspace built for the **Sankar Group Front-End Development Internship** assignment. Designed with an editorial aesthetic—pairing warm ivory (`#F8F7F2`), deep forest green (`#12372A`), electric lime (`#D4F478`), soft sage (`#E6EDE5`), and dark charcoal (`#18231D`)—it showcases modern SaaS architecture without relying on generic dark-purple templates.

> **Demonstration Notice:** All analytics datasets, AI insight cards, CSV exports, onboarding steps, and demo request submissions operate entirely on the client side using sample demonstration data. No backend, database, authentication, or real AI API is connected.

---

## Tech Stack

- **React 18** (`react`, `react-dom`) — Modular, reusable component architecture
- **React Router DOM v6** (`BrowserRouter` + `vercel.json` SPA rewrites) — Multi-page routing, active nav states, browser history, and scroll restoration
- **Vite** — Fast local development and Rollup manual-chunked production build
- **Tailwind CSS 3** — Responsive layout utilities, custom palette tokens, and editorial grid/grain textures
- **Space Grotesk, Plus Jakarta Sans & JetBrains Mono** — Editorial display headings, crisp UI copy, and tabular numeric KPIs
- **Lucide React** — Clean vector icons
- **Framer Motion** — Lightweight transitions, tab animations, scroll reveals, and `reducedMotion="user"` accessibility
- **Recharts** — Responsive interactive Area and Bar charts with custom tooltips

---

## Pages & Implemented Features

### 1. Home (`/`)
- Preserves all mandatory Sankar Group sections with smooth hash scrolling (`#home`, `#features`, `#how-it-works`, `#dashboard-preview`, `#pricing`, `#faq`, `#contact`) plus direct links to dedicated pages.
- **Asymmetrical Editorial Hero:** Value proposition, `Explore Live Demo` (`/dashboard`), `Get Started` (`/get-started`), `Request Demo`, and an interactive dual-tab revenue/retention preview canvas.
- **Bento-Grid Features:** Six asymmetrically sized feature cards with custom SVG/CSS visuals and link to `/features`.
- **How It Works:** High-contrast Forest Green 3-step pipeline (`Connect Your Data`, `Discover AI-Powered Insights`, `Make Smarter Decisions`).
- **Product Dashboard Preview:** Dynamic `7D`/`30D`/`90D`/`12M` switcher, 4 animated KPIs, Revenue vs. Forecast chart, Traffic Sources bar chart, and Recent Activity stream.
- **Pricing Preview, 5-Item FAQ Accordion, Contact Form & Editorial Footer.**

### 2. Interactive Feature Explorer (`/features`)
- Selectable tabs for **AI Insights**, **Real-Time Analytics**, **Interactive Dashboards**, **Automated Reports**, **Data Integration**, and **Data Security**.
- Dynamically updates custom SVG/CSS diagrams, operational benefits, demonstration output cards, and an interactive anomaly sensitivity slider for AI Insights.

### 3. Dedicated Live Dashboard Workspace (`/dashboard`)
- Collapsible desktop sidebar & responsive mobile drawer (`Overview`, `Revenue Analytics`, `Audience Analytics`, `Reports`).
- Date-range filtering (`7D`, `30D`, `90D`, `12M`) dynamically updating KPIs, Recharts charts, cohort cards, and **Simulated AI Insights**.
- Real-time record search, sortable columns (Event, Category, Account, Impact, Date, Status), and working **CSV Export** with toast notifications.

### 4. Pricing (`/pricing`)
- Starter (`$0/month`), Professional (`$29/month`, Recommended), and Enterprise (`$99/month`).
- Monthly / Annual billing toggle (`Save 20%`), category-filterable comparison matrix, and automatic plan transfer to `/get-started` or `/contact`.

### 5. Three-Step Get Started Onboarding (`/get-started`)
- Animated progress bar across **Step 1 (Profile & Plan)**, **Step 2 (Goals & Modules)**, and **Step 3 (Review & Launch)**.
- Step-by-step validation, Previous/Next controls, and a completion screen linking directly to `/dashboard`.

### 6. Contact & Demo Request (`/contact`)
- Validated form (`Full Name`, `Email`, `Company`, `Selected Plan`, `Message`), automatic selected-plan population, accessible inline errors, animated confirmation state, and simulated-submission disclaimer.

---

## Project Structure

```text
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vercel.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── context/
    │   └── AppStateContext.jsx
    ├── data/
    │   ├── dashboardData.js
    │   └── landingData.js
    ├── components/
    │   ├── AnimatedCounter.jsx
    │   ├── ContactSection.jsx
    │   ├── DashboardPreviewSection.jsx
    │   ├── FaqSection.jsx
    │   ├── FeaturesSection.jsx
    │   ├── Footer.jsx
    │   ├── HeroSection.jsx
    │   ├── HowItWorksSection.jsx
    │   ├── Logo.jsx
    │   ├── Navbar.jsx
    │   ├── PricingSection.jsx
    │   ├── ScrollManager.jsx
    │   ├── SectionHeader.jsx
    │   └── ToastContainer.jsx
    └── pages/
        ├── ContactPage.jsx
        ├── FeaturesPage.jsx
        ├── GetStartedPage.jsx
        ├── HomePage.jsx
        ├── LiveDashboardPage.jsx
        └── PricingPage.jsx
```

---

## Local Installation & Launch Commands

```bash
npm install
npm run dev
```

Build and preview the production bundle:
```bash
npm run build
npm run preview
```

---

## GitHub & Vercel Deployment Instructions

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Build multi-page InsightFlow AI SaaS application"
   git branch -M main
   git remote add origin https://github.com/<your-username>/insightflow-ai.git
   git push -u origin main
   ```
2. **Deploy to Vercel:**
   - Import the repository in [vercel.com](https://vercel.com) (Vite is auto-detected with `npm run build` and `dist` output).
   - Included [`vercel.json`](./vercel.json) rewrites all client routes (`/features`, `/dashboard`, `/pricing`, `/get-started`, `/contact`) to `/index.html` so direct URL reloads and browser history work seamlessly.

---

## Design Choices & Challenges Solved

InsightFlow AI deliberately steps away from generic dark neon SaaS templates by combining a warm ivory canvas (`#F8F7F2`), deep forest green (`#12372A`) contrast bands, soft sage (`#E6EDE5`) surfaces, and high-visibility electric lime (`#D4F478`) accents paired with `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono`. Key front-end challenges solved include preserving single-page smooth section scrolling on Home alongside full multi-page React Router navigation (`ScrollManager` handling both route scroll restoration and cross-page hash targets), synchronizing selected pricing tiers across Pricing, Get Started, and Contact via shared React Context, and building a responsive Live Dashboard supporting real-time record search, multi-column sorting, timeframe-reactive charts/simulated AI insights, and client-side CSV export without external dependencies.

---

## Assignment Requirements Verification Checklist

- [x] Editorial visual identity (`#F8F7F2`, `#12372A`, `#D4F478`, `#E6EDE5`, `#18231D`), light/dark section alternation, custom SVG logo, and premium typography
- [x] Multi-page React Router architecture (`Home`, `Features`, `Live Dashboard`, `Pricing`, `Get Started`, `Contact`) with active nav states and scroll restoration
- [x] Home page preserving all mandatory Sankar Group sections (Navbar, Hero, Bento Features, 3-Step How It Works, Dashboard Preview, Pricing, FAQ, Contact, Footer)
- [x] Interactive Feature Explorer (`/features`) with dynamic SVG/CSS diagrams and benefits
- [x] Dedicated Live Dashboard (`/dashboard`) with collapsible sidebar, views, search, date-range filters, sortable table, CSV export, and simulated AI insights
- [x] Dedicated Pricing (`/pricing`) with Monthly/Annual toggle, interactive comparison, and automatic plan transfer
- [x] 3-Step Get Started onboarding (`/get-started`) with validation, progress indicator, and completion screen
- [x] Validated Contact & Demo Request (`/contact`) with plan sync and simulated-submission notice
- [x] Production Vite build (`npm run build`) verified
