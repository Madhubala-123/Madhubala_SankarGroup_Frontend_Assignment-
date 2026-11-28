import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Minus, ArrowRight, ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { PRICING_PLANS, COMPARISON_ROWS } from '../data/landingData';
import { useAppState } from '../context/AppStateContext';

const COMPARISON_CATEGORIES = ['All', 'Data & Scale', 'Intelligence', 'Governance'];

/**
 * Pricing section and interactive plan comparison reusable on both Home and /pricing.
 */
export default function PricingSection({ onPlanSelected, showPageLinks = true }) {
  const { selectedPlan, setSelectedPlan, billingCycle, setBillingCycle, showToast } = useAppState();
  const [comparisonFilter, setComparisonFilter] = useState('All');
  const isAnnual = billingCycle === 'annual';

  const filteredRows =
    comparisonFilter === 'All'
      ? COMPARISON_ROWS
      : COMPARISON_ROWS.filter((row) => row.category === comparisonFilter);

  const handleChoosePlan = (planFormValue) => {
    setSelectedPlan(planFormValue);
    showToast(`Selected ${planFormValue}`);
    if (onPlanSelected) {
      onPlanSelected(planFormValue);
    }
  };

  const renderCellValue = (value) => {
    if (typeof value === 'boolean') {
      return value ? (
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#D4F478] text-[#12372A]">
          <Check className="h-3.5 w-3.5" aria-label="Included" />
        </span>
      ) : (
        <span className="inline-flex h-5 w-5 items-center justify-center text-[#8FA195]">
          <Minus className="h-3.5 w-3.5" aria-label="Not included" />
        </span>
      );
    }
    return <span className="text-xs sm:text-sm font-medium text-[#18231D]">{value}</span>;
  };

  return (
    <section
      id="pricing"
      className="py-20 sm:py-24 bg-[#E6EDE5]/55 border-b border-[#12372A]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Pricing"
          title="Transparent plans designed to grow with your telemetry"
          description="Start on our free Starter tier and upgrade as your data sources and AI forecasting requirements expand."
        />

        {/* Monthly / Annual Billing Toggle */}
        <div className="mb-12 flex flex-col items-center justify-center gap-3">
          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center rounded-xl border border-[#12372A]/15 bg-[#F8F7F2] p-1"
          >
            <button
              type="button"
              onClick={() => setBillingCycle('monthly')}
              aria-pressed={!isAnnual}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                !isAnnual ? 'bg-[#12372A] text-[#D4F478]' : 'text-[#44544B] hover:text-[#12372A]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBillingCycle('annual')}
              aria-pressed={isAnnual}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                isAnnual ? 'bg-[#12372A] text-[#D4F478]' : 'text-[#44544B] hover:text-[#12372A]'
              }`}
            >
              <span>Annual</span>
              <span className="rounded-full bg-[#D4F478] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                Save 20%
              </span>
            </button>
          </div>
          <p className="text-xs text-[#44544B]">
            {isAnnual
              ? 'Showing discounted monthly rates billed annually.'
              : 'Showing standard month-to-month pricing.'}
          </p>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_PLANS.map((plan, index) => {
            const displayPrice = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const isSelected = selectedPlan === plan.formValue;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 transition-all ${
                  plan.highlighted
                    ? 'bg-[#12372A] text-[#F8F7F2] border-2 border-[#12372A] shadow-xl shadow-[#12372A]/15'
                    : 'bg-[#F8F7F2] text-[#18231D] border border-[#12372A]/15'
                } ${isSelected && !plan.highlighted ? 'ring-2 ring-[#12372A]' : ''}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                    <div className="flex items-center gap-1.5">
                      {isSelected && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                            plan.highlighted
                              ? 'bg-white/15 text-[#F8F7F2]'
                              : 'bg-[#E6EDE5] text-[#12372A]'
                          }`}
                        >
                          Selected
                        </span>
                      )}
                      {plan.badge && (
                        <span className="rounded-full bg-[#D4F478] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#12372A]">
                          {plan.badge}
                        </span>
                      )}
                    </div>
                  </div>

                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      plan.highlighted ? 'text-[#C8D7CA]' : 'text-[#44544B]'
                    }`}
                  >
                    {plan.description}
                  </p>

                  <div
                    className={`mt-6 flex items-baseline gap-1.5 border-b pb-6 ${
                      plan.highlighted ? 'border-white/15' : 'border-[#12372A]/10'
                    }`}
                  >
                    <span className="font-mono text-4xl font-bold tracking-tight tabular-nums">
                      ${displayPrice}
                    </span>
                    <span
                      className={`text-sm ${
                        plan.highlighted ? 'text-[#C8D7CA]' : 'text-[#44544B]'
                      }`}
                    >
                      /month
                    </span>
                    {isAnnual && plan.monthlyPrice > 0 && (
                      <span
                        className={`ml-2 font-mono text-xs line-through ${
                          plan.highlighted ? 'text-[#8FA897]' : 'text-[#73857B]'
                        }`}
                      >
                        ${plan.monthlyPrice}/mo
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm ${
                          plan.highlighted ? 'text-[#E6EDE5]' : 'text-[#2C3A33]'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? 'text-[#D4F478]' : 'text-[#12372A]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() => handleChoosePlan(plan.formValue)}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#12372A] ${
                      plan.highlighted
                        ? 'bg-[#D4F478] text-[#12372A] hover:bg-[#c8eb61]'
                        : 'bg-[#12372A] text-[#F8F7F2] hover:bg-[#0C261D]'
                    }`}
                  >
                    {plan.ctaLabel}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Feature Comparison Matrix */}
        <div className="mt-14 rounded-3xl border border-[#12372A]/15 bg-[#F8F7F2] overflow-hidden">
          <div className="flex flex-col gap-4 border-b border-[#12372A]/10 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#18231D]">
                Interactive Plan Comparison
              </h3>
              <p className="mt-0.5 text-xs text-[#44544B]">
                Filter capabilities across Starter ($0/mo), Professional ($29/mo), and Enterprise ($99/mo).
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter comparison categories">
              {COMPARISON_CATEGORIES.map((category) => {
                const active = comparisonFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setComparisonFilter(category)}
                    aria-pressed={active}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#12372A] text-[#D4F478]'
                        : 'bg-[#E6EDE5] text-[#12372A] hover:bg-[#D4E0D3]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#12372A]/10 bg-[#E6EDE5]/60">
                  <th scope="col" className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#44544B]">
                    Capability
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#18231D]">
                    Starter
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#12372A]">
                    Professional
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#18231D]">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#12372A]/10">
                {filteredRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#E6EDE5]/35 transition-colors">
                    <th scope="row" className="px-5 py-3.5 text-xs sm:text-sm font-medium text-[#18231D]">
                      {row.feature}
                    </th>
                    <td className="px-5 py-3.5">{renderCellValue(row.starter)}</td>
                    <td className="px-5 py-3.5 bg-[#D4F478]/15">{renderCellValue(row.professional)}</td>
                    <td className="px-5 py-3.5">{renderCellValue(row.enterprise)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {showPageLinks && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 font-semibold text-[#12372A] underline underline-offset-4 hover:text-[#0C261D]"
            >
              Open dedicated Pricing page
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <span className="text-[#12372A]/30">•</span>
            <Link
              to="/get-started"
              className="inline-flex items-center gap-1.5 font-semibold text-[#12372A] underline underline-offset-4 hover:text-[#0C261D]"
            >
              Launch 3-step onboarding with {selectedPlan}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
