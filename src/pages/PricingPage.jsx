import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PricingSection from '../components/PricingSection';
import FaqSection from '../components/FaqSection';
import { useAppState } from '../context/AppStateContext';

/**
 * Dedicated Pricing & Plan Comparison page (/pricing) that automatically
 * transfers the selected tier to Get Started or Contact.
 */
export default function PricingPage() {
  const { selectedPlan } = useAppState();
  const nextStepRef = useRef(null);

  const handlePlanSelected = () => {
    window.setTimeout(() => {
      nextStepRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="bg-[#F8F7F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#12372A]/15 bg-[#E6EDE5] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-3">
          Plans &amp; Packaging
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#12372A]">
          Predictable pricing for every analytics stage
        </h1>
      </div>

      <PricingSection onPlanSelected={handlePlanSelected} showPageLinks={false} />

      {/* Selected Plan Handoff Banner */}
      <div ref={nextStepRef} className="bg-[#F8F7F2] py-12 border-b border-[#12372A]/12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#12372A] p-6 sm:p-8 text-[#F8F7F2] flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D4F478] text-[#12372A]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#D4F478]">
                  Active Selection Ready
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-white">
                  {selectedPlan}
                </h2>
                <p className="mt-1 text-sm text-[#C8D7CA]">
                  Your plan selection carries forward automatically to onboarding or our demo request form.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D4F478] px-5 py-3 text-sm font-semibold text-[#12372A] transition-colors hover:bg-[#c8eb61]"
              >
                Continue to Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Request Demo with Plan
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FaqSection />
    </motion.div>
  );
}
